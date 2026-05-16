# boltryk.com

Personal portfolio site for Aleksander Bołtryk — software engineer.

**Live:** https://boltryk.com

## Stack

- **Next.js 16** (App Router, static export)
- **React 19** · **TypeScript 5.9** (strict + `noUncheckedIndexedAccess`)
- **Tailwind CSS v4**
- **next-intl 4** — PL (default) + EN, `localePrefix: "as-needed"`, same URLs across locales
- **ESLint 9** flat config (typescript-eslint + import-x) · **Prettier 3** + tailwind class sort plugin
- **pnpm 9.15.x** · **Node 22 LTS**

## Local development

```bash
pnpm install
pnpm dev               # dev server, http://localhost:3000
pnpm build             # static export to out/
pnpm lint              # ESLint
pnpm format            # Prettier write
pnpm format:check      # Prettier check
pnpm typecheck         # tsc --noEmit
pnpm verify            # full chain: lint + format:check + typecheck + build
```

`pnpm verify` is what CI runs and what every commit should pass.

## Deploy

Automatic on push to `main` via `.github/workflows/deploy.yml`. The workflow builds `out/` and uploads it as a GitHub Pages artifact. Custom domain preserved via `public/CNAME` and `public/.nojekyll`.

CI (`.github/workflows/ci.yml`) runs on every PR + push to `main`: lint, format:check, typecheck, build.

## Project structure

```
src/
├── app/[locale]/         # Next.js routes (PL = no prefix, EN = /en/)
├── components/           # UI primitives + layout
├── features/             # feature-scoped modules
├── lib/                  # framework-agnostic utilities
├── content/              # typed content arrays
├── i18n/
│   ├── routing.ts
│   ├── request.ts
│   ├── navigation.ts
│   └── messages/{pl,en}.json
├── types/                # cross-cutting types (i18n.d.ts)
└── middleware.ts         # next-intl middleware (dev only on GH Pages)
```

## For agents (AI or human)

This repo is set up "AI-first" — every convention is documented so a coding agent (or a human) produces consistent output without case-by-case guidance.

**Start here:**

- [`AGENTS.md`](AGENTS.md) — canonical agent contract (stack, commands, do-nots, decisions)
- [`CLAUDE.md`](CLAUDE.md) — Claude Code specific shim
- [`docs/conventions/`](docs/conventions/) — deep-dive rulebooks per area (commits, naming, file-organization, code-style, architecture, agent-workflow, i18n)

If you only read one file: `AGENTS.md`.

## Future plan

Static export on GitHub Pages today. Migrate to Vercel the moment a dynamic feature is needed (contact form, DB, auth). The codebase is written so the migration is a config change (~30 min), not a refactor.
