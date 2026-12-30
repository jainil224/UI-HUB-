# UI HUB CLI

One command. Any component.

The UI HUB CLI searches components, templates and animations, pulls copy-paste-ready source into your project, signs you in through your browser on your normal UI HUB account, and connects AI editors to the hosted MCP server. No runtime package to ship.

`npm package ui-hub-cli` - `Node 18+` - `Next.js, Vite and any React + Tailwind app`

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

Connect your editor

```bash
npx --yes ui-hub-cli@latest mcp init
```

> **Availability note**: `ui-hub-cli` is npm-ready (`ui-hub-cli@0.1.1`, zero runtime dependencies) but **not yet published to npm** (`npm view ui-hub-cli` returns 404). The npm commands above are the target user-facing install contract; they work as soon as the package is published. Before publish, run from a local checkout with `cd cli && npm install && npm run build && npm install -g .` (see [Install](#install)). No Git clone or GitHub release URL is required.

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

## AI editors

Hand it to your agent.

Config - run once

```bash
npx --yes ui-hub-cli@latest mcp init
```

Prints ready-to-paste MCP config blocks for Cursor / Windsurf / Antigravity (`.cursor/mcp.json`), Claude Desktop, Claude Code and OpenAI Codex, pointing at the hosted endpoint `https://www.uihub.codes/api/mcp`. Run it once per machine, add the block to your editor settings, then restart the editor. Aliases: `ui-hub mcp setup`, `ui-hub mcp config`, `ui-hub init`.

Runtime - hosted

The MCP server is **hosted** at `https://www.uihub.codes/api/mcp`. There is no local stdio process to start or keep running: once configured, your editor connects over HTTP and starts calling tools automatically. `mcp init` never embeds browser session tokens (`uh_cli_...`) into editor configs; it emits `YOUR_UI_HUB_API_KEY`, which you can replace with a `uh_live_...` key from `/dashboard/mcp`.

## Reference

Every command at a glance.

| Command | What it does |
|:---|:---|
| `login` | Browser sign-in (`--paste` for manual URL, or `--key <uh_live_...>`) |
| `whoami` | Account, plan, scopes and auth type (`cli_session` vs `api_key`) |
| `usage` | Real UTC-day usage counts, limits and remaining quota |
| `logout` | Revokes the `uh_cli_` session on the server and clears local storage |
| `doctor` | Checks runtime, credential store, auth API, backend health and authentication |
| `search [query]` | Search components, templates and animations (`--kind`, `--category`, `--json`) |
| `show <id>` | Inspect component metadata and props |
| `code <id>` | Print or safely save component source (`-o`, `--dry-run`, `--force`/`--yes`) |
| `deps <id>` | List component dependencies |
| `categories` | List all category slugs |
| `prompt <id>` | Fetch AI vibe prompt (`--system claude|antigravity|lovable|codex`) |
| `behavior "<effect>"` | Search animation / motion behaviors |
| `template`, `template search`, `template source` | Browse templates and save full template source |
| `animation`, `animation search` | Browse animations |
| `use <id> [dir]` | Install one component plus its dependencies into your project |
| `mcp init` (alias `init`) | Print editor MCP config blocks for `https://www.uihub.codes/api/mcp` |
| `config`, `help`, `version` | Manage endpoint, print help, print version |

## Authentication

Browser session (default, recommended for humans)

`ui-hub login` implements OAuth 2.0 Device Authorization Grant (RFC 8628) with PKCE S256:

1. The CLI generates a random PKCE `code_verifier` in memory and sends only its SHA-256 `code_challenge` to `POST /api/cli/auth/device`.
2. The terminal prints the verification URL (`https://www.uihub.codes/cli/auth`), a short `user_code` (for example `ABCD-EFGH`), and opens `https://www.uihub.codes/cli/auth?user_code=...` in your default browser.
3. In the browser, sign in to your normal UI HUB account (or create one with email/password or Google) and review the device name, requested scopes, and account plan.
4. Click **Approve** to grant access, or **Cancel** to deny it. Nothing is auto-approved, and the browser never shows a token.
5. The CLI polls `POST /api/cli/auth/token` (respecting `interval`, `slow_down` and `Retry-After`), exchanges `device_code` + `code_verifier` for a scoped `uh_cli_...` session, and stores it in OS secure storage.
6. `config.json` saves only `{ "endpoint" }` - never the session token.

Manual / paste fallback (SSH, headless, no browser auto-open)

```bash
ui-hub login --paste
# Aliases: --manual, --no-browser
```

`--paste` never asks you to paste an access token. It skips auto-opening the browser, prints the verification URL and `user_code`, and keeps polling while you open that URL on any device (laptop, phone) to sign in and click Approve. Press `Ctrl+C` to cancel cleanly: the CLI sends a best-effort `POST /api/cli/auth/cancel` and exits `130`.
API key login (CI, servers, editor MCP configs)

Create a `uh_live_...` key at `https://www.uihub.codes/dashboard/mcp`, then:

```bash
ui-hub login --key uh_live_your_key_here
ui-hub login --api-key uh_live_your_key_here   # identical alias
export UI_HUB_API_KEY="uh_live_your_ci_key"   # CI / non-interactive
export UI_HUB_NO_AUTO_LOGIN=1                 # disable auto-login entirely
```

`login --key` validates via a real MCP `tools/list` call before saving, exits `3` (`AUTH_ERROR`) on failure without touching any prior credential, and never prints the full key (only a masked label).

Automatic authentication for protected commands

Protected commands (`search`, `show`, `code`, `deps`, `categories`, `prompt`, `behavior`, `template`, `animation`, `use`, `whoami`, `usage`) auto-start browser login **at most once**:

- Signed out in an interactive TTY: runs `login`, saves the session, then resumes the command once.
- Expired/revoked `uh_cli_` session: retries login and the command only for pure reads (`search`, `show`, `deps`, `categories`, `behavior`, `prompt`, and `code`/`template`/`animation` without `-o`/`--output`).
- Never auto-logs in: explicit `--key`/`--api-key`/`UI_HUB_API_KEY`, legacy `config.json` keys, CI, non-TTY, `UI_HUB_NO_AUTO_LOGIN=1`, network errors, HTTP 5xx, MCP `-32003`, rate limits (`-32029`/429), `SCOPE_INSUFFICIENT`, tool `isError`, or writes (`use`, `code -o`, `template source -o`).

Public commands (`login`, `logout`, `config`, `mcp`/`init`, `doctor`, `help`, `version`) need no sign-in.

## Authentication troubleshooting

| Symptom | Meaning and fix |
|:---|:---|
| `AUTH_ERROR`, exit `3` | No saved credentials, expired/denied login (`access_denied`, `expired_token`), or revoked session. Run `ui-hub login` again. |
| `AUTH_SERVICE_UNAVAILABLE`, exit `1` | `/api/cli/auth` unreachable or `503`. Run `ui-hub doctor` to check `auth-api`, `backend-health`, `mcp-endpoint`; auto-login does not loop on service errors. |
| `SCOPE_INSUFFICIENT`, exit `3` | Session lacks the required scope. Re-approve at `ui-hub login`, or use a `uh_live_...` key with the needed tier from `/dashboard/mcp`. |
| `130` after `Ctrl+C` | Best-effort `/cancel` was sent; that code can no longer be approved. Run `ui-hub login` again. |
| Browser did not open | Run `ui-hub login --paste` and open the printed URL on any device. |
| `FILE_EXISTS` / `FILE_SKIPPED`, exit `1` | Target file already exists. Use `--dry-run`, `--force`/`--yes`, or approve the interactive prompt. |
| Wrong server or self-hosted setup | Set `--endpoint` or `UI_HUB_ENDPOINT` (the auth base defaults to `<endpoint origin>/api/cli/auth`), or override with `--auth-url` / `UI_HUB_AUTH_URL`. HTTPS is required outside localhost. |

## Account and diagnostics

`whoami [--json]` - account email, name, UID, plan (`FREE`/`PRO`/`ELITE`/`ADMIN`), auth type (`cli_session` vs `api_key`), session id, expiry, device name, approved scopes, MCP tool count, endpoint. Never prints raw credentials.

`usage [--json]` - calls `GET /api/cli/auth/usage` for real plan, daily limit, today's usage, remaining quota, reset time and scopes. Requires `usage:read` on `uh_cli_` sessions.

`logout [--json]` (also `config logout`):
- `uh_cli_` session: calls `POST /api/cli/auth/revoke` with `Authorization: Bearer`, then clears OS secure storage and any legacy `config.json` `apiKey`.
- `uh_live_` key: clears local storage only (revoke the key in `/dashboard/mcp`).
- Server unreachable: local credentials are still cleared, JSON reports `serverRevokeFailed: true`, exit `0`.

`doctor [--json]` - read-only diagnostics with fixes:

| Check | What it verifies |
|:---|:---|
| `runtime` | Node.js version (`>=18.18`) |
| `cli-version` | Installed CLI version |
| `configuration` | MCP endpoint and auth base URL validity (HTTPS outside localhost) |
| `credential-store` | OS secure storage via isolated probe account `ui-hub-doctor-probe` |
| `auth-api` | `GET {authBase}/health` |
| `backend-health` | `GET {origin}/api/health` |
| `mcp-endpoint` | `GET {mcpEndpoint}/health` |
| `authentication` | Signed-out is informational; with a credential verifies `GET /api/cli/auth/me` |
| `project` | Project root / `package.json` detection |

`doctor` exit codes: `0` all pass (or signed-out), `3` existing credential rejected, `1` other failed checks.
Help variants: `ui-hub help`, `ui-hub --help`, `ui-hub help --all`, `ui-hub help login`, `ui-hub login --help`.

## Safe file writes

`use`, `code -o` and `template source -o` never silently overwrite your files:

1. Detect project root (nearest `.git` or `package.json`), framework, package manager (`npm`/`pnpm`/`yarn`/`bun`), styling and installed dependencies.
2. Print a `Planned file change:` summary to **stderr** (so `--json` stdout stays pure JSON), including target path, overwrite/create status and missing packages with the exact install command.
3. If the target exists, require `--force`, `--yes` or interactive TTY confirmation. Non-TTY without those flags fails `FILE_EXISTS` (exit `1`); declining fails `FILE_SKIPPED`.
4. `--dry-run` previews the plan without touching disk.
5. Writes use atomic temp-file + rename so interrupted runs never leave half-written files.

## Credential storage

| OS | Store |
|:---|:---|
| Windows | DPAPI (`CurrentUser`) via PowerShell stdin - token never in process args |
| macOS | Keychain (`/usr/bin/security -i` via stdin), service `ui-hub-cli` |
| Linux | `secret-tool` / Secret Service via stdin |
| Fallback | `0600` file in `0700` dir, **only outside git projects**, with a stderr warning |

`config.json` stores only `{ "endpoint": ... }`. The PKCE verifier lives in CLI memory until `/token`; the browser never receives a CLI token. Browser sessions expire after 30 days by default and can be revoked from `https://www.uihub.codes/dashboard/mcp` -> **CLI Sessions** or by admins at `/admin/mcp/security`.

## JSON and exit codes

Add `--json` to any command for pure JSON stdout (`{"error":"...","message":"..."}` on failure); status/progress lines go to stderr.

| Code | Meaning |
|:---|:---|
| `0` | Success |
| `1` | Usage / config / network / file / auth-service error |
| `2` | CLI argument parse error |
| `3` | Authentication or authorization error (`AUTH_ERROR`, `SCOPE_INSUFFICIENT`) |
| `130` | Interrupted with `Ctrl+C` during browser login |

## Configuration precedence

Explicit `--endpoint` / `--key` > environment (`UI_HUB_ENDPOINT`, `UI_HUB_API_KEY`, `UI_HUB_AUTH_URL`, `UI_HUB_NO_AUTO_LOGIN`) > `config.json` > defaults (`https://www.uihub.codes/api/mcp`, `https://www.uihub.codes/api/cli/auth`). Legacy `config.json` `apiKey` values (`uihub_...`, `uh_live_...`) remain supported and are never auto-upgraded.
