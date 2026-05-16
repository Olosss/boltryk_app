# AGENTS.md

Canonical agent contract for `boltryk_app` (https://boltryk.com). All AI coding agents and human contributors must read this file before editing the repository.

Supported agents: Claude Code (via `CLAUDE.md` shim), OpenAI Codex CLI, Aider, Windsurf, Sourcegraph Amp (read this file natively). Cursor and GitHub Copilot are not currently shimmed — add a thin import file if your workflow needs them.

## Project

Personal portfolio site for Aleksander Bołtryk. Deployed as a static export to GitHub Pages at https://boltryk.com via `.github/workflows/deploy.yml`. Future plan: migrate to Vercel when the first dynamic feature is needed (contact form, DB, auth). Write all code so that migration is a config change, not a refactor.

## Stack

|            | Version                                                      |
| ---------- | ------------------------------------------------------------ |
| Node       | 22 LTS (`.nvmrc` + `engines.node`)                           |
| pnpm       | 9.15.x (`packageManager` + Corepack)                         |
| Next.js    | 16 (App Router, `output: "export"`)                          |
| React      | 19                                                           |
| TypeScript | 5.9, `strict` + `noUncheckedIndexedAccess`                   |
| Tailwind   | 4                                                            |
| next-intl  | 4 (PL default + EN, `localePrefix: "as-needed"`)             |
| ESLint     | 9 flat config + `typescript-eslint recommended` + `import-x` |
| Prettier   | 3 + `prettier-plugin-tailwindcss`                            |

## Commands

| Purpose               | Command             |
| --------------------- | ------------------- |
| Install deps          | `pnpm install`      |
| Dev server            | `pnpm dev`          |
| Production build      | `pnpm build`        |
| Production serve      | `pnpm start`        |
| Lint                  | `pnpm lint`         |
| Lint + auto-fix       | `pnpm lint:fix`     |
| Format check          | `pnpm format:check` |
| Format write          | `pnpm format`       |
| Typecheck             | `pnpm typecheck`    |
| Full CI suite locally | `pnpm verify`       |

## Conventions

Each rule has its own deep-dive doc in `docs/conventions/`. Skim the list, jump to the relevant doc when working in that area.

- **Commits**: Conventional Commits, English, lowercase subject, no `Co-Authored-By` trailer. See [docs/conventions/commits.md](docs/conventions/commits.md).
- **Naming**: kebab-case filenames, PascalCase component files only, named exports on components, hooks `use-thing.ts` / `useThing`. See [docs/conventions/naming.md](docs/conventions/naming.md).
- **File organization**: feature folders under `src/features/`, UI primitives in `src/components/ui/`, framework-agnostic utils in `src/lib/`, no barrel `index.ts` exports. See [docs/conventions/file-organization.md](docs/conventions/file-organization.md).
- **Code style**: TS strict, no default exports on components, ESLint flat config is law. See [docs/conventions/code-style.md](docs/conventions/code-style.md).
- **Architecture & decomposition**: when to extract components/functions, Server vs Client Components, React 19 patterns, TS discipline (`satisfies` > `as`, branded types, `Result<T,E>`), Tailwind v4 patterns, a11y, performance defaults, security. See [docs/conventions/architecture.md](docs/conventions/architecture.md).
- **Agent workflow**: read-first, state-intent, one-concern-per-turn, ambiguity → ask, i18n discipline, verify before commit, blast radius, summary discipline. See [docs/conventions/agent-workflow.md](docs/conventions/agent-workflow.md).
- **i18n**: every user-visible string lives in `src/i18n/messages/{pl,en}.json`. No inline JSX strings. Keys English, kebab-case segments. See [docs/conventions/i18n.md](docs/conventions/i18n.md).

## Do nots

| ❌ Don't                                       | Why                                                                                                                                                 |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Add `Co-Authored-By: Claude ...` to commits    | Explicitly removed by user. Plain commit body only.                                                                                                 |
| Put inline strings in JSX (`<h1>Welcome</h1>`) | Use `t("home.welcome")` from `useTranslations()` / `getTranslations()`.                                                                             |
| Add new keys to `en.json` only                 | Both `pl.json` and `en.json` must stay in lockstep — same shape, same keys.                                                                         |
| Use default exports on components              | Default exports drift on rename. Use named exports. Exceptions: Next.js route files (`page.tsx`, `layout.tsx`, etc.) — framework requires defaults. |
| Create barrel `index.ts` re-exports            | Kills tree-shaking and slows `tsserver`. Import from the canonical file.                                                                            |
| Hand-edit `pnpm-lock.yaml`                     | Always change via `pnpm` commands.                                                                                                                  |
| Translate URL paths                            | Both PL and EN share the same URLs. PL `/projects/`, EN `/en/projects/` — never `/projekty/`.                                                       |
| Add a new top-level path alias                 | `@/*` is the only alias. Multiple aliases add tax for no gain.                                                                                      |
| Use `git commit --no-verify`                   | We don't run mandatory hooks today, but the principle holds — never bypass quality gates.                                                           |
| Create new CSS files                           | Tailwind utility classes only. `src/app/globals.css` is the single global.                                                                          |
| Edit `tsconfig.json` whitespace/formatting     | Next build owns this file — it's in `.prettierignore`. Only touch `compilerOptions` values.                                                         |

## Workflow

- Trunk-based: feature branch → PR → CI → squash merge to `main`.
- Branch naming: `feat/<slug>` | `fix/<slug>` | `chore/<slug>` | `docs/<slug>` | `refactor/<slug>` | `ci/<slug>`.
- PR title is the Conventional Commit (used as squash-commit message).
- Body uses `.github/pull_request_template.md` — fill the checklist.
- CI runs `lint + format:check + typecheck + build`. All must be green to merge.
- Run `pnpm format` before committing — there is no pre-commit hook installed.

## Decisions (the "why" behind current setup)

- **next-intl over react-intl / next-i18next**: native App Router, static export compat, type-safe keys via `IntlMessages` augmentation.
- **`localePrefix: "as-needed"`**: PL is the primary audience → clean PL URLs preferred. PL has no prefix, EN has `/en/`. Same URL structure across both locales (no translated pathnames — `/projects/`, not `/projekty/`).
- **Static export today + Vercel-ready**: GH Pages is free and fits the static portfolio scope. When we need a backend (contact form, DB, etc.), migration to Vercel is ~30 minutes: remove three lines from `next.config.ts`, delete `public/CNAME` + `public/.nojekyll`, swap DNS. Don't lean on patterns that break post-migration.
- **ESLint flat + Prettier 3 over Biome**: `prettier-plugin-tailwindcss` deterministically sorts Tailwind classes → biggest anti-drift lever for agents. Biome lacks an equivalent at time of writing.
- **No barrel `index.ts` exports**: kills tree-shaking, slows `tsserver`, obscures import paths during refactors.
- **TS files for content + i18n keys for strings**: typed `src/content/*.ts` arrays + translatable fields as i18n keys. MDX deferred until a long-form article exists.
- **No commitlint / lefthook / Vitest / Playwright / Knip / dep-cruiser**: portfolio scope. Re-evaluate when the codebase has real logic worth testing or contributors worth gating.

## References

- Spec: [`docs/superpowers/specs/2026-05-15-ai-first-conventions-design.md`](docs/superpowers/specs/2026-05-15-ai-first-conventions-design.md)
- Implementation plan: [`docs/superpowers/plans/2026-05-15-ai-first-conventions-plan.md`](docs/superpowers/plans/2026-05-15-ai-first-conventions-plan.md)
- Convention index: [`docs/conventions/index.md`](docs/conventions/index.md)
- Next.js App Router: https://nextjs.org/docs/app
- next-intl: https://next-intl.dev/
