# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### IEG International Expert Group Website (`artifacts/ieg-website`)
- A single-page corporate website for IEG International Expert Group surveying company
- Stack: React + Vite + Tailwind CSS
- Features:
  - English / Spanish language switcher
  - 9 service categories with hover-reveal inspection lists
  - About section with key differentiators
  - How It Works process infographic (6 steps)
  - Why Inspection section (Consignee / Shipper / Carrier / Insurer accordion)
  - Interactive world map showing active coverage (react-simple-maps)
  - Contact modal with form + phone/WhatsApp/Telegram links
  - Fonts: Manrope (headings), Inter (body)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
