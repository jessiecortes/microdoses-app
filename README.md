# Microdoses of Well-being

Microdoses of Well-being is a mobile-first proof-of-concept for a short, low-pressure wellbeing companion. It helps people practice three simple pillars:

- **Calm** — return attention to the body and breath
- **Perspective** — meet thoughts with curiosity and more distance
- **Flow** — bring full attention to an ordinary moment

The app was built as a review demo for psychologist Raul Rojas and his clients. It offers brief guided practices for both difficult moments and everyday positive moments, without streaks, scores, or targets.

> **POC status:** This is a product and content review demo, not a diagnosis or treatment service. The practices have not been clinically reviewed, and the app is not monitored or connected to emergency support.

**Standalone development:** Clone this repository and run the app locally with Node.js and pnpm. Replit, API credentials and a database are not required for the main demo.

## Local prerequisites

- Node.js 24 (see `.nvmrc` / `.node-version`)
- pnpm 10.32.1: install it with `npm install -g pnpm@10.32.1`
- Git

The project is a normal pnpm workspace configured for Windows, macOS and Linux. No hosted IDE account is required. GitHub repository access is required to clone a private repository.

## Quick start

```sh
git clone https://github.com/jessiecortes/microdoses-app.git
cd microdoses-app
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:5173. No API, database, or credentials are required for the browser-based demo.
Edit `artifacts/microdoses/src/`; Vite automatically reloads changes.
Optional configuration: copy `.env.example` to `.env` using your editor or file manager.

## What the app includes

- A daily landing page that selects from today's practice or suggests a practice based on an optional mood choice
- A catalog of short practices and a seven-day wellbeing plan
- Step-by-step practice sessions, including an optional breathing guide
- Optional before-and-after check-ins on a five-point scale
- Optional journal notes with add, edit, and delete controls
- Local progress summaries and practice history
- English and Spanish language support
- Optional sharing of selected journal entries through the user's email application
- A responsive experience for mobile and desktop

Practice sessions usually take about one to two minutes. The app intentionally avoids compulsory reflection and punitive progress mechanics.

## Design considerations

Keep the interaction focused and serene: soft, neutral colors, short practices, positive as well as difficult mood choices, and optional reflection. The selected-entry email workflow must never send automatically, save the recipient address, or silently truncate long notes.

## Data and privacy

The demo stores practice sessions, check-ins, journal notes, and language preference in the browser's `localStorage`.

This means:

- Data remains on the current browser and device
- Clearing site data or using a different browser/device removes or separates the data
- Anyone with access to the shared browser may be able to read saved entries
- Journal notes are not a secure clinical record and are not backed up
- Selected journal entries can open a draft in the user's email application, but the app does not send or store email automatically

The app does not promise confidentiality or secure clinical data handling. It should not be used to collect identifying or sensitive information in shared-device settings.

## Technology

The repository is a pnpm monorepo:

- **React 19** and **TypeScript** for the client application
- **Vite** for development and builds
- **Wouter** for client-side routing
- **Tailwind CSS** and **Radix UI** for the interface
- **Express 5** for the API workspace
- **PostgreSQL**, **Drizzle ORM**, **Zod**, and **OpenAPI/Orval** for database and API foundations

The review demo's wellbeing progress currently uses browser-local storage. The API and database workspaces provide infrastructure for a future authenticated and persisted version.

## Repository structure

```text
artifacts/
  microdoses/       Mobile-first React application
  api-server/       Express API workspace
  mockup-sandbox/   Visual mockup playground
lib/
  api-client-react/ Generated React API client
  api-spec/         OpenAPI specification and codegen config
  api-zod/          Generated Zod schemas
  db/               Drizzle database schema and configuration
scripts/            Workspace and maintenance scripts
```

## Application routes

| Route | Purpose |
| --- | --- |
| `/` | Today: daily practice and optional mood selection |
| `/practices` | Practice catalog |
| `/practice/:id` | Guided practice session |
| `/week` | Seven-day plan |
| `/progress` | Practice history, check-ins and journals |
| `/about` | App and framework information |

## Where to make changes

- `artifacts/microdoses/src/pages/` — screens and user workflows
- `artifacts/microdoses/src/components/` — shared React components and layout
- `artifacts/microdoses/src/lib/` — client-side utilities and language support
- `artifacts/microdoses/vite.config.ts` — local server and production build configuration
- `lib/api-spec/openapi.yaml` — optional backend API contract

## Development commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the browser demo |
| `pnpm typecheck` | Check TypeScript across the workspace |
| `pnpm build` | Type-check and build all workspaces |
| `pnpm build:web` | Build only the web app |
| `pnpm preview` | Preview the web build at http://localhost:5173 |
| `pnpm dev:mockups` | Open the optional design sandbox on port 5174 |
| `pnpm codegen` | Regenerate clients and schemas from OpenAPI |

## Build and preview

```sh
pnpm build
pnpm preview
```

Open http://localhost:5173. For a frontend-only deployment, use `pnpm build:web`.

The deployable web bundle is `artifacts/microdoses/dist/public/`. Configure the static host to serve `index.html` for client-side routes. Browser storage remains device-local.

## Optional API and database development

Run `pnpm dev:api` in a separate terminal to start the API at http://localhost:5000.
The current API exposes `/api/healthz`; the wellbeing demo does not use it.
For future database work, copy `.env.example` to `.env`, start local PostgreSQL with `docker compose up -d --wait` (Docker Desktop or Docker Compose required), and run `pnpm db:push` when introducing a schema.
Alternatively supply a development PostgreSQL URL. Do not use a production database for schema experiments.

## Configuration and troubleshooting

The root [`.env.example`](.env.example) documents the optional `WEB_PORT`, `BASE_PATH`, `MOCKUP_PORT`, `API_PORT`, `API_HOST` and `DATABASE_URL` settings. Copy it to `.env` only if you need overrides. Never commit real credentials.

- If port 5173 is occupied, set `WEB_PORT` in `.env` or stop the other server.
- If installation fails, confirm Node.js 24 and pnpm 10.32.1, then run `pnpm install --frozen-lockfile`.
- Browser-local data is scoped to the browser and origin; changing ports may show a different journal/history.

## Verification and contributions

The standalone app has passed a local Linux frozen-lockfile install, TypeScript checks, production build, and HTTP smoke checks of development routes and built assets. The [CI workflow](.github/workflows/ci.yml) runs install/build checks on Linux, Windows and macOS, plus a Linux web-preview smoke check. See [Actions](https://github.com/jessiecortes/microdoses-app/actions) for the current results.

For contributions, create a branch, make changes under the relevant workspace, run `pnpm build`, and open a pull request describing the change and how it was tested. Keep practice content, privacy limitations, and the review-demo status intact.

## Safety and support

This app is not emergency care, and no person monitors it. The interface directs people who need immediate support to local emergency services or their local crisis resources.

Use of the app should not delay or replace professional care. Before client use, clinical wording and claims should be reviewed and approved by Raul Rojas.

## License

MIT
