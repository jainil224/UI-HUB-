# UI HUB MCP

Model Context Protocol (MCP) server that makes UI HUB's component library available to AI coding assistants such as **Cursor**, **Claude Code**, **OpenAI Codex**, **VS Code / Copilot**, and other MCP-compatible clients.

With the UI HUB MCP server connected, an AI assistant can **search**, **discover**, and **retrieve** UI HUB components — including their source code, dependencies, metadata, templates, and animations — and use them directly inside your projects.

---

## What is UI HUB MCP?

- The MCP server is **owned and controlled by UI HUB** (not a third party).
- It exposes UI HUB's component catalog through standard MCP tools.
- It uses UI HUB's own API-key authentication system (no OpenAI/Anthropic keys required).
- Responses are optimized for AI agents (structured, minimal, no bulky HTML).
- Premium components are protected and require a Pro subscription.

---

## Getting Started

### 1. Create an API Key

1. Open the **[UI HUB MCP Dashboard](/dashboard/mcp)**.
2. Click **+ Create API Key**.
3. Give it a name (e.g. `Cursor`).
4. **Copy the key now** — it is shown only once for security.

API keys use the format: `uh_live_xxxxxxxxxxxxxxxxxxxxxxxxx`

### 2. MCP Endpoint

```
https://ui-hub-mcp.onrender.com/mcp
```

Local development:

```
http://localhost:3001/mcp
```

### 3. Authentication

Send the API key in the `Authorization` header:

```
Authorization: Bearer uh_live_xxxxxxxxxxxxxxxxxxxxxxxxx
```

---

## Client Setup

### Generic / any MCP client

Add this JSON configuration (replacing `YOUR_UI_HUB_API_KEY`):

```json
{
  "mcpServers": {
    "ui-hub": {
      "url": "https://ui-hub-mcp.onrender.com/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_UI_HUB_API_KEY"
      }
    }
  }
}
```

### Cursor

1. Open **Settings → MCP → Add New MCP Server**.
2. Choose **command** type.
3. Paste the endpoint URL and add the `Authorization` header with your key.

### Claude Code

```
claude mcp add ui-hub --transport http https://ui-hub-mcp.onrender.com/mcp --header "Authorization: Bearer YOUR_UI_HUB_API_KEY"
```

### VS Code / Copilot

Place the generic configuration in your project's `.vscode/mcp.json`:

```json
{
  "servers": {
    "ui-hub": {
      "type": "http",
      "url": "https://ui-hub-mcp.onrender.com/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_UI_HUB_API_KEY"
      }
    }
  }
}
```

---

## Available MCP Tools

### `search_components`

Search UI HUB components by natural-language intent or structured filters. Queries are tokenized and
matched against id, name, description, category and tags with synonym expansion (e.g. `sun` → `solar`,
`hero` → `navbar`/`landing`), so a prompt like `"add Particle Sun as my hero section"` resolves to real
components. Matching is fully local and deterministic — no external/embedding service is used.

**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `query` | string (optional) | Free-text intent, e.g. `"particle sun hero"` |
| `category` | string (optional) | `3d`, `background`, `button`, `cursor`, `effect`, `footer`, `form`, `image-interaction`, `interactive-background`, `loader`, `navbar`, `particles-background`, `scroll`, `text`, `text-scroll` |
| `framework` | string (optional) | `react` |
| `styling` | string (optional) | `tailwind`, `css`, `scss` |
| `tags` | string[] (optional) | Tags to filter by |
| `isPremium` | boolean (optional) | `true` = premium only |

**Response:** array of `{ id, name, description, category, framework, styling, tags, previewUrl, isPremium, access, matchedOn, score }`.

Premium results are **visible but locked** to free-tier keys: they appear with `access: "premium-required"`
and **never include source code**. Pro/Elite/Admin keys see them as `access: "premium-available"`. Free
keys are told premium content exists (so intent like "particle sun" still resolves) but cannot fetch its
code — `get_component*` returns `PREMIUM_ACCESS_REQUIRED`.

### `list_all_components`

Enumerate the entire UI HUB catalog with pagination. Premium components are always listed: free keys see
them marked `access: "premium-required"` (locked), Pro/Elite/Admin see `access: "premium-available"`.

**Parameters:** `category` (optional), `limit` (optional, 1–200, default 100), `offset` (optional, 0-based)

**Response:** `{ total, count, offset, components: [{ id, name, category, isPremium, access }] }`

### `get_component`

Retrieve full information about a component, including code and dependencies.

**Parameters:** `componentId` (string, required)

**Response:** `{ id, name, category, framework, styling, tags, code, dependencies, installation, usageExample, previewUrl, isPremium }`.

### `get_component_code`

Return copy-paste-ready source code.

**Parameters:** `componentId` (string, required), `framework`, `styling` (optional)

**Response:** `{ componentId, name, framework, styling, code, dependencies }`.

### `search_templates`

Search UI HUB templates.

**Parameters:** `query`, `category`, `isPremium` (all optional)

**Response:** array of template summaries.

### `get_template`

Return complete template information and code.

**Parameters:** `templateId` (string, required — prefix `template-`)

### `search_animations`

Search UI HUB animation resources.

**Parameters:** `query`, `category`, `isPremium` (all optional)

### `get_animation_code`

Return the implementation/code for an animation.

**Parameters:** `animationId` (string, required — prefix `anim-`)

### `list_categories`

Return all available UI HUB component categories with counts.

**Parameters:** none

### `get_dependencies`

Return dependencies required by a component.

**Parameters:** `componentId` (string, required)

**Response:** `{ componentId, dependencies: ["react", "framer-motion", "lucide-react", ...] }`

### `get_ai_prompts`

Return the authored AI generation prompts for a component. **Pro keys only.**

**Parameters:** `componentId` (string, required), `system` (optional: `claude`, `antigravity`, `lovable`)

**Response:** `{ componentId, name, prompts: { claude, antigravity, lovable } }` (filtered when `system` is set).

### `get_codex_prompt`

Return the generated agentic Codex build contract for a component, built from its verbatim
source. **Requires a Pro key** (`PREMIUM_ACCESS_REQUIRED` on Free).

**Parameters:** `componentId` (string, required)

**Response:** `{ componentId, name, system: "codex", prompt, availableSystems: ["codex"] }`.

The contract follows `Goal -> Context -> Reference implementation -> Deliverables -> Boundaries -> Verification -> Report`
and asks for a real file plus `npm run lint` and `npm run build` output instead of a chat code block.

### `browse_template_options`

Browse **Templates** or **Build with UI HUB** sections and return visual options (thumbnail images + video/page links) so the user can pick one. **Free users see free options only (premium hidden).**

**Parameters:**
- `section` (`templates` | `build-with-uihub` | `all`, default `all`)
- `query` (string, optional) e.g. `"hero section"`, `"footer"`, `"agency landing"`
- `category` (string, optional)
- `freeOnly` (boolean, default `true`; free tier is always forced to free-only)
- `maxResults` (1-6, default `4`)
- `media` (`images` | `links` | `none`, default `images`)

**Response (content blocks):** JSON (first block) with `selectionToken`, `options[]` (`id`, `section`, `kind`, `templateId`, `slug`, `title`, `thumbnailUrl`, `videoUrl`, `pageUrl`, `sourceAvailable`, `componentIds`, `isPro`), plus image blocks (thumbnails) and video resource links. The model must show options to the user and **must not pick for them**.

### `get_template_bundle`

Return the **exact source bundle** for the option the user selected. Requires `selectionToken` from `browse_template_options` (binds the choice to shown options).

**Parameters:** `selectionToken` (string), `id` (string), `section` (`templates` | `build-with-uihub`), `mode` (`exact` | `adapt`, default `exact`)

**Response:** JSON contract (`sourceSha256`, `sourceBytes`, `sourceLines`, `sourceKind`, `files`, `componentIds`, `installSteps`, `promptContract`, `verbatim`) + the **raw source verbatim**. Free users cannot fetch premium bundles (`PREMIUM_ACCESS_REQUIRED`). Unavailable source returns `SOURCE_NOT_AVAILABLE`.

### `verify_template_output`

Verify generated code matches the selected template/build-section source exactly (after line-ending normalization).

**Parameters:** `id`, `section` (`templates` | `build-with-uihub`), `code`

**Response:** `{ match, fidelityPercent, expectedSha256, actualSha256, firstDiff }`.

---

## Example MCP Request

```
tools/call
{
  "name": "search_components",
  "arguments": {
    "query": "cursor background",
    "category": "cursor",
    "isPremium": false
  }
}
```

---

## Free vs Pro Limits

| Capability | Free | Pro |
|------------|------|-----|
| MCP requests/day | 150 | 10,000+ |
| Component search | ✅ | ✅ |
| Component metadata | ✅ | ✅ |
| Premium components (discover) | ✅ (locked) | ✅ |
| Codex prompt (`get_codex_prompt`) | ❌ | ✅ |
| Authored AI prompts (`get_ai_prompts`) | ❌ | ✅ |
| Premium source code | ❌ | ✅ |
| Premium templates | ❌ | ✅ |
| Premium animations | ❌ | ✅ |
| Full source code | Free components only | All components |

Limits are configurable via environment variables (`MCP_RATE_LIMIT_FREE`, `MCP_RATE_LIMIT_PRO`).

### Rate-limit response (HTTP 429)

When a key exhausts its daily quota the server returns a **JSON-RPC error** (not a bare body) plus
standard headers, so MCP clients can display a useful message and back off:

```json
{
  "jsonrpc": "2.0",
  "id": 42,
  "error": {
    "code": -32029,
    "message": "You have exceeded your current MCP usage limit. Wait for the daily reset or upgrade your plan.",
    "data": { "limit": 150, "remaining": 0, "resetAt": 1790000000000, "retryAfterSeconds": 3600 }
  }
}
```

Headers: `Retry-After`, `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` (epoch seconds).
The counter resets at **UTC midnight**.

---

## Security Notes

- API keys are stored as **SHA-256 hashes** — never plaintext.
- Non-essential key metadata (prefix, dates) is shown in the dashboard; the full secret is never exposed after creation.
- API keys can be **revoked** at any time from the dashboard.
- Rate limiting is enforced per API key and per plan.
- Premium content is protected server-side. Free keys may **discover** premium items (search/list show
  them marked `premium-required`) but never receive their source — any `get_*` call returns
  `PREMIUM_ACCESS_REQUIRED`.
- Premium-only catalog ids (the 41 curated premium components) resolve through the same unified catalog,
  so Pro/Elite/Admin keys can fetch them; free keys always get `PREMIUM_ACCESS_REQUIRED`.
- Raw API keys and private database fields are never returned in MCP responses or logs.

---

## Error Handling

The MCP server returns structured JSON errors:

| Error Code | Meaning |
|------------|---------|
| `INVALID_API_KEY` | Missing or invalid API key (401) |
| `PREMIUM_ACCESS_REQUIRED` | Component requires Pro (403) |
| `RATE_LIMIT_EXCEEDED` | Daily usage limit reached (429) |
| `COMPONENT_NOT_FOUND` | Requested component/template/animation not found |
| `VALIDATION_ERROR` | Invalid parameters provided |
| `INTERNAL_ERROR` | Unexpected server error |

---

## Troubleshooting

**"INVALID_API_KEY"**
- Verify the key starts with `uh_live_` and is copied exactly.
- Ensure the key was not revoked.
- Recreate the key from the MCP dashboard.

**"RATE_LIMIT_EXCEEDED"**
- Free accounts are limited to 150 MCP requests/day. The 429 is a JSON-RPC error carrying
  `data.retryAfterSeconds` and a `Retry-After` header; the counter resets at UTC midnight.

**"PREMIUM_ACCESS_REQUIRED"**
- The requested component is premium. Free keys can find it via search (marked `premium-required`) but
  need Pro for source access.

**"COMPONENT_NOT_FOUND"**
- Check the `componentId` spelling. Use `search_components` or `list_categories` to find valid IDs.

**Server not reachable**
- Confirm the MCP server is deployed and the endpoint URL is correct.
- Check that your client sends the `Authorization: Bearer <ui_hub_key>` header.
- The handshake (`initialize`) is authenticated too, so configuring only the
  endpoint URL is rejected immediately with `MISSING_API_KEY` — the key header
  is required from the very first request.

---

## Developer Notes

- The MCP server is a standalone TypeScript + Express service in `/mcp-server`.
- Component catalog metadata lives in `mcp-server/src/data/components.ts`.
- Embedded source code is mirrored from the frontend into `mcp-server/src/data/sourceCode.json`.
- API keys are stored in the Firestore collection `mcp_api_keys`.
- MCP analytics events are stored in the Firestore collection `mcp_analytics`.

### Keeping the data in sync

The MCP server is deployed with `rootDir: mcp-server`, so it has **no access** to
`frontend/src/components` at runtime. All catalog/source data must be committed under
`mcp-server/src/data/`. After any frontend data/component change, regenerate and rebuild:

```bash
cd mcp-server
npm run sync:data   # regenerates src/data/* (components.ts, sourceCode.json, …) from the frontend
npm run build       # tsc + coverage guard + copy data into dist
```

- `sync:data` merges source from frontend `embeddedSourceCode.ts`, backend data maps,
  dedicated `*Source.ts` files, and a PascalCase disk scan of `frontend/src/components/ui`
  (including canonical premium ids that aren't in the public catalog).
- The build runs `scripts/check-source-coverage.mjs`, which **fails the build** if any
  canonical premium id is missing from `sourceCode.json` — this catches premium components
  (e.g. `black-hole`, `rubiks-cube`, `toonhub-hero`) that would otherwise 404 via MCP/CLI.

### Admin observability (additive)

The MCP admin dashboard (`/admin/mcp/*`) includes observability surfaces that are layered
**additively** on top of the legacy analytics — no existing collection, endpoint, or page is
removed or changed. All are gated behind `requireAdmin` (ADMIN/ELITE).

- **Live Activity** (`/admin/mcp/activity`) — per-request telemetry from the new
  `mcp_request_events` collection: correlation id, client, tool, latency, outcome and error
  category. `authorization_denied` and `rate_limited` outcomes are recorded from the auth and
  rate-limit middleware too.
- **AI Search Analytics** (`/admin/mcp/search-analytics`) — new `mcp_search_events`
  collection: what agents search for, zero-result rate, and fetch/code retrieval throughput.
- **Diagnostics** (`/admin/mcp/diagnostics`) — the `mcp_diagnostics` collection groups failures
  by a stable fingerprint (15 categories) with compact evidence and a deterministic, copyable
  AI repair prompt. Prompts are built locally — no external AI API key is required.
- **Fix Center** (`/admin/mcp/fix-center`) — a single real-data-only worklist merging unresolved
  diagnostics with live signals (auth failures, rate limits, premium denials, zero-result
  searches, disabled config/tools). Every item carries a deterministic fix prompt; when everything
  is healthy the list is empty and nothing is fabricated.
- **Logs** (`/admin/mcp/logs`) — paginated `mcp_analytics` request logs with a per-row
  **delete** action, an in-page **Delete logs from database** action and CSV export
  (`/export?type=logs`). Deleting is destructive and only removes `mcp_analytics` rows for the
  selected range/filters; audit history and keys are untouched.
- **Alerts engine** (`/admin/mcp/alerts`) — the `mcp_alert_rules` / `mcp_alert_events`
  collections plus a guarded in-process scheduler (Render MCP service only). Each event
  supports acknowledge / resolve / reopen / mute. The legacy analytics alerts remain on the
  same page under the "Configured Alerts" tab.

Redaction runs **before persistence**: API keys, bearer tokens, connection strings and sensitive
URL query params are stripped. Raw IPs are stored only as a non-reversible hash. The scheduler
is disabled automatically when `MCP_ALERTS_SCHEDULER_ENABLED=false` (use this on serverless).

New collections and their TTLs are created by `ensureTelemetryIndexes()` on boot and by
`backend/src/scripts/setupProductionDatabase.js` (section 5b): `mcp_request_events` (30d),
`mcp_search_events` (30d), `mcp_diagnostics` (90d), `mcp_alert_rules` (permanent),
`mcp_alert_events` (180d).

