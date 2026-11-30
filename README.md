# UI HUB

Premium UI component platform, AI coding toolkit, and production-ready React library built and maintained by Jainil Patel.

[Live site](https://www.uihub.codes) | [GitHub](https://github.com/jainil224/UI-HUB-) | [MCP Server](https://github.com/jainil224/UI-HUB-MCP-) | [CLI Docs](docs/cli.md) | [MCP Docs](docs/mcp.md)

---

## Overview

UI HUB is a full-stack platform for discovering, previewing, and shipping high-quality interface building blocks. It combines a browsable component library with source retrieval, AI prompt generation, a Model Context Protocol server, and a terminal client.

Current generated catalog size:

- **181** components
- **27** full-page templates
- **7** build sections
- **232** indexable routes

The frontend is the canonical source of truth for catalog data. MCP payloads are generated from it and published through the standalone MCP repository.

---

## Features

- **Component library** - animated backgrounds, buttons, cursors, effects, forms, loaders, navbars, text animations, and more
- **Live previews** - interactive detail pages with source, props, metadata, and download flows
- **Prompt generation** - source-aware prompts for ADVANCE, ANTIGRAVITY, CLAUDE CODE, CURSOR, and LOVABLE
- **Templates and build sections** - complete page examples with standalone source
- **Premium access control** - free and paid visibility rules enforced by the API and MCP server
- **MCP server** - lets AI assistants search and retrieve UI HUB components with an API key
- **CLI** - search, inspect, and save components directly from the terminal
- **SEO pipeline** - authored metadata, prerendered routes, sitemap, robots.txt, and automated parity checks
- **Admin tooling** - analytics, logs, API keys, diagnostics, alerts, security, and audit views

---

## Repository Layout

```text
UI-HUB-/
  frontend/       React 19 + TypeScript + Vite 6 + Tailwind CSS 4 application
  api/            Vercel serverless REST entry point
  backend/        Express REST API, auth, subscriptions, payments, and emails
  mcp-server/     MCP working copy used for frontend-to-MCP data sync
  cli/            ui-hub-cli terminal client
  docs/           MCP, CLI, and deploy/runbook documentation
  scripts/        Root-level utility scripts
```

> The MCP source is edited in `mcp-server/` so sync scripts can read the frontend data. Its published home is `jainil224/UI-HUB-MCP-`.

---

## Requirements

- Node.js 20 LTS or newer recommended
- npm
- MongoDB, Firebase, Razorpay, Redis, and email credentials for full backend and production functionality

---

## Quick Start

```powershell
git clone https://github.com/jainil224/UI-HUB-.git
cd UI-HUB-
npm run install-all
npm run dev
```

The frontend dev server runs on `http://localhost:3000`.

Run frontend, backend, and MCP together:

```powershell
npm run dev:all
```

---

## Root Scripts

| Script | Purpose |
|---|---|
| `npm run install-all` | Install root, frontend, backend, and MCP dependencies |
| `npm run dev` | Start frontend and backend |
| `npm run dev:all` | Start frontend, backend, and MCP |
| `npm run build` | Build the frontend production bundle |
| `npm run build:cli` | Build the CLI |
| `npm run test:cli` | Run CLI tests |
| `npm run ui-hub` | Run the compiled CLI from the repository |
| `npm run cli:dev` | Run the CLI from source |
| `npm run dev:mcp` | Run the MCP development server |
| `npm run generate` | Build the MCP server and regenerate its data |
| `npm run sync:components` | Sync component data through the backend script |

---

## Frontend

Located in `frontend/`.

```powershell
cd frontend
npm run dev
npm run lint
npm test
npm run build
npm run check:seo
npm run check:coverage
```

Important frontend paths:

| Path | Purpose |
|---|---|
| `src/data/componentData.tsx` | Component registry and lazy imports |
| `src/data/componentMetadata.ts` | Component props and prompt metadata |
| `src/data/embeddedSourceCode.ts` | Canonical embedded source shown in code tabs and prompts |
| `src/data/templatesData.ts` | Template registry |
| `src/components/ui/` | UI components and backgrounds |
| `src/components/templates/` | Template registrations and standalone sources |
| `src/pages/` | Route pages and admin sections |
| `src/seo/` | SEO metadata and route generation helpers |

Main routes:

- `/` - home
- `/library` - component library
- `/components/:category` - category listing
- `/components/:category/:slug` - component detail
- `/templates` and `/templates/:id` - templates
- `/dashboard/mcp` - MCP dashboard
- `/admin/mcp/*` - admin tooling
- `/pricing`, `/privacy`, `/terms`, `/payment-policy`, `/cookies` - legal and billing pages

---

## Backend and API

- `backend/` contains the Express REST service used for auth, subscriptions, view counts, source access, and email flows.
- `api/index.js` is the Vercel serverless entry point.
- Copy `backend/.env.example` to `backend/.env` for local development.
- Never commit `.env`, service account files, API keys, or tokens.

Backend scripts:

```powershell
cd backend
npm run dev
npm start
npm test
npm run sync:components
npm run sync:premium
```

---

## MCP Server

The MCP server exposes the UI HUB catalog to AI assistants such as Cursor, Claude Code, VS Code, and other MCP-compatible clients.

Production endpoint:

```text
https://ui-hub-mcp.onrender.com/mcp
```

Local endpoint:

```text
http://localhost:3001/mcp
```

Common commands:

```powershell
cd mcp-server
npm run dev
npm test
npm run build
npm run sync:data
```

After frontend component or template data changes, regenerate MCP data:

```powershell
node mcp-server/scripts/sync-frontend-data.mjs
cd mcp-server
npm run build
```

The build runs source coverage checks and copies generated data into `dist/data/`.

See [docs/mcp.md](docs/mcp.md) for client setup and tool details.

---

## CLI

The CLI is published as `ui-hub-cli` and requires Node.js 18.18 or newer.

```powershell
npx ui-hub-cli --help
npm install -g ui-hub-cli
ui-hub --help
```

From this repository:

```powershell
npm run build:cli
npm run ui-hub -- --help
npm run ui-hub -- search "particle sun hero"
npm run ui-hub -- source flowing-blue-background
```

See [docs/cli.md](docs/cli.md) for authentication, commands, JSON mode, and exit codes.

---

## Data Sync Contract

The frontend owns the canonical catalog. Generated MCP data must stay in sync.

When adding or editing components, templates, metadata, or embedded source:

1. Update the relevant files under `frontend/src/data/`.
2. Add or edit the component source under `frontend/src/components/`.
3. Run `node mcp-server/scripts/sync-frontend-data.mjs`.
4. Run `npm run build` inside `mcp-server/`.
5. Run frontend validation: `lint`, `test`, `build`, and `check:seo`.
6. Commit generated MCP artifacts with the frontend change.
7. Mirror MCP changes to `jainil224/UI-HUB-MCP-` when publishing MCP updates.

---

## Validation

Frontend:

```powershell
cd frontend
npm run lint
npm test
npm run build
npm run check:seo
```

MCP:

```powershell
cd mcp-server
npm test
npm run build
```

Backend:

```powershell
cd backend
npm test
```

CLI:

```powershell
cd cli
npm test
```

Deployment details and post-deploy QA are in [docs/runbook.md](docs/runbook.md).

---

## Deployment

| Service | Platform | Source |
|---|---|---|
| Frontend | Vercel | `jainil224/UI-HUB-` `main` |
| REST API | Vercel / Render | `api/` and `backend/` |
| MCP server | Render | `jainil224/UI-HUB-MCP-` `main` |

Pushes to `main` trigger deployment. Production secrets are configured in the Vercel and Render dashboards and must never be stored in this repository.

---

## Documentation

- [MCP setup and tools](docs/mcp.md)
- [CLI reference](docs/cli.md)
- [Deploy and QA runbook](docs/runbook.md)
- [MCP overview](MCP.md)
- [SEO indexing matrix](SEO_INDEXING_MATRIX.csv)

---

## Author

Built and maintained by **Jainil Patel**.
