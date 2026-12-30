# UI HUB CLI

One command. Any component.

The UI HUB CLI searches components, templates, and animations, pulls copy-paste-ready source into your project, signs you in through your browser on your normal UI HUB account, and connects AI editors to the hosted MCP server. No runtime package to ship.

`npm package ui-hub-cli` - `Node 18+` - `Next.js, Vite and any React + Tailwind app`

The CLI is a **thin client** of the existing UI HUB backend and MCP server (`mcp-server/`):

- **Catalog, code, templates, animations, prompts**: JSON-RPC 2.0 over MCP Streamable HTTP to `https://www.uihub.codes/api/mcp` (same tools, tiers, scopes, telemetry, and rate limits as every other MCP client).
- **Browser login and account status**: OAuth 2.0 Device Authorization Grant (RFC 8628) + PKCE S256 against `https://www.uihub.codes/api/cli/auth` with browser approval at `https://www.uihub.codes/cli/auth`.
- **Credentials**: scoped `uh_cli_...` browser sessions (default 30-day expiry, revocable) for terminal use, or `uh_live_...` API keys for CI and editor MCP configs. There is no separate CLI user database.

Package: `ui-hub-cli` (`0.1.1`) - bins: `ui-hub`, `ui-hub-cli` - Node.js `>=18.18` - zero runtime npm dependencies.

## Quick start

From zero to your first component.

Set up your terminal
Signs in once per machine through `https://www.uihub.codes/cli/auth`. No token to copy or paste.

```bash
npx --yes ui-hub-cli@latest login
```

Or skip login and run a command
Protected reads auto-start browser login when you are signed out.

```bash
npx --yes ui-hub-cli@latest search "pricing card"
```

Pull one component
Source lands in your project as plain files you own; `--dry-run` previews first.

```bash
npx --yes ui-hub-cli@latest use spotlight-cards --dry-run
npx --yes ui-hub-cli@latest use spotlight-cards
```

Verify your session

```bash
npx --yes ui-hub-cli@latest whoami
npx --yes ui-hub-cli@latest usage
npx --yes ui-hub-cli@latest doctor
```

> **Availability note**: `ui-hub-cli` is npm-ready (`ui-hub-cli@0.1.1`, zero runtime dependencies) but **not yet published to npm** (`npm view ui-hub-cli` returns 404). The npm commands above are the target user-facing install contract; they work as soon as the package is published. Before publish, install locally from this checkout with `cd cli && npm install && npm run build && npm install -g .`, then replace `npx --yes ui-hub-cli@latest` with `ui-hub` (see [Install](#install)). No Git clone or GitHub release URL is required.

## Install

Install globally (recommended once published):

```bash
npm install -g ui-hub-cli
ui-hub --help
ui-hub version
```

Run without a global install:

```bash
npx --yes ui-hub-cli@latest --help
npx --yes ui-hub-cli@latest whoami
```

From a local checkout of this repository (works right now, before npm publish):

```bash
cd cli
npm install
npm run build          # compiles src/ -> dist/
npm install -g .       # exposes ui-hub and ui-hub-cli bins
ui-hub --help
```

### Running from this repository

If you are working in a local checkout of `UI-HUB-`:

```bash
# From repo root
npm run build:cli                          # cd cli && npm install && npm run build
npm run ui-hub -- --help                   # runs node cli/dist/cli.js
npm run ui-hub -- login
npm run ui-hub -- search "pricing card"
npm run test:cli                           # cd cli && npm test
npm run cli:dev -- whoami                  # runs from TypeScript source via tsx

# Or directly inside cli/
cd cli
npm run dev -- --help
node dist/cli.js version
```

## AI editors

Hand it to your agent.

Config - run once

```bash
npx --yes ui-hub-cli@latest mcp init
```

Prints ready-to-paste MCP config blocks for Cursor / Windsurf / Antigravity (`.cursor/mcp.json`), Claude Desktop, Claude Code and OpenAI Codex, pointing at the hosted endpoint `https://www.uihub.codes/api/mcp`. Run it once per machine, add the block to your editor settings, then restart the editor. Aliases: `ui-hub mcp setup`, `ui-hub mcp config`, `ui-hub init`.

Runtime - hosted

The MCP server is **hosted** at `https://www.uihub.codes/api/mcp`. There is no local stdio process to start or keep running: once configured, your editor connects over HTTP and starts calling tools automatically. `mcp init` never embeds browser session tokens (`uh_cli_...`) into editor configs; it emits `YOUR_UI_HUB_API_KEY`, which you can replace with a `uh_live_...` key from `/dashboard/mcp`.

## Table of Contents

- [Quick start](#quick-start)
- [Install](#install)
- [AI editors](#ai-editors)
- [First-time login and browser approval](#first-time-login-and-browser-approval)
  - [Automatic authentication](#automatic-authentication-for-protected-commands)
- [Authentication methods](#authentication-methods)
- [Account and diagnostic commands](#account-and-diagnostic-commands)
- [Safe file writes](#safe-file-writes)
- [Command reference](#command-reference)
- [Per-command detail](#per-command-detail)
- [Free vs Pro and rate limits](#free-vs-pro-and-rate-limits)
- [Credential precedence](#credential-precedence)
- [Configuration](#configuration)
- [Supported operating systems and credential storage](#supported-operating-systems-and-credential-storage)
- [Security model](#security-model)
- [How to revoke CLI access](#how-to-revoke-cli-access)
- [Environment variables](#environment-variables)
- [Endpoint configuration](#endpoint-configuration)
- [JSON mode and exit codes](#json-mode-and-exit-codes)
- [Examples](#examples)
- [Troubleshooting](#troubleshooting)
- [Architecture and project layout](#architecture-and-project-layout)
- [Development and tests](#development-and-tests)

## First-time login and browser approval

`ui-hub login` implements OAuth 2.0 Device Authorization Grant (RFC 8628) with PKCE S256:

1. The CLI generates a random PKCE `code_verifier` in memory and sends only its SHA-256 `code_challenge` to `POST /api/cli/auth/device`.
2. The terminal always prints the verification URL (`https://www.uihub.codes/cli/auth`), the short `user_code` (for example `ABCD-EFGH`), and opens `https://www.uihub.codes/cli/auth?user_code=...` in your default browser.
3. In the browser, sign in to your normal UI HUB account (or create one with email/password or Google) and review the device name, requested scopes, and account plan.
4. Click **Approve** to grant access, or **Cancel** to deny it. Nothing is ever auto-approved.
5. The CLI polls `POST /api/cli/auth/token` (respecting `interval`, `slow_down`, and `Retry-After`), exchanges `device_code` + `code_verifier` for a `uh_cli_...` session token, and stores it in OS secure storage.
6. `config.json` saves only `{ "endpoint" }` - never the session token.

### Manual / paste fallback (`--paste`)

For SSH sessions, containers with a browser, or headless machines (where auto-opening a browser fails):

```bash
ui-hub login --paste
# Aliases: --manual, --no-browser
```

`--paste` never asks you to paste an access token or refresh token into the terminal. Instead:

- It skips auto-opening a browser (`browser auto-open skipped`) but always prints the verification URL and `user_code`.
- Open that URL on any device (laptop, phone, another desktop), sign in, enter the code if prompted, and approve.
- The CLI keeps polling and completes login automatically once approved.

Press `Ctrl+C` at any time during login to cancel cleanly: the CLI makes a best-effort `POST /api/cli/auth/cancel` call, removes its signal handler, and exits with code `130`.

### API key login (`--key` / `--api-key`)

For editor MCP configs, automation, or machines without a browser you can also authenticate with a `uh_live_...` API key from `https://www.uihub.codes/dashboard/mcp` (shown once at creation):

```bash
ui-hub login --key uh_live_your_key_here
ui-hub login --api-key uh_live_your_key_here   # identical alias
```

`login --key`:

- Validates the key against the live MCP endpoint with a real `tools/list` call before saving.
- On failure, exits with code `3` (`AUTH_ERROR`) and leaves any previously saved credential untouched.
- Saves the key to OS secure storage (or `0600` fallback), writes `{ "endpoint" }` to `config.json`, and removes any legacy `apiKey` from `config.json`.
- Never prints the full key back to stdout (only a masked label).

### CI and non-interactive use

Browser sessions are not for CI. Use a `uh_live_...` API key:

```bash
export UI_HUB_API_KEY="uh_live_your_ci_key"
export UI_HUB_NO_AUTO_LOGIN=1
ui-hub search button --json
ui-hub code spotlight-cards -o src/components/SpotlightCard.tsx --yes --json
```

- Auto-login is **never** triggered in CI (`CI=1` / `CI=true`), when `UI_HUB_NO_AUTO_LOGIN=1`, in non-TTY shells, or when `--key`, `--api-key`, or `UI_HUB_API_KEY` is set.
- Signed-out protected commands in non-interactive environments fail immediately with exit code `3` and (with `--json`) a pure `{"error":"AUTH_ERROR","message":"..."}` envelope on stdout.

### Automatic authentication for protected commands

Protected commands (`search`, `show`, `code`, `deps`, `categories`, `prompt`, `behavior`, `template`, `animation`, `use`, `whoami`, `usage`) auto-start browser login at most once per invocation:

- **Signed out in an interactive TTY**: runs `login`, saves the session, then resumes the original command once.
- **Expired/revoked stored `uh_cli_` session**: retries login and the command **only** for pure read commands (`search`, `show`, `deps`, `categories`, `behavior`, `prompt`, and `code`/`template`/`animation` without `-o`/`--output`).
- **Never auto-logs in or retries**: explicit `--key`/`--api-key`/`UI_HUB_API_KEY` runs, legacy `config.json` keys, CI, non-TTY, `UI_HUB_NO_AUTO_LOGIN=1`, network errors, HTTP 5xx, MCP `-32003` (backend unavailable), `-32029`/HTTP 429 rate limits, `SCOPE_INSUFFICIENT`, tool `isError` results, or write commands (`use`, `code -o`, `template source -o`, `--output`).

Public commands (`login`, `logout`, `config`, `mcp` / `init`, `doctor`, `help`, `version`) work without signing in.

## Authentication methods

### Browser session (default, recommended for humans)

`ui-hub login` (no flags) or running any protected command in an interactive terminal while signed out. Produces a scoped `uh_cli_...` session stored in OS secure storage.

### Browser session on a remote machine (`--paste`)

`ui-hub login --paste` (aliases `--manual`, `--no-browser`) prints the URL and `user_code` without auto-opening a browser. Approve from any other device. The CLI still never asks you to paste a token into the terminal.

### Explicit API key (`--key` / `--api-key` / `UI_HUB_API_KEY`)

Use `uh_live_...` keys for CI, non-interactive shells, and MCP editor configs. Explicit `--key` / `--api-key` / `UI_HUB_API_KEY` always take precedence over stored browser sessions and never trigger auto-login.

## Account and diagnostic commands

### `whoami [--json]`

Displays your account email, name, UID, plan (`FREE` / `PRO` / `ELITE` / `ADMIN`), auth type (`cli_session` vs `api_key`), session metadata (session id, expiry, device name, approved scopes), MCP tool availability, and endpoint. Never prints raw credentials (only a masked label or last-4 indicator).

### `usage [--json]`

Calls `GET /api/cli/auth/usage` to display real backend plan, daily limit, today's usage, remaining quota, reset time, and permissions/scopes. Never fabricates values. Requires `usage:read` scope on `uh_cli_` sessions (returns `SCOPE_INSUFFICIENT` with exit `1` if missing).

### `logout [--json]` (also `config logout`)

- With a `uh_cli_...` session: calls `POST /api/cli/auth/revoke` with `Authorization: Bearer` to revoke the session server-side, then clears OS secure storage and any legacy `config.json` `apiKey`.
- With a `uh_live_...` key: removes local storage only (revoke `uh_live_` keys in `/dashboard/mcp`).
- If the server is unreachable, local credentials are still cleared and the CLI reports `serverRevokeFailed: true` with exit code `0`.
- Never deletes your UI HUB account.

### `doctor [--json]`

Runs read-only diagnostics with actionable fixes and meaningful exit codes:

| Check | What it verifies |
|:---|:---|
| `runtime` | Node.js version (`>=18.18`) |
| `cli-version` | Installed CLI version and version/update info |
| `configuration` | MCP endpoint and auth base URL validity (HTTPS outside localhost) |
| `credential-store` | OS secure storage availability via isolated probe account `ui-hub-doctor-probe` (never touches your credential) |
| `auth-api` | `GET {authBase}/health` |
| `backend-health` | `GET {origin}/api/health` |
| `mcp-endpoint` | `GET {mcpEndpoint}/health` |
| `authentication` | Signed-out is informational (`ok: true`, no fix required); with a credential, verifies `GET /api/cli/auth/me` without printing tokens |
| `project` | Project root / `package.json` detection in the current directory |

Exit codes: `0` all checks pass (or signed-out only), `3` existing credential rejected (`AUTH_ERROR`), `1` other failed checks (network/service/storage). Every failed check includes a `fix` recommendation.

### `help` variants

```bash
ui-hub help                 # concise overview of all commands and common flags
ui-hub --help               # same as ui-hub help
ui-hub help --all           # full flags, auth rules, OS storage, env vars, exit codes
ui-hub help login           # help for one command
ui-hub login --help         # same as help login
```

### `mcp init` (alias `init`)

Prints ready-to-paste MCP config blocks for Cursor/Windsurf, Claude Desktop, Claude Code, and OpenAI Codex at `https://www.uihub.codes/api/mcp`, verifying `tools/list` when a credential is present.

- `uh_live_` API keys are embedded in the blocks and masked in `key` (`uh_live_xxxx...zzzz`).
- Browser session tokens (`uh_cli_...`) are **never** embedded in editor MCP configs: blocks use `YOUR_UI_HUB_API_KEY` so you can substitute a `uh_live_` key from `/dashboard/mcp`. CLI commands themselves use your browser session automatically.

## Safe file writes

`use`, `code -o`, and `template source -o` never silently overwrite your files:

1. Detect project root (nearest `.git` or `package.json`), framework (`Next.js`, `React + Vite`, etc.), package manager (`npm`, `pnpm`, `yarn`, `bun` from lockfiles), styling, and installed dependencies.
2. Print a `Planned file change:` summary to **stderr** (so `--json` stdout stays pure machine-readable JSON), including target path, overwrite/create status, framework, and missing packages plus the install command (`pnpm add ...`, `npm install ...`, etc.).
3. If the target exists, require `--force`, `--yes`, or interactive TTY confirmation. Non-TTY runs without those flags fail with `FILE_EXISTS` (exit `1`) and leave the file unchanged. Declining the prompt fails with `FILE_SKIPPED`.
4. `--dry-run` previews the exact plan and dependency summary without touching disk.
5. Real writes use atomic temp-file + rename so interrupted runs never leave half-written files.

## Command reference

All catalog data, permissions, tiers, and rate limits come from the existing UI HUB MCP server (`mcp-server/`).

```text
ui-hub login  [--paste|--manual|--no-browser] [--key <uh_live_...>|--api-key <key>] [--json]
ui-hub logout [--json]
ui-hub whoami [--json]
ui-hub usage  [--json]
ui-hub doctor [--json]
ui-hub config [set-endpoint <url> | logout] [--json]
ui-hub mcp init [--json] [--endpoint <url>] [--key <uh_live_...>]   # alias: ui-hub init
ui-hub help [--all | <command>]   |  ui-hub version

ui-hub search [query] [--kind components|templates|animations] [--category <cat>]
              [--framework react] [--styling tailwind|css|scss] [--tags a,b]
              [--premium|--free] [--json]
ui-hub show <componentId> [--json]
ui-hub code <componentId> [-o <file>] [--framework react] [--styling tailwind|css|scss]
          [--dry-run] [--force|--yes] [--json]
ui-hub deps <componentId> [--json]
ui-hub categories [--json]
ui-hub prompt <componentId> [--system claude|antigravity|lovable|codex] [--json]
ui-hub behavior "<effect>" [--category <cat>] [--limit <n>] [--json]
ui-hub template <id> | template search [query] | template source <id> [-o <file>] [--json]
ui-hub animation <id> | animation search [query] [--json]
ui-hub use <componentId> [dir] [--dry-run] [--force|--yes] [--json]
```

Global options: `--json`, `--endpoint <url>`, `--key <key>` (alias `--api-key`), `--auth-url <url>`, `-h`/`--help`, `-v`/`--version`. Flags work before or after the subcommand.

## Per-command detail

| Command | Description | Flags |
|:---|:---|:---|
| `login` | Browser OAuth device flow with PKCE (or `--key` API key mode) | `--paste`/`--manual`/`--no-browser`, `--key`/`--api-key`, `--endpoint`, `--auth-url`, `--json` |
| `logout` | Revoke `uh_cli_` session on server + clear local storage (`uh_live_` local-only) | `--json` |
| `whoami` | Account, plan, session metadata, scopes, tool count, endpoint (no tokens) | `--json` |
| `usage` | Real backend plan, UTC-day usage, remaining quota, reset time, permissions | `--json` |
| `doctor` | Runtime, version, config, keystore probe, auth API, backend, MCP health, auth status, project | `--json` |
| `config` | Show/set endpoint or log out | `set-endpoint <url>`, `logout` |
| `mcp init` / `init` | Print editor MCP blocks; verify `tools/list` | `--endpoint`, `--key`, `--json` |
| `search [query]` | Search components (default), templates, or animations | `--kind`, `--category`, `--framework`, `--styling`, `--tags`, `--premium`/`--free`, `--json` |
| `show <id>` | Component metadata, code (if plan allows), deps, usage | `--json` |
| `code <id>` | Print component source or write with `-o` | `-o`/`--output`, `--framework`, `--styling`, `--dry-run`, `--force`/`--yes`, `--json` |
| `deps <id>` | Component dependencies | `--json` |
| `categories` | Category names and counts | `--json` |
| `prompt <id>` | AI prompt for component | `--system claude\|antigravity\|lovable\|codex`, `--json` |
| `behavior "<vibe>"` | Visual behavior search | `--category`, `--limit`, `--json` |
| `template <id>` | Template metadata | `--json` |
| `template search [q]` | Search templates | `--category`, `--premium`/`--free`, `--json` |
| `template source <id>` | Full template source (Pro) or safe write with `-o` | `-o`/`--output`, `--dry-run`, `--force`/`--yes`, `--json` |
| `animation <id>` / `animation search [q]` | Animation details or search | `--json` |
| `use <id> [dir]` | Write component source into directory (`dir` defaults to `.`) | `--dry-run`, `--force`/`--yes`, `--json` |
| `help` / `version` | Help (`help`, `help --all`, `help <cmd>`, `<cmd> --help`) or version (`-v`, `version`) | `--json` on `version` |

## Free vs Pro and rate limits

Tiers and permissions are enforced server-side by the MCP server (`mcp-server/`). Browser CLI sessions inherit your UI HUB account tier and approved scopes; `uh_live_` keys inherit their key/account tier. Premium rules are identical for both credential types.

| Capability | Free | Pro / Elite / Admin |
|:---|:---|:---|
| Search, metadata, categories, deps, behavior search | Yes | Yes |
| Free component source (`code`, `show`, `use`) | Yes | Yes |
| Premium component source | `PREMIUM_ACCESS_REQUIRED` | Yes |
| Codex prompt (`prompt --system codex`) | `PREMIUM_ACCESS_REQUIRED` | Yes |
| Other AI prompts and template source | Plan-gated per MCP tool policy | Per plan policy |

Rate limits are per **UTC day** (`window: 'utc_day'`), counted per session/API-key id in Redis (or in-memory fallback when Redis is not configured):

- Default `FREE`: `150` requests/day (`MCP_RATE_LIMIT_FREE`).
- Default `PRO`: `10,000` requests/day (`MCP_RATE_LIMIT_PRO`).
- `ELITE` and `ADMIN`: unlimited (`dailyLimit: null` in `GET /api/cli/auth/usage`).
- Exceeding the limit returns HTTP `429` on REST routes or MCP JSON-RPC `-32029` (or HTTP `429`) and CLI exit code `1` (`RATE_LIMITED`). Auto-login never retries rate-limit errors.

`search` prints an `ACCESS` column (`free`, `premium`, `premium (locked)`) so you can see what your current plan allows before pulling code.

## Credential precedence

1. `--key <key>` or `--api-key <key>` flag
2. `UI_HUB_API_KEY` environment variable
3. OS secure storage (or `credentials.dpapi` / `0600` fallback file)
4. Legacy `apiKey` in `config.json` (still supported; removed by next `login`/`logout`)

Endpoint precedence (unchanged): `--endpoint` > `UI_HUB_ENDPOINT` > project `.ui-hubrc.json` > user `config.json` > `https://www.uihub.codes/api/mcp`. Project `.ui-hubrc.json` files may set only `endpoint` - **never** credentials.

## Configuration

User configuration file (`config.json`):

- Path: `UI_HUB_CONFIG_DIR/config.json` when set; otherwise `~/.config/ui-hub/config.json` (`%USERPROFILE%\.config\ui-hub\config.json` on Windows).
- Permissions: file `0600`, directory `0700` (best effort on Windows).
- After `login`, contains only `{ "endpoint": "https://www.uihub.codes/api/mcp" }`. Legacy `apiKey` fields are still read for backward compatibility (`source: 'userConfig'`) and deleted by `login` and `logout`.

Project configuration file (`.ui-hubrc.json` in `process.cwd()`):

- May contain `{ "endpoint": "..." }` only. API keys are **never** read from project files.

Endpoint precedence: `--endpoint` > `UI_HUB_ENDPOINT` > `.ui-hubrc.json` > `config.json` > `https://www.uihub.codes/api/mcp`.
Auth base precedence: `--auth-url` > `UI_HUB_AUTH_URL` > `<endpoint origin>/api/cli/auth`. Non-localhost URLs must use HTTPS.

## Supported operating systems and credential storage

Supported platforms: Windows 10/11, macOS 12+, and modern Linux (x64/arm64), plus POSIX `0600` file fallback. Requires Node.js `>=18.18`.

| OS | Primary backend | Mechanism and location |
|:---|:---|:---|
| Windows | `windows-dpapi` | Windows DPAPI (`ProtectedData`, CurrentUser scope) via `powershell.exe` receiving the token **only on stdin**. Ciphertext file: `%APPDATA%\ui-hub\credentials.dpapi` (dir override: `UI_HUB_CONFIG_DIR`). |
| macOS | `macos-keychain` | Keychain generic password, service `ui-hub-cli`, account `default`, via `/usr/bin/security -i` (token passed on stdin, never in process args). |
| Linux | `linux-secret-service` | Secret Service via `secret-tool store/lookup/clear` with attributes `service=ui-hub`, `account=default` (token on stdin). |
| Fallback (any OS) | `file-0600` | Used when `UI_HUB_DISABLE_OS_KEYSTORE=1` or OS keystore unavailable (e.g. headless Linux). Writes `credentials.json` (`0600`, dir `0700`) atomically with a stderr warning. Refuses paths inside an enclosing git project. |

Paths when `UI_HUB_CONFIG_DIR` is **not** set:

- User `config.json`: `~/.config/ui-hub/config.json` (`%USERPROFILE%\.config\ui-hub\config.json` on Windows), `0600` / dir `0700`. After login it stores `{ "endpoint" }` only (legacy `apiKey` cleared).
- Fallback credentials on Windows: `%APPDATA%\ui-hub\`. On macOS/Linux: `$XDG_CONFIG_HOME/ui-hub/` or `~/.config/ui-hub/`.

## Security model

- **RFC 8628 + PKCE S256**: PKCE verifier lives only in CLI memory and is sent only to `/token`. Only SHA-256 hashes of `device_code` and `uh_cli_` tokens are stored in MongoDB (`uihub`), with BSON `Date` TTL indexes and explicit expiry checks.
- **Browser never receives the CLI token**: approval uses Firebase auth, HttpOnly session cookie or bearer ID token verification, CSRF token, exact `Origin` allowlist, and `zod` `.strict()` schemas. Only the polling CLI exchanges for the token.
- **Explicit consent**: `/cli/auth` shows account, device name, and scopes. User must click Approve (at least one scope required) or Cancel (which denies). Codes expire (default 10 min), 10 bad PKCE proofs lock out the request, and used codes cannot be replayed (atomic `findOneAndUpdate` transitions).
- **Scopes enforced on MCP**: `components:read`, `code:read`, `prompts:read`, `usage:read` are enforced for `uh_cli_` sessions. Premium source and Pro prompts still require a Pro/Elite plan. Existing `uh_live_` keys are unchanged (`scopes === undefined`).
- **Account suspension and fail-closed**: suspended accounts cannot approve or use sessions; user-lookup DB errors return `503` (never treat a suspended user as active).
- **Auditing**: admin audit log records `cli_auth.approve`, `cli_auth.deny`, `cli_session.revoke`, `cli_session.admin_revoke`, and `cli_auth_events` records lifecycle events (90-day TTL) with CLI version, OS/platform, request ID, and result - never tokens, keys, device codes, or PKCE verifiers.

## How to revoke CLI access

- **In the terminal**: run `ui-hub logout` on that machine (revokes the current `uh_cli_` session server-side and deletes it locally).
- **From your UI HUB account (any browser)**: open `https://www.uihub.codes/dashboard/mcp` and use the **CLI Sessions** card to view active browser CLI sessions (device name, scopes, last used, expiry) and click **Revoke**.
- **Admin dashboard**: admins can review CLI sessions/events and revoke any session under `https://www.uihub.codes/admin/mcp/security` (section "CLI Browser Auth"), and inspect privileged actions in `/admin/mcp/audit` and events in `cli_auth_events`.

## Environment variables

| Variable | Purpose |
|:---|:---|
| `UI_HUB_API_KEY` | Explicit `uh_live_...` key for CI / automation (blocks auto-login) |
| `UI_HUB_ENDPOINT` | Override MCP endpoint URL (default `https://www.uihub.codes/api/mcp`) |
| `UI_HUB_AUTH_URL` | Override auth base URL (default derived `<origin>/api/cli/auth`; must be HTTPS or localhost) |
| `UI_HUB_NO_AUTO_LOGIN` | Set to `1` to disable automatic browser login |
| `UI_HUB_CONFIG_DIR` | Override user config / fallback credential directory |
| `UI_HUB_DISABLE_OS_KEYSTORE` | Set to `1` to force `0600` file credential storage instead of OS keychain |

Backend/frontend environment variables are listed in `docs/cli-browser-auth-runbook.md`.

## Endpoint configuration

Default MCP endpoint: `https://www.uihub.codes/api/mcp`. Auth base URL defaults to `<origin>/api/cli/auth` (`https://www.uihub.codes/api/cli/auth`).

```bash
ui-hub config set-endpoint https://www.uihub.codes/api/mcp
ui-hub --endpoint http://localhost:3001/mcp --auth-url http://localhost:3001/api/cli/auth login
```

## JSON mode and exit codes

With `--json`, stdout contains **only** JSON (human progress/summaries go to stderr). Errors print a single envelope:

```json
{ "error": "AUTH_ERROR", "message": "..." }
```

| Exit code | Meaning |
|:---|:---|
| `0` | Success (for `doctor`: all checks pass or signed-out informational state) |
| `1` | Tool/MCP failure, rate limit (`-32029`/HTTP 429), network/5xx error, `SCOPE_INSUFFICIENT`, `FILE_EXISTS` refusal, or failed `doctor` check |
| `2` | Usage error (`USAGE_ERROR`: unknown command, invalid/missing flag value) |
| `3` | Authentication error (`AUTH_ERROR`: signed out, rejected/revoked/expired credential, denied device authorization, failed `login --key`, rejected `doctor` credential) |
| `130` | Cancelled with `Ctrl+C` / `SIGINT` (clean shutdown with best-effort `/cancel`) |

## Examples

```bash
# Browser login and check who you are
ui-hub login
ui-hub whoami
ui-hub usage

# Search by keyword or visual vibe
ui-hub search "modern pricing card"
ui-hub search --kind templates "SaaS dashboard"
ui-hub search --kind animations "smooth hover" --json
ui-hub behavior "magnetic pull on hover" --limit 5

# Inspect and pull code safely
ui-hub show gravitational-vortex
ui-hub deps gravitational-vortex
ui-hub code spotlight-cards -o src/components/SpotlightCards.tsx --dry-run
ui-hub code spotlight-cards -o src/components/SpotlightCards.tsx --yes
ui-hub use target-cursor ./src/components

# Pro prompts and templates
ui-hub prompt gravitational-vortex --system claude
ui-hub prompt gravitational-vortex --system codex
ui-hub template search "overflow"
ui-hub template source sui-overflow -o ./src/app/page.tsx --dry-run

# Editor MCP setup and diagnostics
ui-hub mcp init
ui-hub doctor
ui-hub doctor --json
```

## Troubleshooting

| Symptom | Cause and fix |
|:---|:---|
| Browser did not open | URL and code are already printed in the terminal. Open `https://www.uihub.codes/cli/auth` manually or run `ui-hub login --paste`. |
| `expired_token` / code expired | Codes last 10 minutes by default. Run `ui-hub login` again for a fresh code. |
| `access_denied` after Cancel | Cancel explicitly denies the request. Run `ui-hub login` to start a new one. |
| `slow_down` / HTTP 429 `rate_limited` | CLI backs off automatically (`+5s` on `slow_down`, honors `Retry-After`). If `/device` itself is 429-limited, wait ~60s before retrying. |
| Linux fallback warning | `secret-tool` (`libsecret-tools`) or a keyring daemon is missing. Install one, or accept the `0600` `credentials.json` fallback outside any git repo. |
| `AUTH_SERVICE_UNAVAILABLE` / `-32003` / `503` | Backend or MongoDB temporarily unavailable. Auto-login deliberately does not trigger on 5xx. Run `ui-hub doctor` and retry later. |
| `SCOPE_INSUFFICIENT` (exit `1`) | Approved session lacks a scope (e.g. `usage:read`). Re-run `ui-hub login` and approve the needed scopes. |
| `PREMIUM_ACCESS_REQUIRED` | Plan is Free. Premium source and Pro AI prompts require a Pro/Elite plan or `uh_live_` Pro key. |
| `session_revoked` / exit `3` | Session was revoked via `logout`, `/dashboard/mcp`, or Admin Security. Run `ui-hub login` again. |
| HTTPS required error | Outside localhost, `--endpoint` and `--auth-url` must use `https://`. |

## Architecture and project layout

The CLI talks to the server through two surfaces: MCP JSON-RPC (`mcp.ts` using `fetch` with `Content-Type: application/json`, `Accept: application/json, text/event-stream`, `Authorization: Bearer <token>`) and the auth REST API (`auth/api.ts`).

```text
cli/
  package.json               # name ui-hub-cli, bins ui-hub + ui-hub-cli, engines >=18.18, zero deps
  README.md
  src/
    cli.ts                   # runCli(argv, deps) entry, needsKey, auto-login predicate, exit codes
    config.ts                # DEFAULT_ENDPOINT, pure resolveConfig, config.json, config/logout cmds
    mcp.ts                   # minimal MCP Streamable HTTP JSON-RPC client (no SDK dependency)
    args.ts, ctx.ts, output.ts, errors.ts, help.ts, version.ts, project.ts
    auth/
      pkce.ts                # RFC 7636 verifier + SHA-256 S256 challenge (node:crypto)
      browser.ts             # HTTPS/localhost URL check, OS browser launch via execFile array args
      api.ts                 # /device, /token, /cancel, /revoke, /me, /usage typed fetch helpers
      deviceFlow.ts          # polling loop, slow_down/429 backoff, 5xx retry, SIGINT 130 + /cancel
      storage.ts             # DPAPI / Keychain / secret-tool / 0600 fallback + doctor probe
      httpErrors.ts          # AuthApiError -> CliError mapping, performLogout
    commands/                # login, config, whoami, usage, doctor, mcp-cmd, code, use, template, ...
  tests/                     # 12 node:test files (78 tests)
```

Backend and frontend integration points:

- `mcp-server/src/routes/cliAuth.ts` and `mcp-server/src/middleware/cliAuthMiddleware.ts`: mounted at `/api/cli/auth` in `mcp-server/src/index.ts` and `backend/src/server.js` (which also backs Vercel `api/index.js`). Mounted before the backend `globalLimiter` and protected by dedicated per-IP / per-user rate limiters.
- `mcp-server/src/services/`: `cliAuthService.ts`, `cliSessionService.ts`, `cliAuthEvents.ts`, `cliScopes.ts`, `strictFirebaseAuth.ts`, `bearerIdentity.ts`.
- `mcp-server/src/middleware/auth.ts` and `src/routes/mcp.ts`: accept `uh_cli_` bearer tokens alongside `uh_live_` keys and enforce CLI session scopes.
- `frontend/src/pages/Auth/CliAuthPage.tsx` at `/cli/auth` + `frontend/src/services/cliAuth.ts`.
- `CliSessionsCard.tsx` on `/dashboard/mcp` (user revocation) and `CliAuthSecurityPanels.tsx` on `/admin/mcp/security` (admin monitoring/revocation).

## Development and tests

```bash
cd cli
npm install
npm run build        # tsc -p tsconfig.json -> dist/
npm test             # node --import tsx --test on explicit list of 12 test files
```

Test suites in `cli/tests/` (78 tests total):

- Regression (5 files): `config.test.ts`, `mcp.test.ts`, `args.test.ts`, `output.test.ts`, `prompt.test.ts`.
- Auth and storage: `auth.test.ts` (RFC 7636 vector, `keyLabel`, browser command safety), `storage.test.ts` (DPAPI, Keychain, Secret Service, `0600` fallback outside git projects), `deviceFlow.test.ts` (PKCE, `slow_down`, 429, 5xx retry, terminal errors, SIGINT/AbortSignal `130`, verifier never logged).
- Commands and writes: `cliAutoLogin.test.ts` (auto-login matrix), `commands.test.ts` (`whoami`, `usage`, `doctor`, `logout`, `mcp init` non-leak, `login --key`), `files.test.ts` (project detection, overwrite refusal, `--dry-run`, `--force`/`--yes`, pure `--json`).
- Subprocess E2E: `subprocess.test.ts` (real child processes against a localhost HTTP mock server covering exit codes, pure JSON errors, ASCII help, and `login --key` -> `whoami` -> `usage` -> safe writes -> `logout`).
- Backend suite: `mcp-server/tests/cliAuth.test.ts` (25 tests with an in-memory MongoDB mock and mocked Firebase - never real secrets or production network). Run `cd mcp-server && npm test`.

Further reading:

- [MCP server documentation](./mcp.md)
- [CLI browser auth runbook](./cli-browser-auth-runbook.md)
- [CLI browser auth plan and blueprint](./cli-browser-auth-plan.md)
