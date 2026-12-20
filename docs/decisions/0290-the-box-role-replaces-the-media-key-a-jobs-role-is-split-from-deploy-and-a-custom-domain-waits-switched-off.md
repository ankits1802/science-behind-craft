# 0290. The box role replaces the media key, scheduled and dispatched jobs get their own role, and a custom API domain waits switched off

The API signs and reads media with the box's instance role instead of a long-lived IAM user key,
and the user and key are removed by a later apply behind `media_user_enabled`. The twelve
scheduled and dispatched workflows assume a new role `kalavigyan-jobs`, and the deploy role is
trusted by the two deploy workflows only. The security group stays on the CloudFront prefix list.
A custom API domain is prepared in Terraform and creates nothing while `api_domain` is empty.

Date: 2026-12-20. Status: accepted (owner's go-ahead of 2026-12-20 for the infrastructure
hardening the audit of 19 December 2026 asked for; the apply is the owner's, in the order of the runbook: an additive apply, the merge, then the full apply). It
builds on [decision 0282](0282-kalavigyan-moves-to-craftecosystem-ui-and-the-deploy-roles-trust-its-new-subject.md),
which set the roles' OIDC subject. The contract is `docs/contracts/infra.md` (Media); the order of
work is `docs/RUNBOOK.md` (Terraform).

| For | Read |
|---|---|
| The roles' subject | [decision 0282](0282-kalavigyan-moves-to-craftecosystem-ui-and-the-deploy-roles-trust-its-new-subject.md) |
| The rollout, step by step | RUNBOOK, Terraform: the jobs role, Retire the media key, Custom API domain |
| Every decision, by group | [README.md](README.md) |

## Context

The audit found five things in `infra/terraform` and `.github/workflows`.

- One role, `kalavigyan-deploy`, was assumed by fourteen workflows. It could run commands on the
  box and also write the environment parameters and the release tarballs, and its trust admitted any
  workflow on `main`. Only Deploy backend writes parameters, and only the two deploy workflows ship
  anything.
- The API's S3 access was an IAM user's access key with no rotation, copied from GitHub to Parameter
  Store to `/opt/kalavigyan/.env`, and its secret sat in Terraform state.
- The security group's port 80 was already open to the CloudFront origin-facing prefix list only.
- The viewer accepts TLS 1.0 and 1.1 and CloudFront calls the box over HTTP, because the
  distribution uses the default `*.cloudfront.net` certificate and the box has no name a
  certificate can match.
- No WAF web ACL, CloudFront access logging or S3 server access logging is declared.

## Decision

1. **A jobs role.** `kalavigyan-jobs` may run `AWS-RunShellScript` on the box, follow the command,
   and read and list `deploy/logs/*`; nothing else. Its trust keeps the audience and the `main`
   subject and adds the `job_workflow_ref` claim, which IAM accepts as a GitHub condition key, with
   the twelve workflow files that need it (`jobs_workflow_files`). The deploy role keeps its
   permissions and its trust now names Deploy backend and Deploy web app (`deploy_workflow_files`).
   Each workflow's role reference is `vars.AWS_JOBS_ROLE_ARN` or `vars.AWS_DEPLOY_ROLE_ARN`
   accordingly; the Geo ETL keeps its own river role. There is no fallback from one variable to the
   other: a missing variable fails the run.
2. **The box role holds the media statements.** One list (`local.media_statements`) is attached to
   the user's policy and to the box role's `kalavigyan-box-media`, so the two cannot drift. The
   S3 client was already on the default chain (`boto3.Session`); the key reached it only through
   `.env`. Deploy backend and `seed_secrets.py` stop copying the key, and `infra/.env.example` no
   longer lists it.
3. **The user is removed in a second apply.** `media_user_enabled` (default true) puts a `count` on
   the user, its policy and its key, with `moved` blocks so that today's plan shows no change to
   them; the bucket statement that denied the user `backups/*` and `deploy/*` follows the user and
   goes with it. The outputs for the key read null when it is off. The runbook orders the work:
   prove the role on the box, delete the GitHub secrets and the two parameters, deploy, watch,
   deactivate the key, then flip the default and apply.
4. **Links end with the session.** A presigned URL signed with temporary credentials stops working
   when they expire, and instance credentials are replaced at least five minutes before that.
   `ObjectStore.presigned_get` now reads the session's expiry, ends the link
   `CREDENTIAL_MARGIN_SECONDS` (60) before it and returns the shorter `expires_at`, and refuses as
   an unavailable, retryable failure when under `MIN_LINK_SECONDS` (30) remain. With a static key
   nothing changes. Clamping, not refusing, was chosen because the Listen and film links ask for an
   hour (`NARRATION_LINK_SECONDS`, `SCORE_LINK_SECONDS`) and a refusal would break them outright.
5. **The security group stays as it is.** Its one ingress is the prefix list on port 80, in code and
   live. The list has 52 entries today and counts as 55 of the 60 rules a group may hold (AWS
   documents its weight), so a second port from it does not fit without a quota increase.
6. **A custom domain, switched off.** `api_domain` (default empty) with `api_zone_name` creates,
   only when set: the ACM certificate in us-east-1 with DNS validation in the existing Route 53
   zone (looked up, never created: one zone serves the three KalaVigyan, field and design sites),
   the CloudFront alias with `TLSv1.2_2021` and SNI, `A` and `AAAA` alias records, an
   `origin.<api_domain>` record to the Elastic IP, and an HTTPS-only origin at that host. The box
   role gets a policy to prove `_acme-challenge.origin.<api_domain>` over DNS. `origin_https`, false
   by default, holds the origin back for the first apply, so the certificate and alias exist before the box
   serves 443; it is set true as the explicit second step. With HTTPS on, the security group swaps port 80 for 443 unless `origin_http_ingress`
   asks for both, which needs the quota raised first. The default plan reads no CloudFront or
   security group change.

## Consequences

- With the defaults, the plan is 3 to add (the jobs role, its policy, the box's media policy) and
  2 to change in place (the box role's description, the deploy role's trust), none destroyed.
  `media_user_enabled=false` adds 3 to destroy and the bucket policy change.
- The API process now shares the box role, which also reads `deploy/backend/*` and writes
  `deploy/logs/*`; the user was denied those. Nothing in the role reaches `backups/`.
- The jobs role still runs `AWS-RunShellScript` as root on the box, so a workflow file on `main`
  that names the role can do anything on the box. The split removes parameter writes, tarball
  uploads and the deploy workflows' reach from the jobs, and pins the role to named files on
  `main`; it does not make the jobs harmless.
- The `job_workflow_ref` condition cannot be proved by a plan. The rollout dispatches Craft sync
  after the merge, before the deploy role's trust is narrowed, and says how to back the condition
  out of the jobs role.
- The twelve workflows move at merge. The rollout applies only the additions first, so until the
  merge they and Deploy backend run on the unchanged deploy trust; the deploy trust is narrowed in a
  full apply after Craft sync has proved the jobs role. Merging before the first apply, or before
  `AWS_JOBS_ROLE_ARN` is set, fails every job at the assume step.

## Open items

- Viewer TLS 1.0 and 1.1 and the HTTP hop to the origin stay until a domain exists and the
  rollout's last step is done.
- Nginx on the box has no 443 server and no certificate for `origin.<api_domain>`, and nothing
  renews one. `origin_https` defaults to false; setting it true before that closes port 80 and
  takes the API down.
- Listen and film links of an hour are cut short on every credential cycle: botocore keeps cached
  instance credentials until 15 minutes before they expire, so a request made while 61 to 15
  minutes remain gets links of 14 to 59 minutes, about 46 minutes of each six-hour cycle. Their
  players do not fetch again on an audio error, so a reader still listening gets a track that
  fails to load. The fix is in the web client and is a precondition of retiring the key in the
  runbook. Links of 900 seconds or less lose at most 60 seconds.
- A link signed with role credentials carries the session token in its query string. The models
  that hold presigned links accept `SIGNED_URL_MAX_CHARS` (8192) characters, and the runbook's
  role proof prints the length of a real link.
- botocore reports an expiry of its own making (now plus 17 to 25 minutes) when the metadata service
  returns credentials with less than that left; in that state a link can outlive the real session and
  its stated `expires_at`.
- No WAF web ACL, CloudFront access logging or media bucket access logging is declared (audit,
  minor); not in this change.
- The jobs run up to 260 minutes (Answer quality) and the roles' sessions last one hour; a command
  polled after the hour reads as pending until the job's own deadline.
- `ses:SendEmail` is not on the box role (it was not on the user): switching the alert digest on
  needs it added with the SES identity.

## How this is kept true

`terraform plan` from `infra/terraform` must read "No changes" after the apply. The jobs role's
file list and the deploy role's are the variables `jobs_workflow_files` and `deploy_workflow_files`;
a workflow that assumes a role without being named fails at the assume step. The clamp is held by
`backend/tests/test_object_store.py`; the ceiling on presigned links by
`backend/tests/test_signed_url_models.py`. The runbook's rollout is the record of the order.
