import { appendFileSync } from "node:fs";

export const CRAFT_BRANCH = /^craft\/([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)$/;
export const MAIN = "main";
export const REQUIRED_CHECKS = ["Craft page gates", "Hygiene check", "Typecheck, lint and unit specs", "Production build", "Smoke in a browser"];
export const PASSING_CONCLUSIONS = ["success", "skipped", "neutral"];
export const LISTED_FILES_CAP = 3000;
export const VERDICT_PASS = "Verdict: PASS";
export const VERDICT_FAIL = "Verdict: FAIL";
export const DEPLOY_WORKFLOW = "deploy-web.yml";
const API = "https://api.github.com";
const PAGE_SIZE = 100;
const SHOWN_STRAYS = 5;

export function craftSlug(branch) {
  return CRAFT_BRANCH.exec(branch ?? "")?.[1] ?? null;
}

export function craftFolders(slug) {
  return [`frontend/public/monographs/${slug.toLowerCase()}/`, `.claude/craft-memory/crafts/${slug}/`];
}

export function strayFiles(slug, files) {
  const folders = craftFolders(slug);
  const touched = files.flatMap((file) => [file.filename, file.previous_filename].filter((path) => typeof path === "string"));
  return touched.filter((path) => !folders.some((folder) => path.startsWith(folder)));
}

function plain(line) {
  return line.replace(/[*_`]/g, "").trim();
}

export function reviewPasses(text) {
  if (typeof text !== "string") return false;
  const lines = text.split(/\r?\n/).map(plain);
  return lines.includes(VERDICT_PASS) && !lines.includes(VERDICT_FAIL);
}

export function checkProblems(checks, statuses) {
  const problems = REQUIRED_CHECKS.filter((name) => !checks.some((check) => check.name === name && check.conclusion === "success")).map((name) => `${name} has not passed`);
  const superseded = (check) => check.conclusion === "cancelled" && checks.some((other) => other !== check && other.name === check.name && other.status === "completed" && PASSING_CONCLUSIONS.includes(other.conclusion));
  for (const check of checks) {
    if (superseded(check)) continue;
    if (check.status !== "completed") problems.push(`${check.name} is still ${check.status}`);
    else if (!PASSING_CONCLUSIONS.includes(check.conclusion)) problems.push(`${check.name} ended ${check.conclusion}`);
  }
  for (const status of statuses) if (status.state !== "success") problems.push(`${status.context} is ${status.state}`);
  return [...new Set(problems)];
}

function pullProblems(repository, pull, files) {
  const problems = [];
  if (pull.state !== "open") problems.push("the pull request is not open");
  if (pull.draft) problems.push("the pull request is a draft");
  if (pull.base.ref !== MAIN) problems.push(`it merges into ${pull.base.ref}, not ${MAIN}`);
  if (pull.head.repo?.full_name !== repository) problems.push("its branch is not in this repository");
  if (files.length === 0) problems.push("it changes no file");
  if (files.length !== pull.changed_files || files.length >= LISTED_FILES_CAP) problems.push("its files could not all be listed");
  return problems;
}

export function mergeDecision(facts) {
  const { repository, pull, files, checks, statuses, review } = facts;
  const slug = craftSlug(pull.head.ref);
  if (slug === null) return { merge: false, slug, reasons: [`${pull.head.ref} is not a craft/<Slug> branch`] };
  const reasons = pullProblems(repository, pull, files);
  const stray = strayFiles(slug, files);
  if (stray.length > 0) reasons.push(`it touches files outside ${craftFolders(slug).join(" and ")}: ${stray.slice(0, SHOWN_STRAYS).join(", ")}`);
  if (!reviewPasses(review)) reasons.push(`.claude/craft-memory/crafts/${slug}/review.md does not say ${VERDICT_PASS}`);
  reasons.push(...checkProblems(checks, statuses));
  return { merge: reasons.length === 0, slug, reasons };
}

async function github(path, init = {}) {
  const headers = { accept: "application/vnd.github+json", authorization: `Bearer ${process.env.GITHUB_TOKEN}`, "x-github-api-version": "2022-11-28", ...init.headers };
  return fetch(`${API}${path}`, { ...init, headers });
}

async function json(path) {
  const response = await github(path);
  if (!response.ok) throw new Error(`GET ${path} answered ${response.status}`);
  return response.json();
}

async function listed(path, pick) {
  const found = [];
  for (let page = 1; page <= LISTED_FILES_CAP / PAGE_SIZE; page += 1) {
    const items = pick(await json(`${path}${path.includes("?") ? "&" : "?"}per_page=${PAGE_SIZE}&page=${page}`));
    found.push(...items);
    if (items.length < PAGE_SIZE) break;
  }
  return found;
}

async function reviewText(repository, slug, sha) {
  const response = await github(`/repos/${repository}/contents/.claude/craft-memory/crafts/${slug}/review.md?ref=${sha}`, { headers: { accept: "application/vnd.github.raw+json" } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`the review of ${slug} answered ${response.status}`);
  return response.text();
}

async function factsOf(repository, number) {
  const pull = await json(`/repos/${repository}/pulls/${number}`);
  const slug = craftSlug(pull.head.ref);
  const sha = pull.head.sha;
  return {
    repository,
    pull,
    files: await listed(`/repos/${repository}/pulls/${number}/files`, (body) => body),
    checks: await listed(`/repos/${repository}/commits/${sha}/check-runs`, (body) => body.check_runs),
    statuses: (await json(`/repos/${repository}/commits/${sha}/status`)).statuses,
    review: slug === null ? null : await reviewText(repository, slug, sha)
  };
}

async function merged(repository, pull) {
  const body = JSON.stringify({ merge_method: "merge", sha: pull.head.sha, commit_title: `Custom monograph ${pull.head.ref.slice("craft/".length)} goes live (#${pull.number})` });
  const response = await github(`/repos/${repository}/pulls/${pull.number}/merge`, { method: "PUT", body });
  return response.ok ? true : `not merged: GitHub answered ${response.status} ${await response.text()}`;
}

async function dispatchDeploy(repository) {
  const response = await github(`/repos/${repository}/actions/workflows/${DEPLOY_WORKFLOW}/dispatches`, { method: "POST", body: JSON.stringify({ ref: MAIN }) });
  return response.ok ? `${DEPLOY_WORKFLOW} dispatched on ${MAIN}` : `${DEPLOY_WORKFLOW} was not dispatched: GitHub answered ${response.status}`;
}

export async function sweep(repository) {
  const open = await listed(`/repos/${repository}/pulls?state=open&base=${MAIN}`, (body) => body);
  const report = [];
  for (const pull of open.filter((candidate) => craftSlug(candidate.head.ref) !== null)) {
    const facts = await factsOf(repository, pull.number);
    const decision = mergeDecision(facts);
    report.push({ number: pull.number, branch: pull.head.ref, ...decision, merged: decision.merge ? await merged(repository, facts.pull) : false });
  }
  const deploy = report.some((entry) => entry.merged === true) ? await dispatchDeploy(repository) : null;
  return { report, deploy };
}

function told({ report, deploy }) {
  const lines = report.map((entry) => {
    if (entry.merged === true) return `#${entry.number} ${entry.branch}: merged`;
    if (typeof entry.merged === "string") return `#${entry.number} ${entry.branch}: ${entry.merged}`;
    return `#${entry.number} ${entry.branch}: waits, because ${entry.reasons.join("; ")}`;
  });
  return [...(lines.length > 0 ? lines : ["No open craft pull request."]), ...(deploy === null ? [] : [deploy])].join("\n");
}

export async function main() {
  const repository = process.env.GITHUB_REPOSITORY;
  if (!repository || !process.env.GITHUB_TOKEN) throw new Error("GITHUB_REPOSITORY and GITHUB_TOKEN name the repository and its token");
  const swept = await sweep(repository);
  const text = told(swept);
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`);
  const failed = swept.report.some((entry) => typeof entry.merged === "string") || (swept.deploy ?? "").includes("not dispatched");
  process.exitCode = failed ? 1 : 0;
}
