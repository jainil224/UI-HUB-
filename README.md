<p align="center">
  <img src="frontend/public/logo.svg" alt="UI HUB" width="180" />
</p>

# UI HUB

Premium React component platform, AI coding toolkit, MCP server, and CLI built and maintained by Jainil Patel.

[Live site](https://www.uihub.codes/) · [GitHub repository](https://github.com/jainil224/UI-HUB-) · [MCP repository](https://github.com/jainil224/UI-HUB-MCP-) · [CLI docs](docs/cli.md) · [MCP docs](docs/mcp.md) · [Runbook](docs/runbook.md)

> The frontend is the canonical source of truth for catalog data. Generated MCP payloads are derived from it.

## Table of Contents

1. [Overview](#1-overview)
2. [Demo: Build with UI HUB](#2-demo-build-with-ui-hub)
3. [Demo: Component Section](#3-demo-component-section)
4. [Demo: Template Section](#4-demo-template-section)
5. [Features](#5-features)
6. [Tech Stack](#6-tech-stack)
7. [Repository Layout](#7-repository-layout)
8. [Requirements and Installation](#8-requirements-and-installation)
9. [Environment Variables](#9-environment-variables)
10. [Routes and SEO](#10-routes-and-seo)
11. [Component Catalog](#11-component-catalog)
12. [Templates and Build Sections](#12-templates-and-build-sections)
13. [AI Prompt Generator](#13-ai-prompt-generator)
14. [Backend, Authentication, Database, and Payments](#14-backend-authentication-database-and-payments)
15. [MCP Server and CLI](#15-mcp-server-and-cli)
16. [Validation and Deployment](#16-validation-and-deployment)
17. [Documentation, License, and Author](#17-documentation-license-and-author)

---

## 1. Overview

UI HUB is a full-stack platform for discovering, previewing, and shipping production-ready interface building blocks. It combines a browsable component library, live previews, source retrieval, AI prompt generation, templates, a Model Context Protocol server, and a terminal CLI.

Verified catalog numbers in the current repository and live site:

- **181** catalog components with unique IDs
- **17** public category routes
- **20** published website templates on `/templates`
- **7** published Build with UI HUB sections
- **233** generated routes, with **232** indexable, from the latest frontend SEO build

> Screenshot placeholder: no curated repository screenshot asset was available for this README. Add docs/screenshots/component-library.png, then replace this callout with a Markdown image pointing to that file.

---

## 2. Demo: Build with UI HUB

<p align="center">
  <img src="priview/build%20withe%20UI%20HUB.gif" alt="Build with UI HUB demo preview" width="100%" />
</p>

> Animated preview renders inline on GitHub.

---

## 3. Demo: Component Section

<p align="center">
  <img src="priview/compoent.gif" alt="Component section demo preview" width="100%" />
</p>

> Animated preview renders inline on GitHub.

---

## 4. Demo: Template Section

<p align="center">
  <img src="priview/template.gif" alt="Template section demo preview" width="100%" />
</p>

> Animated preview renders inline on GitHub.

> GitHub README files do not render raw repository `<video>` elements. These animated GIF previews render inline so visitors can watch the demos directly in the README.

---

## 5. Features

- **Component library** - live previews, props, metadata, source code, categories, search, and favorites
- **AI-ready prompts** - source-aware generation prompts for six named AI systems (Advance, Antigravity, Claude Code, Cursor, Lovable, Codex)
- **Templates** - complete React, Tailwind, and Motion page examples with detail and preview routes
- **Build with UI HUB** - full-page sections built from real UI HUB components
- **Premium access control** - free and paid visibility rules enforced in the API and MCP server
- **MCP server** - catalog search and source retrieval for MCP-compatible AI assistants
- **CLI** - terminal search, metadata inspection, source retrieval, prompt retrieval, and component saving
- **SEO pipeline** - prerendered routes, generated robots.txt and sitemap.xml, and automated checks
- **Admin tooling** - analytics, API keys, logs, users, security, health, alerts, diagnostics, and audit views
- **Accounts** - email/password and Google sign-in through Firebase Authentication

---

## 6. Tech Stack

| Layer | Verified technologies |
|---|---|
| Frontend | React 19, TypeScript 5.8, Vite 6, React Router 7, Tailwind CSS 4 |
| Motion and 3D | Motion 12, Framer Motion 12, GSAP 3, Three.js, React Three Fiber, Drei, Spline, tsparticles |
| Frontend services | Firebase 12, Zustand, Recharts, Radix UI, Shiki, Lenis |
| Backend | Node.js, Express 4, MongoDB, Firebase Admin, Zod |
| Payments and email | Razorpay, Resend, Nodemailer, Brevo SMTP configuration |
| Caching and limits | Redis, Upstash Redis, express-rate-limit |
| MCP and CLI | TypeScript, Express, JSON-RPC 2.0, Vitest |
| Deployment | Vercel for the frontend, Render for backend and MCP services |

---

## 7. Repository Layout

```text
UI-HUB-/
  frontend/       React 19 + TypeScript + Vite application
  api/            Vercel serverless REST entry point
  backend/        Express REST API, auth, subscriptions, source access, and email flows
  mcp-server/     Local MCP working copy used for frontend-to-MCP data sync
  cli/            ui-hub-cli terminal client
  docs/           CLI, MCP, and deploy/runbook documentation
  scripts/        Root utility scripts
  priview/        Animated GIF demo previews rendered in this README
```

> The published MCP server home is [jainil224/UI-HUB-MCP-](https://github.com/jainil224/UI-HUB-MCP-). The mcp-server/ directory in this repository is the sync working copy.

Important frontend paths:

| Path | Purpose |
|---|---|
| [componentData.tsx](frontend/src/data/componentData.tsx) | Component registry and lazy imports |
| [componentMetadata.ts](frontend/src/data/componentMetadata.ts) | Props and vibe metadata |
| [embeddedSourceCode.ts](frontend/src/data/embeddedSourceCode.ts) | Source strings used by previews and prompts |
| [templatesData.ts](frontend/src/data/templatesData.ts) | Template registry |
| [promptBuilders.ts](frontend/src/utils/promptBuilders.ts) | Prompt format builders |
| [taxonomy.ts](frontend/src/seo/taxonomy.ts) | Public category taxonomy |
| [pages](frontend/src/pages/) | Route pages and admin sections |

---

## 8. Requirements and Installation

Use a current Node.js LTS release. The CLI documentation specifies Node.js 18.18+ because it relies on native fetch.

```powershell
git clone https://github.com/jainil224/UI-HUB-.git
cd UI-HUB-
npm run install-all
npm run dev
```

Default local services:

- Frontend: `http://localhost:3000`
- Backend REST API: `http://localhost:5000`
- MCP server: `http://localhost:3001`

Run all three together:

```powershell
npm run dev:all
```

Root scripts:

| Script | Purpose |
|---|---|
| `npm run install-all` | Install root, frontend, backend, and MCP dependencies |
| `npm run dev` | Start frontend and backend |
| `npm run dev:all` | Start frontend, backend, and MCP |
| `npm run build` | Build the frontend production bundle |
| `npm run build:cli` | Build the CLI |
| `npm run test:cli` | Run CLI tests |
| `npm run ui-hub` | Run the compiled CLI from this repository |
| `npm run cli:dev` | Run the CLI from source |
| `npm run dev:mcp` | Run the MCP development server |
| `npm run generate` | Build the MCP server and regenerate its data |
| `npm run check` | Run the repository-wide check pipeline |

---

## 9. Environment Variables

Copy each `.env.example` to `.env` in its own package directory and fill values locally. Never commit `.env` files, API keys, tokens, or service account files.

Frontend variable names from [frontend/.env.example](frontend/.env.example):

```text
VITE_API_URL
VITE_RAZORPAY_KEY_ID
VITE_MCP_API_URL
VITE_ADSENSE_CLIENT_ID
```
Backend variable names from [backend/.env.example](backend/.env.example):

```text
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
VITE_FIREBASE_MEASUREMENT_ID
BREVO_API_KEY
BREVO_SENDER_EMAIL
BREVO_SENDER_NAME
BREVO_SMTP_USER
BREVO_SMTP_PASS
SMTP_HOST
SMTP_PORT
SMTP_USER
SMTP_PASS
SMTP_FROM
RAZORPAY_KEY_ID
RAZORPAY_KEY_SECRET
MONGODB_URI
MONGODB_DB
CLOUDINARY_CLOUD_NAME
CLOUDINARY_API_KEY
CLOUDINARY_API_SECRET
CLOUDINARY_UPLOAD_FOLDER
```
MCP variable names from [mcp-server/.env.example](mcp-server/.env.example):

```text
MCP_PORT
NODE_ENV
MCP_SERVER_URL
MCP_API_KEY_PREFIX
MCP_RATE_LIMIT_FREE
MCP_RATE_LIMIT_PRO
FIREBASE_PROJECT_ID
FIREBASE_CLIENT_EMAIL
FIREBASE_PRIVATE_KEY
MONGODB_URI
MONGODB_DB
REDIS_URL
MCP_ALLOWED_ORIGINS
VITE_FIREBASE_PROJECT_ID
MCP_ADMIN_EMAILS
```

> Production secrets belong in the Vercel and Render dashboards, not in this repository.

---

## 10. Routes and SEO

Public and product routes verified in [frontend/src/App.tsx](frontend/src/App.tsx):

- `/` - home
- `/library` - component library
- `/components/:category` and `/components/:category/:slug` - category and component detail pages
- `/templates` and `/templates/:id` - template gallery and detail pages
- `/build-with-ui-hub` and `/build-with-ui-hub/:slug` - full-page sections
- `/pricing`, `/privacy`, `/terms`, `/payment-policy`, `/cookies` - product and policy pages
- `/login`, `/signup`, `/forgot-password` - authentication
- `/favorites`, `/profile`, `/dashboard/mcp`, `/dashboard/collections` - account areas
- `/admin/mcp/*` - protected administration views
- `/demo/:id` - dedicated demo routes

SEO implementation:

- `npm run build` calls `frontend/scripts/build-seo.mjs`, generating prerendered HTML, `robots.txt`, and `sitemap.xml`
- `npm run check:seo` validates SEO output
- `npm run check:coverage` regenerates the indexing matrix
- Latest build output: **233** routes, **232** indexable, derived from **181** components, **27** template entries, and **7** build sections

---

## 11. Component Catalog

The catalog contains **181** components with unique IDs. The public taxonomy exposes **17** category routes:

- `interactive-background` - Interactive Backgrounds
- `3d` - 3D Effects
- `cursor` - Cursor Effects
- `background` - Website Backgrounds
- `text` - Animated Text
- `text-scroll` - Text Scroll
- `effect` - UI Effects
- `button` - Buttons
- `navbar` - Navigation Bars
- `footer` - Footers
- `scroll` - Scroll Animations
- `image-interaction` - Image Interactions
- `loader` - Loaders
- `form` - Forms
- `custom` - Community Components
- `particles-background` - Particle Backgrounds
- `space` - Space & Planets

Each component detail page is designed around a live preview, documented props, metadata, source display, and prompt access. Premium source retrieval is gated server-side.

---

## 12. Templates and Build Sections

The live site publishes **20** website templates at [https://www.uihub.codes/templates](https://www.uihub.codes/templates). The SEO build currently reports **27** template entries in generated data. Template entries carry framework, styling, animation, badge, preview image, and optional preview video metadata.

The Build with UI HUB index publishes **7** sections from [frontend/src/data/buildWithUIHubSlugs.ts](frontend/src/data/buildWithUIHubSlugs.ts):

- `UIHUB-hero-1`
- `UIHUB-hero-2`
- `UIHUB-hero-3`
- `redline-mars`
- `distill`
- `sea-ring`
- `halo-arch-hero`

Template preview images and WebM previews are stored under `frontend/public/assets/template-previews/`.

---

## 13. AI Prompt Generator

UI HUB generates source-aware prompts from component manifests, embedded source code, props, dependencies, interaction triggers, and animation features.

Verified prompt formats:

- **ADVANCE**
- **ANTIGRAVITY**
- **CLAUDE CODE**
- **CURSOR**
- **LOVABLE**
- **CODEX**

Relevant files:

- [promptUtils.ts](frontend/src/utils/promptUtils.ts) - maps a component to a prompt system
- [promptBuilders.ts](frontend/src/utils/promptBuilders.ts) - builds each prompt format
- [embeddedSourceCode.ts](frontend/src/data/embeddedSourceCode.ts) - canonical source used in prompts
- [componentMetadata.ts](frontend/src/data/componentMetadata.ts) - metadata used in manifests

The CLI can fetch Codex, Claude, Antigravity, or Lovable prompts with a Pro key:

```powershell
npm run ui-hub -- prompt black-hole-3d --system claude
npm run ui-hub -- prompt black-hole-3d --system codex
```

---

## 14. Backend, Authentication, Database, and Payments

The backend lives in `backend/` and uses Express with MongoDB and Firebase Admin.

Verified capabilities:

- Email/password and Google sign-in in the frontend via Firebase Authentication
- Firebase Admin on backend and MCP services
- MongoDB persistence through the mongodb driver
- Razorpay payment integration
- Transactional and SMTP email configuration through Brevo, Resend, and Nodemailer
- Redis and Upstash Redis support for distributed rate limiting
- Cloudinary-backed avatar upload configuration
- Server-side premium access checks for source delivery

Backend commands:

```powershell
cd backend
npm run dev
npm start
npm test
npm run sync:components
npm run sync:premium
```

---

## 15. MCP Server and CLI

The MCP server exposes UI HUB to MCP-compatible assistants such as Cursor, Claude Code, VS Code/Copilot, and other JSON-RPC clients.

Endpoints:

```text
Production: https://www.uihub.codes/api/mcp
Local:      http://localhost:3001/mcp
```

MCP clients authenticate with a `uh_live_` API key in the Authorization Bearer header. Keys are managed from `/dashboard/mcp`.

MCP tools cover component search, full catalog listing, component source retrieval, template search and retrieval, animation search and code, category listing, and dependency lookup. Premium source remains locked for free-tier keys.

## UI HUB CLI

One command. Any component.

```powershell
npx --yes ui-hub-cli@latest login                # or omit login: protected reads auto-start browser login
npx --yes ui-hub-cli@latest whoami
npx --yes ui-hub-cli@latest search "particle sun hero"
npx --yes ui-hub-cli@latest use target-cursor --dry-run
npx --yes ui-hub-cli@latest mcp init              # config once for your editor; MCP runtime is hosted
```

Config - run once (`mcp init` writes editor settings for the hosted `https://www.uihub.codes/api/mcp`). Runtime - hosted (no local stdio server to start). Browser approval happens at `https://www.uihub.codes/cli/auth`; no secret token to copy or paste. Use `ui-hub login --paste` for SSH/headless terminals.

> `ui-hub-cli@0.1.1` is npm-ready but **not yet published to npm** (`npm view ui-hub-cli` returns 404). Until publish, install locally from this checkout: `cd cli && npm install && npm run build && npm install -g .`, or use `npm run build:cli` then `npm run ui-hub -- --help`. No Git clone or GitHub release URL is required. Full guide: [docs/cli.md](./docs/cli.md).

Data sync contract after any frontend catalog or source edit:

```powershell
node mcp-server/scripts/sync-frontend-data.mjs
node mcp-server/scripts/check-source-coverage.mjs
cd mcp-server
npm run build
```

See [docs/mcp.md](docs/mcp.md) and [docs/cli.md](docs/cli.md) for complete tool, configuration, and command references.

---

## 16. Validation and Deployment

Validation commands:

```powershell
# Repository-wide checks
npm run check

# Frontend
cd frontend
npm run lint
npm test
npm run build
npm run check:seo
npm run check:coverage

# MCP
cd ../mcp-server
npm test
npm run build

# Backend
cd ../backend
npm test

# CLI
cd ../cli
npm test
```

Deployment topology from [docs/runbook.md](docs/runbook.md):

| Service | Platform | Source |
|---|---|---|
| Frontend | Vercel | This repository via vercel.json |
| REST API | Render | Unified backend service via render.yaml |
| MCP server | Render | jainil224/UI-HUB-MCP- via render.yaml |

Production secrets are configured in the Vercel and Render dashboards and are never stored in this repository.

---

## 17. Documentation, License, and Author

Documentation:

- [docs/cli.md](docs/cli.md) - CLI reference
- [docs/mcp.md](docs/mcp.md) - MCP setup and tools
- [docs/runbook.md](docs/runbook.md) - deployment and post-deploy QA runbook
- [MCP.md](MCP.md) - detailed MCP architecture and protocol notes
- [SEO_INDEXING_MATRIX.csv](SEO_INDEXING_MATRIX.csv) - public URL indexing matrix

License:

- No root `LICENSE` file is declared in this repository.
- Published site usage terms are available at [https://www.uihub.codes/terms](https://www.uihub.codes/terms).

Built and maintained by **Jainil Patel**.
