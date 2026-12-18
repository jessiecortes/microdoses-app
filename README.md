# Microdoses of Well-being

Microdoses of Well-being is a mobile-first proof-of-concept for a short, low-pressure wellbeing companion. It helps people practice three simple pillars:

- **Calm** — return attention to the body and breath
- **Perspective** — meet thoughts with curiosity and more distance
- **Flow** — bring full attention to an ordinary moment

The app was built as a review demo for psychologist Raul Rojas and his clients. It offers brief guided practices for both difficult moments and everyday positive moments, without streaks, scores, or targets.

> **POC status:** This is a product and content review demo, not a diagnosis or treatment service. The practices have not been clinically reviewed, and the app is not monitored or connected to emergency support.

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

## Requirements

- Node.js 24
- pnpm

The project configuration is prepared for Replit and uses pnpm workspaces.

## Run locally

Install workspace dependencies:

```bash
pnpm install
```

Start the React application with the environment values required by Vite:

```bash
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/microdoses run dev
```

Open `http://localhost:5173`.

Run all type checks:

```bash
pnpm run typecheck
```

Build the workspace:

```bash
pnpm run build
```

## Optional API setup

The API workspace requires a PostgreSQL connection string:

```bash
DATABASE_URL="postgresql://..." pnpm --filter @workspace/api-server run dev
```

The API server runs on port 5000.

For database and API development:

```bash
pnpm --filter @workspace/db run push
pnpm --filter @workspace/api-spec run codegen
```

## Safety and support

This app is not emergency care, and no person monitors it. The interface directs people who need immediate support to local emergency services or their local crisis resources.

Use of the app should not delay or replace professional care. Before client use, clinical wording and claims should be reviewed and approved by Raul Rojas.

## License

MIT
