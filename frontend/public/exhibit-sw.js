const CACHE = "kv-exhibit";
const RELEASE = "/exhibit-release";
const WAIT_MS = 6000;
const PLAYER = /^\/exhibit\/[^/]+$/;
const KEPT = [PLAYER, /^\/exhibit\/[^/]+\/show$/, /^\/exhibit\/film\//, /^\/_next\/(static\/|image$)/, /^\/(landing|monographs|making)\//];
const MATCH = { ignoreVary: true };
let stopped = false;

function kept(url) {
  return url.origin === self.location.origin && !url.searchParams.has("_rsc") && KEPT.some((path) => path.test(url.pathname));
}

async function held(url) {
  const cache = await caches.open(CACHE);
  return cache.match(url, MATCH);
}

async function fetched(request, signal) {
  const response = await fetch(request, { cache: "no-cache", signal });
  if (stopped) return response;
  const cache = await caches.open(CACHE);
  if (response.status === 200) await cache.put(request.url, response.clone());
  if (response.status === 404) await cache.delete(request.url, MATCH);
  return response;
}

async function latest(request) {
  const spare = await held(request.url);
  try {
    const response = await fetched(request, spare ? AbortSignal.timeout(WAIT_MS) : undefined);
    return response.status >= 500 && spare ? spare : response;
  } catch (error) {
    if (spare) return spare;
    throw error;
  }
}

function whole(request) {
  const headers = new Headers(request.headers);
  headers.delete("range");
  return new Request(request.url, { headers });
}

async function ranged(response, range) {
  const asked = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!asked || response.status !== 200) return response;
  const body = await response.blob();
  const start = asked[1] ? Number(asked[1]) : Math.max(0, body.size - Number(asked[2]));
  const end = asked[1] && asked[2] ? Math.min(Number(asked[2]), body.size - 1) : body.size - 1;
  const headers = new Headers(response.headers);
  headers.set("Content-Range", `bytes ${start}-${end}/${body.size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(body.slice(start, end + 1), { status: 206, headers });
}

async function answer(event) {
  const { request } = event;
  const client = request.mode === "navigate" || !event.clientId ? undefined : await self.clients.get(event.clientId);
  if (client && !PLAYER.test(new URL(client.url).pathname)) return fetch(request);
  const range = request.headers.get("range");
  if (!range) return latest(request);
  return ranged((await held(request.url)) ?? (await latest(whole(request))), range);
}

function answers(request) {
  const url = new URL(request.url);
  if (stopped || request.method !== "GET" || request.headers.has("RSC") || !kept(url)) return false;
  return request.mode !== "navigate" || PLAYER.test(url.pathname);
}

async function keep({ release, urls }) {
  const cache = await caches.open(CACHE);
  const marker = await cache.match(RELEASE);
  const was = marker ? await marker.text() : null;
  const wanted = [...new Set(urls.map((url) => new URL(url, self.location.origin).href))].filter((url) => kept(new URL(url)));
  let complete = true;
  for (const url of wanted) {
    if (stopped) return;
    if (was === release && (await cache.match(url, MATCH))) continue;
    try {
      complete = (await fetched(new Request(url))).ok && complete;
    } catch {
      complete = false;
    }
  }
  if (!complete || stopped) return;
  if (was !== null && was !== release) {
    const needed = new Set(wanted);
    for (const request of await cache.keys()) if (!needed.has(request.url)) await cache.delete(request);
  }
  await cache.put(RELEASE, new Response(release));
}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  const ours = new URL(self.registration.scope).pathname === "/exhibit/";
  event.waitUntil(ours ? self.clients.claim() : self.registration.unregister());
});
self.addEventListener("fetch", (event) => {
  if (answers(event.request)) event.respondWith(answer(event));
});
self.addEventListener("message", (event) => {
  if (event.data.type === "stop") stopped = true;
  else if (!stopped) event.waitUntil(keep(event.data));
});
