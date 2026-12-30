# Runbook: UI HUB CLI Browser Authentication & Session Management

Operational guide for deploying, configuring, verifying, and rolling back CLI browser login (`uh_cli_` sessions) and the `ui-hub-cli` (`0.1.1`) UX upgrade. Complements [`cli.md`](./cli.md), [`cli/README.md`](../cli/README.md), and [`cli-browser-auth-plan.md`](./cli-browser-auth-plan.md).

> **Never commit secret values to this repository or to memory files.** This document names environment variables and public URLs only.

## 1. Canonical URLs and request routing

- Website / canonical origin: `https://www.uihub.codes` (`https://uihub.codes` is also an allowed origin)
- Browser approval page: `https://www.uihub.codes/cli/auth`
- Default MCP endpoint (CLI and `/token` response): `https://www.uihub.codes/api/mcp`
- Default CLI auth API base: `https://www.uihub.codes/api/cli/auth`
- Live npm contract: `npx --yes @uihub1/cli@latest ...` and `npm install -g @uihub1/cli`. `@uihub1/cli@0.1.1` is published; `0.1.2` adds `mcp init` Direct Connect in this checkout and requires publish before `npx ...@latest` picks it up.

Important routing facts verified in repository configuration:

- On **Vercel** (root `vercel.json`), `/mcp` rewrites to `/index.html` (the SPA `/mcp` page). The MCP JSON-RPC endpoint on Vercel is **`/api/mcp`** (via `/api/(.*)` -> `/api/index.js` -> Express `mcpRouter`). On a **standalone `mcp-server` host** (Render/VPS), `/mcp` and `/api/mcp` both serve MCP JSON-RPC, and `/api/cli/auth` also exists.
- `/api/index.js` is `import app from '../backend/src/server.js'`. In `backend/src/server.js`, `cliAuthRouter` is mounted at `/api/cli/auth` **before** `globalLimiter` so 5-second polling is not starved by general traffic. `mcpRouter` is mounted at `/mcp` and `/api/mcp`, `dashboardRouter` at `/api/dashboard/mcp`, `adminRouter` at `/api/admin/mcp`.
- Both `cliAuthRouter` and `mcpRouter` are dynamically imported from `mcp-server/dist/` inside `try/catch`. If `mcp-server/dist` was not built during deploy, those routes are skipped and only a startup warning is logged (`/api/cli/auth` returns 404 while `/api/health` still returns 200). Always verify `mcp-server` build output.
- Health endpoints: `backend/src/server.js` exposes `GET /health` and `GET /api/health`. Standalone `mcp-server` exposes `GET /health` only (port `PORT` or `MCP_PORT`, default `3001`).

## 2. MongoDB collections, TTL, and index bootstrap

Database: `uihub` (`MONGODB_DB` defaults to `uihub`). Existing `users`, `mcp_api_keys`, and `mcp_audit` collections are reused unchanged. No destructive migrations and no manual script execution are required.

Collections and indexes created lazily by idempotent `createIndex` calls (`ensureCliAuthIndexes()` in `mcp-server/src/services/cliAuthService.ts`, which also awaits `ensureCliSessionIndexes()` in `cliSessionService.ts`):

- `cli_auth_requests`:
  - `{ device_code_hash: 1 }` unique
  - `{ user_code_hash: 1 }` unique
  - `{ expires_at: 1 }` with `expireAfterSeconds: 0` (`expires_at` is a BSON `Date`; expiry is also checked explicitly in code)
  - `{ status: 1, created_at: -1 }`
- `cli_sessions`:
  - `{ token_hash: 1 }` unique (`_id` is the session UUID used as `McpUser.keyId`; raw `uh_cli_` token is never stored)
  - `{ user_id: 1, status: 1 }`
  - `{ expires_at: 1 }` with `expireAfterSeconds: 0` (BSON `Date`)
- `cli_auth_events`:
  - `{ expires_at: 1 }` with `expireAfterSeconds: 0` (retention `CLI_AUTH_EVENT_RETENTION_DAYS`, default 90 days)
  - `{ type: 1, timestamp: -1 }`, `{ timestamp: -1 }`

Bootstrap behavior:

- Index creation is deduplicated with a module-level promise (`indexPromise`). If it fails, the promise is cleared and a warning logged so the next request retries.
- `ensureCliAuthIndexes()` runs at the start of device-flow service operations; it never drops indexes or deletes documents.
- TTL deletion in MongoDB is eventual (typically within ~60 seconds of expiry). All read/exchange paths check expiry explicitly, so an expired code or session is rejected immediately even before Mongo's TTL monitor removes it.
- Optional manual pre-warm (not required): calling `POST /api/cli/auth/device` once triggers index bootstrap for all three collections.

## 3. Routes and API endpoints implemented

### Browser page

| Method and URL | Purpose |
|:---|:---|
| `GET https://www.uihub.codes/cli/auth` (optionally `?user_code=XXXX-XXXX`) | Dedicated approval experience (`CliAuthPage`): Google popup, email/password sign-in, create account, or existing Firebase session. Reads **only** `user_code` from query params (`redirect`, `next`, `returnTo` ignored -> no open redirects). Shows account email/name, plan, client/device info, and scope checkboxes; user explicitly clicks **Approve** or **Cancel** (Cancel calls `/deny`). Supports `?user_code=` and manual code entry (`XXXX-XXXX` or 8 chars). |

SEO / indexing on `/cli/auth`:

- `<meta name="robots" content="noindex, nofollow">` via `useSeo` (`jsonLd: []`), plus HTTP `X-Robots-Tag: noindex, nofollow` header in root `vercel.json` and `frontend/vercel.json`.
- `/cli/auth` rewrites to `/index.html` in both Vercel configs so direct loads and refreshes work.
- `/cli/auth` is excluded from `sitemap.xml` (verified 254 URLs, none `/cli/auth`) and is **not** disallowed in `robots.txt` (so crawlers can read `noindex`). It is intentionally not in `NOINDEX_PATHS` for that reason.

### CLI auth REST API (`/api/cli/auth`)

All responses set `Cache-Control: no-store`. Non-localhost requests require HTTPS (`426 https_required` otherwise, checking `x-forwarded-proto`).

| Method and path | Guard / rate limit | Strict body | Success / error contract |
|:---|:---|:---|:---|
| `GET /health` | Public | - | Pings Mongo (`3.5s` timeout): `200 { ok: true, ... }` or `503` degraded. |
| `GET /csrf` | `limiters.csrf` (60/10min/IP) | - | Sets `uihub_cli_csrf` cookie (`HttpOnly`, `SameSite=Lax`, `Path=/api/cli/auth`, `Max-Age=3600`, `Secure` on HTTPS) and returns `{ csrfToken }`. |
| `POST /device` | `limiters.device` (10/10min/IP) | `code_challenge` (43 base64url chars), `code_challenge_method: 'S256'`, optional `client_name`, `cli_version`, `os`, `platform`, `device_name` | `200` with raw `device_code` (shown once), `user_code`, `verification_uri`, `verification_uri_complete`, `expires_in`, `interval`, `request_id`. Only SHA-256 hashes persisted. |
| `POST /lookup` | Browser POST*, `limiters.lookup` (30/10min/IP) | `user_code` | Safe public request summary (client, device, scopes catalog, status, expiry). Never returns hashes or tokens. |

### Remaining `/api/cli/auth` endpoints

Legend:
- **Browser POST\*** = `requireBrowserPost` (exact `Origin` allowlist match + `uihub_cli_csrf` cookie matched to `x-csrf-token` header via `timingSafeEqual`).
- **Strict Firebase** = `requireStrictFirebase` (`verifyIdToken` signature/expiry check via Firebase Admin SDK + `assertAccountActive` against `users` collection). Suspended/banned/disabled users get `403 ACCOUNT_SUSPENDED`; DB lookup failure fails closed with `503 ACCOUNT_STATUS_UNAVAILABLE`. Note: `verifyIdToken` is called without `checkRevoked`; session revocation is enforced on `uh_cli_` tokens via `cli_sessions.status` in MongoDB.

| Method and path | Guard / rate limit | Strict body | Success / error contract |
|:---|:---|:---|:---|
| `POST /approve` | Browser POST* + Strict Firebase + `limiters.decision` (30/10min/IP) + `limiters.decisionUser` (40/10min/uid) | `user_code`, optional `scopes` (1..4 of `components:read`, `code:read`, `prompts:read`, `usage:read`) | Atomic `pending` -> `approved` via `findOneAndUpdate`. Audits `cli_auth.approve`. Empty `scopes` -> `invalid_scope`. |
| `POST /deny` | Same as `/approve` | `user_code` | Atomic `pending` -> `denied`. Audits `cli_auth.deny`. Poller receives `access_denied`. |
| `POST /token` | `limiters.token` (90/5min/IP) | `device_code` (16..200), `code_verifier` (43..128), optional `grant_type: 'urn:ietf:params:oauth:grant-type:device_code'` | RFC 8628: `400 authorization_pending`, `429 slow_down` (+`Retry-After` header and incremented `interval`), `429 rate_limited` (excess bad user codes / limits), `400 access_denied` (denied or cancelled), `410 expired_token`, `400 invalid_grant` (unknown, bad PKCE, or replay). PKCE S256 checked with `timingSafeEqual`. On 10th bad PKCE proof `approved` flips to `denied`. Success `200`: `{ access_token: 'uh_cli_...', token_type: 'Bearer', expires_in, scope, session_id, expires_at, mcp_endpoint }`. |

| Method and path | Guard / rate limit | Strict body | Success / error contract |
|:---|:---|:---|:---|
| `POST /cancel` | Shares `limiters.device` (10/10min/IP) | `device_code` (16..200) | Always HTTP `200 { ok: true }` for malformed/unknown codes (no oracle). Atomically flips `pending` -> `cancelled`; next `/token` poll returns `access_denied` ("Sign-in was cancelled in the terminal."). Used by CLI `Ctrl+C` (exit `130`) and cancel cleanup. |
| `POST /revoke` | Bearer + `limiters.revoke` (30/10min/IP) | optional `session_id` | Revokes the **presented Bearer `uh_cli_` token's session** (revokes by token hash). Audits `cli_session.revoke` (`actorType: 'user'`, `reason: 'logout'`). Bearer `uh_live_` returns `200 { ok: true, revoked: false, note: 'API keys are only cleared locally by logout; manage keys in the dashboard.' }`. |
| `GET /me` | Bearer `uh_cli_` or `uh_live_`, `limiters.meUsage` (60/min per token-hash/IP) | - | Returns `user` (`uid`, `email`, `name`), `tier`, `authType` (`cli_session` vs `api_key`), `scopes`, `session` summary or `key` summary (`id`, `prefix`, `name`). Errors: `401 invalid_token`/`session_revoked`/`session_expired`, `403 ACCOUNT_SUSPENDED`, `503 temporarily_unavailable`. |
| `GET /usage` | Same as `/me` | - | `uh_cli_` requires `usage:read` (`403 SCOPE_INSUFFICIENT` otherwise). Returns real `plan`, `limits`, `usage` (`today`, `remaining`, `window: 'utc_day'`, `resetAt`, `source`), `permissions`. `ELITE`/`ADMIN` have `dailyLimit: null`. |

Exchange atomicity: `/token` claims the grant with `findOneAndUpdate({ _id, status: 'approved', expires_at: { $gt: new Date(now) } }, { $set: { status: 'exchanged', ... } })` and only then mints the `uh_cli_` session (`createCliSession`). Concurrent pollers cannot mint two sessions for one grant.

### Dashboard and Admin API (existing routers, additive endpoints)

| Method and path | Auth | Purpose |
|:---|:---|:---|
| `GET /api/dashboard/mcp/cli-sessions` | `verifyFirebaseToken` | Lists signed-in user's CLI sessions (safe metadata: session id, device/client name, scopes, status, created/last-used/expiry) for `CliSessionsCard` on `/dashboard/mcp`. |
| `POST /api/dashboard/mcp/cli-sessions/:sessionId/revoke` | `verifyFirebaseToken` | Revokes a session **owned by that user**. Audits `cli_session.revoke` (dashboard surface). |
| `GET /api/admin/mcp/cli-auth/summary` | `requireAdmin` | 24h / 7d event counts by type and result, active session count, pending request count for `CliAuthSecurityPanels` on `/admin/mcp/security`. |
| `GET /api/admin/mcp/cli-auth/events` | `requireAdmin` | Recent `cli_auth_events` records (safe fields only - never tokens, keys, or verifiers). |
| `GET /api/admin/mcp/cli-auth/sessions` | `requireAdmin` | Recent `cli_sessions` metadata (status, expiry, scopes, prefixes; raw token and token hash never rendered in UI). |
| `POST /api/admin/mcp/cli-auth/sessions/:sessionId/revoke` | `requireAdmin` | Admin revocation of any session. Audits `cli_session.admin_revoke`. |

`requireAdmin` (`mcp-server/src/middleware/requireAdmin.ts`) runs `verifyFirebaseToken` then requires `firebaseService.getUserTier(uid, email)` to return `'ADMIN'` or `'ELITE'`. `getUserTier` returns `'ADMIN'` when the lowercased email is in `config.adminEmails` (`MCP_ADMIN_EMAILS` comma-separated list) or has an `ADMIN` tier in `users`; tier lookups are cached for 30 seconds in memory. Because `requireAdmin` also allows `ELITE`, verify `MCP_ADMIN_EMAILS` or admin policy expectations for your team.

Frontend admin/dashboard API base resolution:

- `frontend/src/services/cliAuth.ts` uses `VITE_CLI_AUTH_API_BASE` if set; otherwise `http://localhost:3001/api/cli/auth` in Vite `DEV` mode and same-origin `/api/cli/auth` in production.
- `frontend/src/services/cliAdmin.ts` tries `MCP_BASE_URL` (`VITE_MCP_API_URL` / prod fallback `https://ui-hub-mcp.onrender.com`) and falls back to same-origin `/api` when unreachable, so dashboard/admin panels work even while the Render host is suspended.

### Audit and lifecycle telemetry

- `mcp_audit` (`auditService.recordAudit`) actions added: `cli_auth.approve`, `cli_auth.deny`, `cli_session.revoke` (CLI `logout` and dashboard revoke paths), and `cli_session.admin_revoke` (Admin Security). All four have labels in Admin Audit (`/admin/mcp/audit`): `CLI Access Approved`, `CLI Access Denied`, `CLI Session Revoked`, `CLI Session Revoked (Admin)`.
- `cli_auth_events` lifecycle `type` values (exact strings in code): `login_started`, `approved`, `denied`, `cancelled`, `expired` (`lookup_expired` / `poll_expired` / `approve_expired`), `slow_down` (`poll_too_fast`), `exchange_success`, `exchange_failed` (`pkce_mismatch`, `code_replay`, `session_create_failed`), `logout`. Records carry `cliVersion`, `os`, `requestId`, `correlationId`, `result`, `reason` - never tokens, keys, raw device codes, or PKCE verifiers.
- Existing MCP tool telemetry continues to run (`mcp_requests` / metrics) and records `errorCode: 'SCOPE_INSUFFICIENT'`, `errorCategory: 'auth_failure'` on scope denials.

### MCP JSON-RPC compatibility (`POST /api/mcp` on Vercel; `/mcp` or `/api/mcp` on standalone MCP host)

- Accepts both `Authorization: Bearer uh_live_...` (unchanged `user.scopes === undefined`) and `Bearer uh_cli_...`. Bearer identity checks `cli_sessions` (`status: 'active'`, not expired) or `mcp_api_keys` and account status.
- JSON-RPC errors: `-32001` (invalid/revoked credential), `-32003` (auth backend / MongoDB unavailable - fail closed), `-32029` or HTTP `429` (rate limit).
- Tool scope checks run only when `user.scopes !== undefined` (`requiredScopeForTool`):
  - `code:read`: `get_component`, `get_template`, `get_component_code`, `get_component_bundle`, `get_template_source`, `get_template_bundle`, `get_animation_code`.
  - `prompts:read`: `get_ai_prompts`, `get_codex_prompt`, `get_build_section_pack`, `plan_website_restyle`.
  - `components:read`: all other tools. `usage:read` guards `GET /api/cli/auth/usage` only.
- Insufficient scope returns JSON-RPC success envelope wrapping `{ content: [{ type: 'text', text: '{"error":"SCOPE_INSUFFICIENT","message":"...","requiredScope":"..."}' }], isError: true }`. CLI exits `1` and never auto-logs in on `isError` results.
- Plan/tier checks still run independently: Free sessions get `PREMIUM_ACCESS_REQUIRED` on premium code and Pro-only prompts/templates.

## 4. Environment variable names (names only - never commit values)

### Backend / MCP server (Vercel project env and/or Render service env)

| Variable | Required? | Default / bounds | Purpose |
|:---|:---|:---|:---|
| `MONGODB_URI` | Yes | none | MongoDB connection string. Without it `/api/cli/auth/health` and `/health` return `503` and auth fails closed (`503`). |
| `MONGODB_DB` | Optional | `uihub` | Database name. Keep `uihub` so `users`, `mcp_api_keys`, and `mcp_audit` are shared. |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | One of the two options | none | Firebase service account JSON string or base64 JSON. Takes precedence in `FirebaseService.getAdmin()` when parseable. |
| `FIREBASE_PROJECT_ID` + `FIREBASE_CLIENT_EMAIL` + `FIREBASE_PRIVATE_KEY` | Alternative (all three together) | none | Individual Firebase Admin fields used when `FIREBASE_SERVICE_ACCOUNT_JSON` is absent/unparseable. |
| `MCP_ADMIN_EMAILS` | Recommended for admin security view | `''` | Comma-separated emails granted `ADMIN` tier override in `getUserTier`. |
| `CLI_VERIFICATION_URI` | Optional | `https://www.uihub.codes/cli/auth` | Verification URL returned by `/device`. Must parse as `https:` (or `http:` on localhost) with no userinfo, query, or hash; invalid values fall back to default. |
| `CLI_ALLOWED_ORIGINS` | Optional | built-in allowlist | Extra comma-separated browser origins added by `allowedBrowserOrigins()`. Built-ins include `https://www.uihub.codes`, `https://uihub.codes`, `DEFAULT_ALLOWED_ORIGINS` (localhost `3000`/`3001`/`5173` and legacy Vercel domains), `http://127.0.0.1:5173`, `MCP_ALLOWED_ORIGINS`, and origin of `CLI_VERIFICATION_URI`. |
| `MCP_ALLOWED_ORIGINS` | Optional | `DEFAULT_ALLOWED_ORIGINS` | Existing CORS allowlist also merged into `allowedBrowserOrigins()`. |
| `PORT` / `MCP_PORT` | Optional (standalone hosts) | `3001` (`mcp-server`); `5000` (`backend`) | Listen port for non-serverless processes. |

### Firebase web config (existing frontend - unchanged)

`/cli/auth` reuses the existing Firebase web SDK `auth` instance and project (`frontend` Firebase config / `VITE_FIREBASE_*` variables). Do not create a separate Firebase project or CLI-only user table. If `CLI_VERIFICATION_URI` uses a custom domain, add that domain under Firebase Authentication -> Settings -> Authorized domains so Google popup sign-in works there.

### CLI auth policy tuning (all optional, all clamped server-side)

| Variable | Default | Bounds | Purpose |
|:---|:---|:---|:---|
| `CLI_AUTH_CODE_TTL_SECONDS` | `600` | `120..900` | Device code lifetime (seconds). |
| `CLI_AUTH_POLL_INTERVAL_SECONDS` | `5` | `1..30` | Base poll interval returned to CLI; `/token` enforces minimum interval. |
| `CLI_AUTH_SLOW_DOWN_INCREMENT` | `5` | `1..30` | Seconds added to stored request `interval` on each `slow_down`. |
| `CLI_AUTH_SESSION_TTL_DAYS` | `30` | `1..90` | Issued `uh_cli_` session lifetime in days (`expires_at` BSON `Date` + explicit check). |
| `CLI_AUTH_EVENT_RETENTION_DAYS` | `90` | `1..365` | `cli_auth_events` TTL retention (`expires_at` computed at insert). |
| `CLI_MCP_ENDPOINT` | `https://www.uihub.codes/api/mcp` | HTTPS (or localhost HTTP) | `mcp_endpoint` returned in `/token` response. Invalid URLs fall back to default. |
| `NODE_ENV` | - | `production` in prod | Standard production flag. |
| `MCP_RATE_LIMIT_FREE` / `MCP_RATE_LIMIT_PRO` | `150` / `10000` | integers | Existing UTC-day MCP limits (apply equally to `uh_cli_` sessions). |
| `REDIS_URL` and `UPSTASH_REDIS_REST_TOKEN` | optional | - | Existing Upstash Redis REST client (`rateLimiter.ts`: `new Redis({ url: config.redisUrl, token: process.env.UPSTASH_REDIS_REST_TOKEN })`). Used for daily usage counters (`mcp_rate:<keyId>:<utcDay>`) and limiter storage; falls back to in-memory when `REDIS_URL` is unset. |

### Frontend (Vercel build-time `VITE_*` env - non-secret public URLs only)

| Variable | Default | Purpose |
|:---|:---|:---|
| `VITE_CLI_AUTH_API_BASE` | Production: `/api/cli/auth` (same-origin); dev: `http://localhost:3001/api/cli/auth` | Overrides CLI auth API base in `frontend/src/services/cliAuth.ts`. Only `http:`/`https:` URLs accepted. |
| `VITE_MCP_API_URL` | Prod fallback `https://ui-hub-mcp.onrender.com` (`mcpConfig.ts`) | Existing `MCP_BASE_URL` for dashboard/admin services. If Render host is suspended, set to `https://www.uihub.codes` (`cliAdmin.ts` already falls back to same-origin `/api` when `MCP_BASE_URL` is unreachable). |

### CLI (user machine / CI environment - never set on server)

`UI_HUB_API_KEY`, `UI_HUB_ENDPOINT`, `UI_HUB_AUTH_URL`, `UI_HUB_NO_AUTO_LOGIN`, `UI_HUB_CONFIG_DIR`, `UI_HUB_DISABLE_OS_KEYSTORE`, `CI`. OS path vars: `APPDATA` (Windows), `XDG_CONFIG_HOME` (macOS/Linux), `HOME`, `USERPROFILE`.

## 5. Deployment steps (run only with Jainil Patel's explicit authorization)

Nothing in this change set is deployed automatically. No git commit, git push, branch switch, Vercel deploy, Render un-suspend, GitHub Release publish, or npm publish was performed.

> **Current production state observed during implementation**: `https://ui-hub-mcp.onrender.com` and `https://ui-hub.onrender.com` return Render "Service Suspended" because the Render free-trial limit was reached; per Jainil Patel, the services auto-resume at the trial/billing reset on the 1st. `https://ui-hub-backend-mcp.onrender.com` returns Render 404. Live `https://www.uihub.codes/api/cli/auth/health` cannot serve CLI auth until a deployment carrying this code and valid `MONGODB_URI` + Firebase Admin credentials is live.

### Option A - Vercel unified deployment (recommended: same origin `https://www.uihub.codes` for page, auth API, and `/api/mcp`)

Configuration already in place (root `vercel.json` and `frontend/vercel.json`):

- `buildCommand`: `npm install && cd mcp-server && npm install && npm run build && cd ../frontend && npm install && npm run build`
  - `mcp-server` `build` script runs `tsc && node scripts/check-source-coverage.mjs && node scripts/copy-data.mjs` -> emits `mcp-server/dist/` (including `dist/routes/cliAuth.js`) and enforces premium source coverage.
- `outputDirectory`: `frontend/dist`.
- `functions["api/index.js"]`: `maxDuration: 30`, `includeFiles: "{backend/**,mcp-server/dist/**,mcp-server/package.json}"` -> bundles compiled `mcp-server/dist` into the `/api` serverless function (`api/index.js` imports `backend/src/server.js`).
- Rewrites: `/api/(.*)` -> `/api/index.js`, `/health` -> `/api/index.js`, `/cli/auth` -> `/index.html`. `/mcp` on Vercel serves the SPA page - clients must use `/api/mcp`.
- Headers: `X-Robots-Tag: noindex, nofollow` on `/cli/auth` (present in both root and `frontend` Vercel configs).
- Root Directory in Vercel project settings must be the repository root (`.`) so root `vercel.json` is used. If a project instead sets Root Directory to `frontend` (`frontend/vercel.json` has no `/api` rewrite), `/api/cli/auth` will 404 on that host - set `VITE_CLI_AUTH_API_BASE` to an API origin that serves `/api/cli/auth`, and point CLI `--endpoint` / `CLI_MCP_ENDPOINT` to that API host.

Vercel deploy procedure:

1. In Vercel project -> Settings -> Environment Variables (scope: Production, and Preview if testing previews):
   - Required for auth to function: `MONGODB_URI` and (`FIREBASE_SERVICE_ACCOUNT_JSON` **or** `FIREBASE_PROJECT_ID` + `FIREBASE_CLIENT_EMAIL` + `FIREBASE_PRIVATE_KEY`).
   - Recommended / defaults you can set explicitly: `MONGODB_DB=uihub`, `MCP_ADMIN_EMAILS` (admin email list), `CLI_VERIFICATION_URI=https://www.uihub.codes/cli/auth`, `CLI_MCP_ENDPOINT=https://www.uihub.codes/api/mcp`.
   - Leave `VITE_CLI_AUTH_API_BASE` unset so the browser page calls same-origin `/api/cli/auth`.
   - Optional resilience while Render is suspended: set `VITE_MCP_API_URL=https://www.uihub.codes` so `MCP_BASE_URL` resolves to same-origin `/api` on Vercel (verify `frontend/src/utils/mcpConfig.ts` path handling for your existing MCP panels first; `cliAdmin.ts` already falls back to same-origin `/api`).
   - Keep all existing `VITE_FIREBASE_*` / Firebase web config and `VITE_` env vars unchanged.
2. Run local pre-deploy gates before pushing:
   ```bash
   cd mcp-server && npm run build && npm test
   cd ../backend && npm test
   cd ../cli && npm run build && npm test
   cd ../frontend && npm run lint && npm run build
   ```
   - Note: `frontend` full `npm test` has one known pre-existing failure in `src/seo/seo.test.ts:139` (home title copy mismatch, unrelated to CLI auth). `npx vitest run src/services/cliAuth.test.ts src/routing/vercelRouting.test.ts` passes.
3. With explicit approval, commit on a branch, push, and deploy (or use Vercel dashboard redeploy of the merged commit).
4. Run the section 6 verification commands, then section 7 Definition of Done browser test.
5. Publishing `0.1.2` to npm (`cd cli && npm publish`) is a separate release action that requires explicit user authorization. `INIT_COMMAND` in `frontend/src/data/mcpAgents.ts` is already `npx --yes @uihub1/cli@latest mcp init`; until `0.1.2` is published, that command resolves `0.1.1` static snippets.

> **Post-push verification (2026-12-30, commit `db3fe3a2`)**: `https://www.uihub.codes/api/cli/auth/health` returns `200 {"ok":true,"status":"ok","mongo":"connected"}`; `/api/health` returns `200` (`backend: online`, `mcp: online`); `/api/v1/config/push-vapid` returns `200 {"enabled":true,...}`; `/cli/auth?user_code=ABCD-EFGH&connect=1` returns `200`. Render remains suspended on free-trial limit until the 1st.

### Option B - Standalone `mcp-server` on Render / VPS (dedicated MCP + CLI auth host)

`mcp-server/src/index.ts` mounts `/api/cli/auth`, `/mcp`, `/api/mcp`, `/api/dashboard/mcp`, `/api/admin/mcp`, and `/health`.

Service settings:

- Root directory: `mcp-server` (or run from repo root with `npm --prefix mcp-server ...`).
- Build command: `npm install && npm run build`
- Start command: `npm start` (`node dist/index.js`)
- Node version: `>=18.18` (Node 20 LTS recommended; Render `NODE_VERSION` env var may be used).
- Port: `PORT` (default `3001`). Health check path: `/health`.

Environment variables on Render:

- `MONGODB_URI`, `MONGODB_DB` (`uihub`), Firebase Admin credentials (`FIREBASE_SERVICE_ACCOUNT_JSON` or the 3 individual vars), `MCP_ADMIN_EMAILS`.
- `NODE_ENV=production`.
- `CLI_VERIFICATION_URI=https://www.uihub.codes/cli/auth` (keep browser approval on the main website domain).
- `CLI_MCP_ENDPOINT=https://<your-mcp-host>/api/mcp` - set this explicitly on a standalone Render host. Default fallback is `https://www.uihub.codes/api/mcp`; if users log in through Render directly and `CLI_MCP_ENDPOINT` still points to an unreachable Vercel API, CLI commands would use the wrong endpoint after login. `/api/mcp` works on standalone `mcp-server` as well as `/mcp`.
- Optional `CLI_ALLOWED_ORIGINS` / `MCP_ALLOWED_ORIGINS` (`https://www.uihub.codes` is already default), `REDIS_URL`, `UPSTASH_REDIS_REST_TOKEN`.

Connecting Vercel frontend and CLI clients to a Render / external API host:

1. Un-suspend the Render service in Render Dashboard (requires owner action).
2. On Vercel, set `VITE_MCP_API_URL=https://<render-service>.onrender.com` and redeploy frontend so `MCP_BASE_URL` points to Render for dashboard/admin MCP panels.
3. For browser `/cli/auth` approval to reach Render's auth API when Vercel itself does not host `/api/cli/auth`:
   - Set Vercel env `VITE_CLI_AUTH_API_BASE=https://<render-service>.onrender.com/api/cli/auth` and rebuild frontend (`cliAuth.ts` accepts absolute HTTPS URLs).
   - Browser POSTs use `credentials: 'include'` and `x-csrf-token` header; the `uihub_cli_csrf` cookie is `SameSite=Lax`, so cross-site cookie POSTs from `uihub.codes` to `onrender.com` will not carry the CSRF cookie. Same-origin Vercel (`/api/cli/auth` via `api/index.js`) is strongly preferred for the browser approval page. If cross-site is unavoidable, set `CLI_ALLOWED_ORIGINS` and verify cookie/CORS policy explicitly.
4. For CLI clients using Render directly:
   ```bash
   ui-hub login --endpoint https://<render-service>.onrender.com/api/mcp --auth-url https://<render-service>.onrender.com/api/cli/auth
   ```
   CLI calls are non-cookie bearer calls, so they work cross-origin cleanly. `--endpoint` is saved to `config.json` (non-secret); auth base defaults to `<endpoint origin>/api/cli/auth`, so `--auth-url` is only needed when auth lives on a different origin than MCP.

### Option C - Unified backend Express host (`backend/src/server.js`) on Render / VPS

- `backend` `postinstall` installs `mcp-server` deps and `build` runs `cd ../mcp-server && npm install && npm run build`.
- Build command: `npm install && npm run build` from `backend` (or `cd backend && npm install && npm run build` from repo root - backend `node_modules` must exist for its best-effort junction linking `mcp-server/node_modules`).
- Start command: `npm start` (`node src/server.js`), port `PORT` (default `5000`).
- Exposes `/api/cli/auth`, `/api/mcp`, `/mcp`, `/api/dashboard/mcp`, `/api/admin/mcp`, `/health`, and `/api/health` plus existing `/v1/*` REST routes.
- `cliAuthRouter` and `mcpRouter` dynamically import `../../mcp-server/dist/...` and log a warning if missing - verify startup logs for `[CLI-Auth] CLI browser auth routes mounted at /api/cli/auth`.
- Set `CLI_MCP_ENDPOINT=https://<backend-host>/api/mcp` on that host.

## 6. Post-deploy verification commands

Run from PowerShell (Windows) or bash (use `curl` instead of `curl.exe` on macOS/Linux). Never paste real access tokens, API keys, or private keys into shared logs or tickets.

### 6.1 Health, headers, SEO, and routing smoke checks

```powershell
# CLI auth API health: expect HTTP 200 and "ok":true (503 means MONGODB_URI missing/unreachable)
curl.exe -i https://www.uihub.codes/api/cli/auth/health

# Unified backend health: expect HTTP 200 (mcpMounted true; Redis optional)
curl.exe -i https://www.uihub.codes/api/health

# Browser page returns SPA shell with X-Robots-Tag: noindex, nofollow
curl.exe -sI "https://www.uihub.codes/cli/auth?user_code=ABCD-EFGH"
# Note: Vercel header rule matches path /cli/auth regardless of query string.
# Verify the response header 'x-robots-tag: noindex, nofollow' is present.

# Sitemap must NOT list /cli/auth (expect 0 matches)
(Select-String -InputObject (Invoke-WebRequest -UseBasicParsing https://www.uihub.codes/sitemap.xml).Content -Pattern '/cli/auth' -AllMatches).Matches.Count
```

### 6.2 CSRF, PKCE device start, cancel, and strict-body checks (no real user approval)

Generate a throwaway PKCE challenge/verifier pair locally (verifier never leaves your shell in these manual checks except to localhost/test endpoint you own):

```powershell
$pair = node -e "const c=require('crypto');const v=c.randomBytes(32).toString('base64url');const s=c.createHash('sha256').update(v).digest('base64url');console.log(JSON.stringify({v,s}))" | ConvertFrom-Json
$devBody = @{ code_challenge = $pair.s; code_challenge_method = 'S256'; client_name = 'smoke-test'; device_name = 'operator-check' } | ConvertTo-Json -Compress
$dev = Invoke-RestMethod -Method Post -Uri https://www.uihub.codes/api/cli/auth/device -ContentType 'application/json' -Body $devBody
$dev | Format-List
# Expected: device_code, user_code (XXXX-XXXX), verification_uri = https://www.uihub.codes/cli/auth, expires_in, interval (default 5)
```

Continue smoke checks (PowerShell):

```powershell
# Strict .strict() body check -> HTTP 400 on unknown field 'hack'
try { Invoke-WebRequest -UseBasicParsing -Method Post -Uri https://www.uihub.codes/api/cli/auth/device -ContentType 'application/json' -Body (@{ code_challenge=$pair.s; code_challenge_method='S256'; hack='x' } | ConvertTo-Json) } catch { $_.Exception.Response.StatusCode.value__ }

# Disallowed Origin on browser route -> HTTP 403
try { Invoke-WebRequest -UseBasicParsing -Method Post -Uri https://www.uihub.codes/api/cli/auth/lookup -Headers @{ Origin = 'https://evil.example.com' } -ContentType 'application/json' -Body (@{ user_code = $dev.user_code } | ConvertTo-Json) } catch { $_.Exception.Response.StatusCode.value__ }

# Cancel -> 200 { ok: true }; subsequent /token -> 400 access_denied
Invoke-RestMethod -Method Post -Uri https://www.uihub.codes/api/cli/auth/cancel -ContentType 'application/json' -Body (@{ device_code = $dev.device_code } | ConvertTo-Json)
try { Invoke-WebRequest -UseBasicParsing -Method Post -Uri https://www.uihub.codes/api/cli/auth/token -ContentType 'application/json' -Body (@{ device_code = $dev.device_code; code_verifier = $pair.v } | ConvertTo-Json) } catch { (New-Object IO.StreamReader($_.Exception.Response.GetResponseStream())).ReadToEnd() }
```

### 6.3 Existing MCP and `uh_live_` regression checks

In bash (single-quoted JSON body needs no backslashes):

```bash
# Unauthenticated MCP call -> JSON-RPC error (-32001 or -32600 on invalid session), never 500
curl -s -X POST https://www.uihub.codes/api/mcp -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'

# With an existing uh_live_ key (PowerShell: use $env:UI_HUB_API_KEY instead of $UI_HUB_API_KEY)
curl -s -X POST https://www.uihub.codes/api/mcp -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" -H "Authorization: Bearer $UI_HUB_API_KEY" -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

Stateless single-shot HTTP calls depend on transport session mode in `mcp.ts` (Streamable HTTP may require `initialize` + `mcp-session-id` header on subsequent calls). For an end-to-end MCP protocol check use the real CLI client:

```powershell
# Windows PowerShell
ui-hub mcp init --key $env:UI_HUB_API_KEY
```

This verifies `initialize` + `tools/list` against `https://www.uihub.codes/api/mcp` with your real `uh_live_` key and prints editor config blocks without writing files.

## 7. Definition of Done: real browser login test

Definition of Done from the specification:

> A developer can run the real UI HUB CLI, be automatically sent to `https://www.uihub.codes/cli/auth` when authentication is required, sign in and explicitly approve the connection, return to the terminal, and successfully run an authenticated UI HUB command without manually copying a secret token.

Preconditions: section 6 health/routing checks pass, production (or staging) has `MONGODB_URI` + Firebase Admin env configured, and you have a built CLI from this repo (`cd cli && npm install && npm run build`, then `npm install -g .` or use `node dist/cli.js`).

### Test A - Explicit `ui-hub login` happy path

1. Ensure clean state: `ui-hub logout` (or use a fresh `UI_HUB_CONFIG_DIR` directory for test isolation).
2. Run `ui-hub login` in a normal interactive terminal on your developer machine.
3. Verify CLI output:
   - Prints verification URL `https://www.uihub.codes/cli/auth`, a `XXXX-XXXX` user code, and expiration notice.
   - Opens the default browser to `https://www.uihub.codes/cli/auth?user_code=...` (or prints it to open manually if browser launch fails).
4. In browser:
   - Sign in with Google or email/password (or create account) with your real UI HUB account.
   - Confirm page shows your email, plan, client/device info, and scopes (`components:read`, `code:read`, `prompts:read`, `usage:read`).
   - Click **Approve** -> page shows confirmation and tells you to return to terminal. **Never shows a token.**
5. Back in terminal (within 10 minutes): polling CLI receives `uh_cli_` token, saves it to OS secure storage (or prints `0600` fallback warning), writes non-secret `{ endpoint }` to `config.json`, and exits `0`.
6. Run authenticated commands without passing any key:

   ```bash
   ui-hub whoami
   ui-hub usage
   ui-hub search "pricing card"
   ui-hub code <a-free-component-id> --dry-run   # or omit -o to print source
   ui-hub doctor
   ```

   Expected: `whoami` shows `authType: cli_session` and your email/plan; `usage` shows real UTC-day counts; `search` returns results; `doctor` exits `0` with `credential-store`, `auth-api`, `backend-health`, `mcp-endpoint`, and `authentication` checks `ok: true`. `--json` variants emit pure JSON on stdout (status lines on stderr).

### Test B - Auto-auth from a protected command (no prior login)

1. Sign out (`ui-hub logout`) to clear credentials.
2. Run a pure read command in an interactive TTY: `ui-hub search "button"`.
3. CLI detects missing auth, auto-starts browser login once, prints URL/code, opens `/cli/auth`, waits for Approve, saves session, and executes `search "button"` with exit `0` - no manual token copy.

### Test C - Manual fallback on SSH / headless / no auto-open browser

1. On the remote machine run `ui-hub login --paste` (aliases: `--manual`, `--no-browser`).
2. On your laptop/phone open the printed `https://www.uihub.codes/cli/auth?user_code=...` URL, sign in, and click Approve.
3. Remote CLI polls `/token`, stores session via Secret Service (or `0600` fallback outside git repos with stderr warning), exits `0`. Verify with `ui-hub whoami`.

### Test D - Cancel, Ctrl+C, and open-redirect safety

- **Cancel in browser**: run `ui-hub login`, click **Cancel** on `/cli/auth` -> CLI exits `3` with `AUTH_ERROR` (`access_denied`). With `--json` stdout is `{ "error": "AUTH_ERROR", "message": ... }`.
- **Ctrl+C in terminal**: run `ui-hub login` and press `Ctrl+C` -> CLI sends best-effort `POST /api/cli/auth/cancel`, exits with code `130` (`$LASTEXITCODE` in PowerShell / `$?` in bash). Subsequent browser Approve on that cancelled request is rejected because it is no longer `pending`.
- **Tampered query params**: open `https://www.uihub.codes/cli/auth?user_code=XXXX-XXXX&redirect=https://evil.example.com` -> page ignores `redirect` and never navigates to `evil.example.com`.

### Test E - Revocation and logout semantics

- **`ui-hub logout` on a `uh_cli_` session**: calls `POST /api/cli/auth/revoke` with Bearer, clears local secure storage and legacy `config.json` `apiKey`, exits `0`. Using that revoked token afterwards returns `401 session_revoked` -> CLI `AUTH_ERROR` exit `3`.
- **`ui-hub logout` on an explicit `uh_live_` key**: clears local storage only; the dashboard API key stays active in `/dashboard/mcp` (`/revoke` returns `revoked: false` for `uh_live_`).
- **Offline `logout`**: if the auth server is unreachable during `ui-hub logout`, local credentials are still cleared, JSON reports `serverRevokeFailed: true`, and exit code is `0`.
- **Dashboard revocation (`/dashboard/mcp`)**: open `https://www.uihub.codes/dashboard/mcp`, find the active session in the **CLI Sessions** card, click **Revoke**. Next CLI call using that session (`ui-hub whoami`) fails with `AUTH_ERROR` exit `3` (or auto-login prompt in an interactive TTY pure read if auto-login is not disabled).
- **Admin revocation (`/admin/mcp/security`)**: with an account allowed by `requireAdmin` (tier `ADMIN`/`ELITE` or `MCP_ADMIN_EMAILS`), open `https://www.uihub.codes/admin/mcp/security`, review **CLI Browser Auth** summary/events/sessions, revoke a test session, and confirm `CLI Session Revoked (Admin)` appears in `/admin/mcp/audit`.

## 8. Local development and staging testing

Never run manual local experiments against production user data without explicit authorization; use a dev Mongo DB (`MONGODB_DB=uihub_dev`) and test Firebase accounts. Automated tests use mocks only.

1. Build `mcp-server` so `backend/src/server.js` can import `../../mcp-server/dist/routes/cliAuth.js`:
   ```bash
   cd mcp-server && npm install && npm run build
   ```
2. Configure local `backend/.env` (never committed): `MONGODB_URI` (dev/local), `MONGODB_DB=uihub_dev`, `FIREBASE_SERVICE_ACCOUNT_JSON` (dev project), `PORT=3001`.
   - Port `3001` matches `cliAuth.ts` Vite `DEV` default `http://localhost:3001/api/cli/auth` and built-in Origin allowlist.
   - Backend default port is `5000` if `PORT` is unset; on `5000` pass `--auth-url http://localhost:5000/api/cli/auth` to CLI and set `VITE_CLI_AUTH_API_BASE=http://localhost:5000/api/cli/auth` for frontend.
3. Start backend (`cd backend && npm install && npm run dev`). Confirm log `[CLI-Auth] CLI browser auth routes mounted at /api/cli/auth` (if missing, rebuild `mcp-server`).
4. Start frontend (`cd frontend && npm install && npm run dev`, typically `http://localhost:5173`). Use `http://localhost:5173` (not `127.0.0.1`) so cookies to `localhost:3001` are same-site under `SameSite=Lax`.
5. Point CLI at local backend:

   ```powershell
   # PowerShell (bash: export UI_HUB_CONFIG_DIR=/tmp/ui-hub-dev-cfg)
   $env:UI_HUB_CONFIG_DIR = 'D:\CacheRelocation\Temp\ui-hub-dev-cfg'
   $env:UI_HUB_AUTH_URL = 'http://localhost:3001/api/cli/auth'
   ui-hub login --endpoint http://localhost:3001/api/mcp --paste
   ui-hub --endpoint http://localhost:3001/api/mcp whoami
   ```

- HTTP is allowed only for `localhost` / `127.0.0.1`.
- `config.json` persists `endpoint` only; `UI_HUB_AUTH_URL` supplies a custom auth base.
- `UI_HUB_CONFIG_DIR` isolates dev sessions from your real profile.
- Standalone alternative: run `mcp-server` alone on port `3001` (`cd mcp-server && npm run dev` with `PORT=3001`); it serves both `/api/cli/auth` and `/api/mcp` on `3001`.

## 9. Rollback procedure (non-destructive, preserves existing surfaces)

Rollback must never break `/mcp`, `/api/mcp`, `uh_live_` keys, website login, `users` documents, or admin dashboard/telemetry. This change set is additive:

- Browser auth adds **new** collections (`cli_auth_requests`, `cli_sessions`, `cli_auth_events`) and **new** routes (`/api/cli/auth/*`, dashboard/admin `/cli-*` routes).
- `mcp_api_keys` documents and `uh_live_` verification paths are unchanged (`user.scopes === undefined`). Scope checks run only when `user.scopes !== undefined`, so `uh_live_` MCP clients are unaffected by CLI session state or revocation.

### Backend / Vercel rollback

1. **Vercel Instant Rollback (fastest, restores frontend + `/api` together)**: Vercel Dashboard -> Project -> Deployments -> previous known-good production deployment -> **Promote to Production**.
   - Keeps `MONGODB_URI` and existing env settings of the target environment as configured by Vercel (check env var history if you added required env keys for a partially rolled-back backend).
   - In-flight `uh_cli_` sessions minted before rollback will fail on a rolled-back backend (CLI prompts re-login or returns `AUTH_ERROR`).
2. **Render / standalone `mcp-server` or backend Express rollback**: Render Dashboard -> service -> Deploys -> **Rollback to this deploy** on the previous release (or revert commit on deploy branch with user authorization). Leave `MONGODB_URI` and `mcp_api_keys` untouched.
3. **Never run destructive DB cleanup during rollback**:
   - Never drop `users`, `mcp_api_keys`, or `mcp_audit`.
   - `cli_auth_requests` expire automatically in ~10 minutes (TTL + code checks); `cli_sessions` expire within their TTL (default 30 days); `cli_auth_events` expire after retention days (default 90).
   - To invalidate active CLI sessions without deleting data, revoke them via dashboard/admin or set `status: 'revoked'` on specific session documents (never run `deleteMany`/`drop` without explicit user authorization).

### Frontend rollback and version-skew behavior

- **Rolling back frontend and backend together** (single Vercel Instant Rollback) avoids version skew completely and removes `/cli/auth` route/headers cleanly.
- If only backend is rolled back while new frontend stays live:
  - `/cli/auth` cannot reach `/api/cli/auth` and surfaces an API/network error to the user (never fakes success or issues tokens).
  - Dashboard `CliSessionsCard` and Admin `CliAuthSecurityPanels` render error/empty states while existing API key panels continue working.

### CLI client rollback

- Users can roll back the CLI to `uh_live_`-only behavior by rolling back the deployment (frontend + backend + `/api/cli/auth`) and continuing to use their existing `uh_live_` API key (`UI_HUB_API_KEY` or `ui-hub login --key`); no GitHub tarball install is required.
- Backward compatibility in the new CLI is bidirectional for `uh_live_` users:
  - `--key` / `--api-key` and `UI_HUB_API_KEY` behave as before (never trigger auto-login).
  - `resolveConfig` precedence and `keyLabel` strings are unchanged (covered by `config.test.ts`).
  - `mcp init --print` and `mcp config` keep the legacy copy-paste flow (`YOUR_UI_HUB_API_KEY` placeholder for `uh_cli_` sessions; `uh_live_` keys embedded as before). Default `mcp init` performs Direct Connect and writes real credentials.
  - `--json` error envelope stays `{ error, message }` on pure stdout and exit codes `0/1/2/3` are unchanged (`130` is new for Ctrl+C only).
- `INIT_COMMAND` in `frontend/src/data/mcpAgents.ts` is `npx --yes @uihub1/cli@latest mcp init`; rollback to published `0.1.1` restores static snippet behavior on the homepage.

### Post-rollback verification

1. `curl -sI https://www.uihub.codes/api/health` and `curl -sI https://ui-hub-mcp.onrender.com/health` (if Render host used) return `200`.
2. Existing `uh_live_` key runs `ui-hub --key $env:UI_HUB_API_KEY search button --json` with exit `0`.
3. Website email/password and Google login at `/login` work normally.
4. Admin MCP dashboard (`/admin/mcp/*`) and user `/dashboard/mcp` load and show keys/usage/telemetry.

## 10. Security incident response and ongoing operations

### 10.1 Suspected leaked `uh_cli_` token

1. On the machine: run `ui-hub logout` (revokes via `/api/cli/auth/revoke`, then deletes from OS secure storage).
2. If the machine is unavailable: user revokes in browser at `https://www.uihub.codes/dashboard/mcp` -> **CLI Sessions** -> **Revoke**; admin can revoke at `/admin/mcp/security` -> CLI sessions.
3. Confirm session status is `revoked` in `cli_sessions`. Revoked tokens fail immediately with `401 session_revoked` on REST `/me` and `-32001` on MCP.

### 10.2 Suspicious authorization activity (brute force, replay, phishing)

Check `/admin/mcp/security` panels and `cli_auth_events` for:

- `exchange_failed` with `reason: 'code_replay'` (reuse of an already-exchanged `device_code`) or bursts of `pkce_mismatch`.
- Repeated `denied`/`expired` events, or high `slow_down` (`poll_too_fast`) rates.

Built-in protections already active:

- Per-IP and per-user limiters on all `/api/cli/auth` routes; `slow_down` adds `CLI_AUTH_SLOW_DOWN_INCREMENT` seconds to polling interval with `Retry-After`.
- 10 PKCE mismatches deny an approved request; `user_code` alphabet excludes ambiguous characters (`0/O`, `1/I`) and expired codes fail with `expired_token`.
- Phishing guidance for users: only approve when the `user_code` on screen matches your own terminal and you just ran `ui-hub login`. `/cli/auth` never shows a token to copy or paste.

### 10.3 Rotating credentials safely (never print values)

- **Firebase Admin service account**:
  1. Create a new key in Firebase Console -> Project Settings -> Service Accounts.
  2. Update `FIREBASE_SERVICE_ACCOUNT_JSON` (or `FIREBASE_PROJECT_ID` + `FIREBASE_CLIENT_EMAIL` + `FIREBASE_PRIVATE_KEY`) in Vercel/Render env settings UI without echoing values to logs or git.
  3. Redeploy so warm processes reinstantiate `FirebaseService` (the Firebase Admin app instance is cached per process).
  4. Delete the old key in Google Cloud IAM only after `/api/cli/auth` approvals succeed.
- **MongoDB `MONGODB_URI`**: update env var, redeploy/restart, verify `/api/cli/auth/health` returns `200`. On Mongo outage `/me` returns `503 temporarily_unavailable`, `/token` fails closed, MCP returns `-32003`, and CLI maps these to exit `1` (never auto-login).
- **Serverless timeouts**: `api/index.js` `maxDuration` is `30` seconds. Device login does not hold open long-poll HTTP requests - each `/token` request returns immediately (`authorization_pending` or token) and the CLI sleeps `interval` seconds (default `5s`) locally between requests. Therefore 10-minute device TTL never hits a serverless timeout.

## 11. Security checks completed

Verified in source and tests (mock-only in automated tests):

- **PKCE S256**: verifier only in CLI memory, sent only to `/token`; server compares S256 with `timingSafeEqual`; verifier charset `[A-Za-z0-9\-._~]{43,128}`; 10 failures deny request.
- **Hash-only persistence**: MongoDB stores SHA-256 hashes of `device_code`, `user_code`, and `uh_cli_` tokens only. Raw secrets returned once in `/device` and `/token` with `Cache-Control: no-store`. Events/logs never include raw tokens, device codes, or verifiers.
- **Browser isolation**: browser never receives or handles `uh_cli_` tokens. Browser POSTs require `Origin` allowlist + CSRF double-submit cookie/header (timing-safe compare); `zod` `.strict()` rejects unknown fields; `verifyIdToken` via Firebase Admin + fail-closed `assertAccountActive` (`users` suspension flags).
- **Redirect and HTTPS safety**: `/cli/auth` reads only `user_code` from query (`redirect`/`next`/`returnTo` ignored); `CLI_VERIFICATION_URI` rejects query/hash/userinfo and non-HTTPS outside localhost; server `requireHttpsOutsideLocal` (`426`) and CLI HTTPS-only checks outside localhost.
- **Atomic transitions**: `findOneAndUpdate` status filters guard approve/deny/cancel and `approved -> exchanged`; replayed `device_code` returns `invalid_grant` (`code_replay` event).
- **OS credential storage**: Windows DPAPI (CurrentUser) via PowerShell stdin; macOS Keychain via `/usr/bin/security -i` stdin (`ui-hub-cli`/`default`); Linux `secret-tool` stdin; `0600` fallback (`0700` dir) refuses git projects and warns on stderr; `config.json` stores `{ endpoint }` only; `mcp init --print` never embeds `uh_cli_` tokens; default Direct Connect writes them to editor configs only (0600) and never echoes them.
- **Safe writes and auto-login**: `use`, `code -o`, `template source -o` refuse overwrite without `--force`/`--yes` or TTY consent, support `--dry-run`, write atomically. Auto-login never runs in CI/non-TTY/`UI_HUB_NO_AUTO_LOGIN=1`/`--key`/`UI_HUB_API_KEY` and never retries writes, `isError`, `SCOPE_INSUFFICIENT`, 429, network, or 5xx/`-32003`.
- **SEO / noindex**: meta `noindex, nofollow`, `X-Robots-Tag: noindex, nofollow`, omitted from `sitemap.xml`, crawlable (not disallowed in `robots.txt`).

## 12. Pre-release verification matrix

All automated tests use mocks (in-memory Mongo, stubbed `fetch`, fake keystore processes) and never touch production credentials.

| Directory | Command | Expected result |
|:---|:---|:---|
| `mcp-server` | `npx tsc --noEmit` | exit `0` |
| `mcp-server` | `npm run build` | exit `0`, `check-source-coverage` OK (51/51 premium ids, 205 source entries) |
| `mcp-server` | `npm test` | exit `0` (19 files, 235 tests incl. 25 `cliAuth.test.ts`) |
| `backend` | `npm test` | exit `0` (130 pass, incl. `check:premium`) |
| `cli` | `npm run build` | exit `0` |
| `cli` | `npm test` | exit `0` (12 test files, 78 tests) |
| `frontend` | `npm run lint` (`tsc --noEmit`) | exit `0` |
| `frontend` | `npx vitest run src/services/cliAuth.test.ts src/routing/vercelRouting.test.ts` | exit `0` |
| `frontend` | `npm run build` | exit `0`, `dist/sitemap.xml` has 0 `/cli/auth` URLs (254 URLs) |
| `frontend` | `node scripts/check-seo.mjs` | exit `0` |

Known pre-existing issue (not caused by CLI auth, intentionally not modified):
- `cd frontend && npm test` (full suite) reports 287 passed, 1 failed: `src/seo/seo.test.ts:139` expects `'Craft the Future, of UI'` while the current homepage heading is `'Free Animated React UI Components'`.

Frontend tests:
- `src/services/cliAuth.test.ts` (9 tests): user-code normalization/validation and query extraction ignoring redirect parameters.
- `src/routing/vercelRouting.test.ts`: `/cli/auth` rewrite and `X-Robots-Tag` header configuration in Vercel configs.

## 13. Related documentation

- [CLI user reference (`docs/cli.md`)](./cli.md)
- [CLI package README](../cli/README.md)
- [MCP server reference (`docs/mcp.md`)](./mcp.md)
- [Architecture audit, compatibility contract, and blueprint (`docs/cli-browser-auth-plan.md`)](./cli-browser-auth-plan.md)
