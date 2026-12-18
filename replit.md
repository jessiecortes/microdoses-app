# Microdoses of Well-being

A mobile-first wellbeing companion based on psychologist Raul Rojas's Calm, Perspective, and Flow framework.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/microdoses` — React client application, served at `/`.
- The original source PDF is retained under `.local/conversation-workspace/files/attached_assets/`.

## Architecture decisions

- The first release is a review demo, not a clinical patient portal. Use device-local demo progress rather than collecting client information before authentication, consent, and access controls are agreed.
- The app supports short real-world practices rather than prolonged screen time, compulsory journals, or punitive streaks. This follows the source document's low-friction principle.
- Clinical wording and claims require Raul's approval before client use. Do not promise immediate relief, imply all distress is self-created, or claim the app is monitored.

## Product

Guided Calm, Perspective, and Flow practices; optional before-and-after check-ins and journal notes; the seven-day practice plan; local practice history; and method and support information.

- Journaling is optional and tied to a practice. Notes are saved in the browser when a practice finishes, with add/edit/delete controls in Progress. Explain shared-device visibility and lack of backups; do not describe this demo as a secure clinical record.
- Clients may explicitly select saved journal notes and type Raul's email address each time to open a draft in their chosen email application. Do not save the address, send automatically, imply delivery, or include unselected notes/check-ins. Large messages use copy/paste rather than silent truncation. Email is not a secure clinical messaging channel or urgent support.

## User preferences

The user is building this for psychologist Raul Rojas and his clients, based on the uploaded “Microdoses of Well-being” document.

The mobile website should maintain a focused and serene experience: minimalist, neutral or soft tones (desaturated blues/greens), without distractions.

The app is for everyday wellbeing, not only difficult moods. Keep the Today mood prompt optional and include positive states; orient first-time users to the purpose, available practices, and optional nature of reflection.

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
