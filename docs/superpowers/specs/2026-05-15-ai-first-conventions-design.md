# AI-First Conventions Design

**Date:** 2026-05-15
**Status:** Approved
**Repo:** boltryk_app (boltryk.com)

## Goal

Establish an exhaustive, machine-enforceable convention system for the `boltryk_app` repository so any coding agent (Claude Code, Codex, Aider, Windsurf) or human contributor produces consistent output without case-by-case guidance. This is the **environment/process foundation** — no visual design work happens in this spec.

## Non-goals

- Visual design of the portfolio (hero, sections, colors, typography). Future spec.
- Content writing (project descriptions, about copy). Future spec.
- Backend / API design. Out of scope while on GitHub Pages (see Vercel migration plan in memory).
- MDX content pipeline. YAGNI until rich content is needed (case studies, blog posts).
- Storybook / Chromatic visual regression. YAGNI until ≥5 components with logic.

## Quality bar

This repo is a portfolio — other developers may inspect it. Conventions themselves are part of the showcased craft. No "good enough" tradeoffs without an ADR explaining why.

---

## Architecture

Single source of truth (`AGENTS.md`) with thin shims for vendor-specific files, and per-domain deep-dive docs in `docs/conventions/`. Agents start at `AGENTS.md` for overview, descend into a single convention file only when working in that area. Conventions are enforced primarily through tooling (ESLint, tsc, lefthook, commitlint, CI) — markdown rules are reserved for subjective items.

## Tech stack pinned

| Tool               | Version                          | Pinned via                              |
| ------------------ | -------------------------------- | --------------------------------------- |
| Node               | 22 LTS                           | `.nvmrc` + `engines.node`               |
| pnpm               | 9.15.x                           | `packageManager` field + Corepack       |
| Next.js            | 16.x (App Router, static export) | `package.json`                          |
| React              | 19.x                             | `package.json`                          |
| TypeScript         | 5.9+ strict                      | `tsconfig.json`                         |
| Tailwind           | 4.x                              | `package.json` + `@tailwindcss/postcss` |
| next-intl          | 3.x                              | `package.json`                          |
| ESLint             | 9.x flat config                  | `eslint.config.ts`                      |
| Prettier           | 3.x                              | `.prettierrc`                           |
| Vitest             | 2.x                              | `vitest.config.ts`                      |
| Playwright         | 1.x                              | `playwright.config.ts`                  |
| lefthook           | latest                           | `lefthook.yml` + Go binary              |
| commitlint         | latest                           | `commitlint.config.ts`                  |
| Renovate           | hosted app                       | `.renovaterc.json`                      |
| Knip               | latest                           | `knip.config.ts`                        |
| dependency-cruiser | latest                           | `.dependency-cruiser.cjs`               |

---

## File structure

```
boltryk_app/
├── AGENTS.md                                  # canonical, ~250 lines
├── CLAUDE.md                                  # @./AGENTS.md + Claude-specific overrides
├── .nvmrc                                     # node 22
├── lefthook.yml                               # hook config
├── commitlint.config.ts                       # @commitlint/config-conventional
├── eslint.config.ts                           # flat config
├── .prettierrc                                # prettier + tailwind plugin
├── .prettierignore
├── knip.config.ts
├── .dependency-cruiser.cjs
├── .renovaterc.json
├── vitest.config.ts
├── playwright.config.ts
├── tsconfig.json                              # strict + extras
├── next.config.ts                             # existing (output: export)
├── postcss.config.mjs                         # existing
│
├── .github/
│   ├── workflows/
│   │   ├── deploy.yml                         # existing (GH Pages deploy)
│   │   └── ci.yml                             # NEW — lint, type, test, build, e2e, commitlint
│   ├── pull_request_template.md               # NEW — agent checklist
│   └── dependabot.yml                         # (skipped, using Renovate)
│
├── docs/
│   ├── conventions/
│   │   ├── index.md                           # ToC, linked from AGENTS.md
│   │   ├── commits.md                         # Conventional Commits + 5 examples
│   │   ├── naming.md                          # kebab-case files, PascalCase components
│   │   ├── file-organization.md               # feature folders, no barrels, colocation
│   │   ├── code-style.md                      # TS strict, ESLint rules with WHY
│   │   ├── i18n.md                            # next-intl, dictionary-only, key naming
│   │   ├── testing.md                         # Vitest, Playwright, axe, when to test
│   │   ├── documentation.md                   # JSDoc rules, doc-in-sync, ADR triggers
│   │   ├── dependencies.md                    # ADR-required-for-new-dep, Renovate flow
│   │   └── workflow.md                        # branches, PR template, review checklist
│   ├── adr/
│   │   ├── TEMPLATE.md                        # MADR 4.x
│   │   ├── 0001-record-architecture-decisions.md
│   │   └── 0002-...md                         # one ADR per Maximalist convention choice
│   └── superpowers/                           # existing (specs + plans)
│
├── src/
│   ├── app/
│   │   └── [locale]/                          # locale route segment
│   │       ├── layout.tsx                     # html lang={locale}, providers
│   │       └── page.tsx                       # "Under construction" until design phase
│   ├── components/
│   │   └── ui/                                # primitives (added during design phase)
│   ├── features/                              # feature-scoped (added during design phase)
│   ├── lib/                                   # framework-agnostic utils
│   ├── content/                               # typed content (created during design phase)
│   ├── i18n/
│   │   ├── routing.ts                         # locales, defaultLocale, localePrefix
│   │   ├── request.ts                         # getRequestConfig
│   │   ├── navigation.ts                      # typed Link / useRouter / redirect
│   │   └── messages/
│   │       ├── pl.json                        # source of truth (PL)
│   │       └── en.json
│   ├── types/
│   │   ├── i18n.d.ts                          # IntlMessages augmentation
│   │   └── content.ts                         # Project, Service, Skill (zod schemas)
│   ├── styles/
│   │   └── globals.css                        # existing
│   └── middleware.ts                          # next-intl middleware (dev only on GH Pages)
│
└── public/
    ├── CNAME                                  # existing
    └── .nojekyll                              # existing
```

---

## Convention files — content outline

Each `docs/conventions/*.md` is a self-contained rulebook for one area. Format:

```md
# <Area>

## Why this matters

1-2 sentences on the consequence of breaking the rule.

## Rules

- Numbered or bulleted, atomic, agent-readable.

## Examples

- Concrete `✅ do` / `❌ don't` code blocks.

## Enforcement

Which lint rule / hook / CI check catches violations.

## See also

- Links to related ADRs / docs.
```

### `commits.md`

Conventional Commits. Allowed types: `feat | fix | docs | style | refactor | perf | test | build | ci | chore | revert`. Optional scope. Subject in imperative, lowercase, no period. Body wraps at 100. Footer for `BREAKING CHANGE:` or `Refs: #issue`. 5 worked examples. Enforcement: `commitlint` on `commit-msg`, `commitlint-github-action` on PR title in CI.

### `naming.md`

Files: kebab-case for everything except React components (`PascalCase.tsx`). One component per file. Named exports only on components (`import/no-default-export` on `src/components/**` and `src/features/**`). Hooks: `use-thing.ts`, function `useThing`. Constants: `SCREAMING_SNAKE` only for compile-time constants. Booleans: `is/has/should/can` prefix. Enforcement: `eslint-plugin-unicorn/filename-case`, `eslint-plugin-import-x/no-default-export`.

### `file-organization.md`

Feature folders under `src/features/<feature>/` own their own components, hooks, types. UI primitives in `src/components/ui/`. Layout in `src/components/layout/`. Tests colocated next to source (`thing.test.ts` next to `thing.ts`). No barrel `index.ts` exports (kills tree-shaking, slows tsserver). Routes only in `src/app/[locale]/`. Path alias `@/` only — no `@components`, `@lib`, etc. Enforcement: `dependency-cruiser` rules + `eslint-plugin-import-x/no-self-import`.

### `code-style.md`

TS compiler flags: `strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`, `exactOptionalPropertyTypes`, `noFallthroughCasesInSwitch`, `verbatimModuleSyntax`, `isolatedModules`, `moduleResolution: bundler`. ESLint rule highlights with WHY: no defaults on components, no JSX inline text, exhaustive switch, prefer-const, no-floating-promises, no-misused-promises, prefer-readonly-parameter-types (off by default — too noisy), consistent-type-imports. Prettier config: `singleQuote: false`, `semi: true`, `trailingComma: all`, `printWidth: 100`, `tailwindcss` plugin.

### `i18n.md`

`localePrefix: as-needed`, default `pl`, second `en`. Same URL structure across locales (no pathnames translation). All user-visible text via `useTranslations()` / `getTranslations()` — no inline JSX strings. Keys: dot-separated, kebab-case segments (`home.hero-title`). Source of truth for types: `en.json` (because TS error messages stay in English). Both `pl.json` and `en.json` MUST have identical key shapes — CI test loads both and `deep-equal`s the key structure. Enforcement: custom ESLint rule `no-inline-i18n-text`, key-shape test in CI.

### `testing.md`

Vitest for `src/lib/**` (pure utilities) and `src/i18n/` (key shape, message loading). Playwright for smoke e2e: `/`, `/en/`, and every top-level route returns 200 + `<title>` populated + canonical link present. axe assertion in same Playwright tests. Component tests NOT required (display logic, not behavior). No coverage thresholds — write tests when logic exists, not for ceremony. Test files colocated. Test names: `it("returns X when Y")` form.

### `documentation.md`

JSDoc/TSDoc on every exported symbol from `src/lib/**` (`eslint-plugin-jsdoc` warns). Required tags: `@param`, `@returns`, `@example` when non-obvious. Doc-in-sync: changing a public API requires updating its JSDoc in the same commit. Convention docs (`docs/conventions/*.md`) update in the same PR as the convention change — PR template enforces. ADR triggers (see `dependencies.md`).

### `dependencies.md`

Adding a `dependency`: requires ADR + `chore(deps): add <name>` commit. Adding a `devDependency`: no ADR unless it changes workflow (a new linter, a new test framework). Removing dep: `chore(deps): remove <name>`, must run Knip clean afterward. Renovate runs weekly: patch + minor automerge after green CI, major requires manual review.

### `workflow.md`

Trunk-based. `main` is deployable. Feature branches: `feat/<slug>` | `fix/<slug>` | `chore/<slug>` | `docs/<slug>`. PR required (solo or not). PR title is the Conventional Commit. Squash-merge. Branch protection on `main`: lint + typecheck + test + build + e2e + commitlint must pass. Self-review and self-merge OK. Direct push to `main` blocked.

---

## AGENTS.md content outline

Target length: ~250 lines. Sections in fixed order:

1. **Project** — 2 sentences: portfolio site at boltryk.com, deployed via GH Pages.
2. **Stack** — bullet list of pinned versions.
3. **Commands** — table: `pnpm i`, `pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm lint:fix`, `pnpm format`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e`, `pnpm ci` (runs everything CI does).
4. **Conventions** — one line per area, link to `docs/conventions/<file>.md`.
5. **Do nots** — table format:
   - Don't commit with `--no-verify`
   - Don't add inline JSX strings (use `t()`)
   - Don't create barrel `index.ts` files
   - Don't use default exports on components
   - Don't bypass `tsc --noEmit`
   - Don't add a `dependency` without an ADR
   - Don't translate URLs (keep same paths across locales)
   - Don't edit `pnpm-lock.yaml` by hand
   - Don't add ad-hoc CSS files (Tailwind + `globals.css` only)
   - Don't introduce new env vars without documenting in `docs/conventions/dependencies.md`
6. **Agent target** — supported: Claude Code (via `CLAUDE.md` shim), Codex CLI / Aider / Windsurf (native AGENTS.md readers). Note: Cursor + Copilot not currently shimmed; add if workflow changes.
7. **References** — `docs/adr/`, `docs/conventions/index.md`, links to Next.js / next-intl / ESLint upstream docs.

`CLAUDE.md` is a single-screen file: `@./AGENTS.md` import + Claude-Code-specific overrides (e.g. "never use `git commit --no-verify`", "never add Co-Authored-By trailer", "for plans use docs/superpowers/").

---

## Enforcement matrix

| Rule                                          | Tool                                       | Layer                                       |
| --------------------------------------------- | ------------------------------------------ | ------------------------------------------- |
| Code formatting                               | Prettier 3                                 | Auto-fix (lefthook pre-commit, lint-staged) |
| Tailwind class order                          | `prettier-plugin-tailwindcss`              | Auto-fix                                    |
| File naming                                   | `eslint-plugin-unicorn/filename-case`      | ESLint error → CI fail                      |
| No default exports on components              | `eslint-plugin-import-x/no-default-export` | ESLint error                                |
| No inline JSX strings                         | custom `no-inline-i18n-text`               | Warn day-1 → error post-migration           |
| TS strict + `noUncheckedIndexedAccess`        | `tsc --noEmit`                             | CI fail                                     |
| Import order + no barrels                     | `eslint-plugin-import-x`                   | Auto-fix + ESLint error                     |
| Unused exports / files / deps                 | Knip                                       | Warn locally, CI fail on `main`             |
| Architecture import boundaries                | dependency-cruiser                         | CI fail                                     |
| Conventional Commits — local                  | commitlint + lefthook commit-msg           | Hook blocks bad commits                     |
| Conventional Commits — PR title               | `wagoid/commitlint-github-action`          | CI fail                                     |
| Test pass                                     | Vitest + Playwright                        | CI fail                                     |
| a11y violations                               | `@axe-core/playwright`                     | CI fail on smoke routes                     |
| Bundle size                                   | `@next/bundle-analyzer`                    | CI comment (no fail)                        |
| JSDoc on public exports of `src/lib/**`       | `eslint-plugin-jsdoc`                      | Warn                                        |
| ADR required for new `dependency`             | PR template checklist + reviewer           | Markdown (social)                           |
| i18n key parity (pl.json ↔ en.json)           | Vitest test                                | CI fail                                     |
| Doc-in-sync (conv. change → conv. doc update) | PR template checklist                      | Markdown (social)                           |

---

## CI workflow (`.github/workflows/ci.yml`)

Triggers: `pull_request` against `main`, `push` to `main`.

Jobs (parallel where possible):

1. **install** — pnpm install --frozen-lockfile (cached by lockfile hash)
2. **lint** — `pnpm lint && pnpm format:check && pnpm knip && pnpm cruise`
3. **typecheck** — `pnpm typecheck`
4. **test:unit** — `pnpm test`
5. **build** — `pnpm build` (also catches Next.js compile-time errors)
6. **test:e2e** — `pnpm exec playwright install --with-deps chromium && pnpm test:e2e` (depends on build artifact)
7. **commitlint** — `pnpm exec commitlint --from origin/main --to HEAD` + `wagoid/commitlint-github-action` on PR title

Branch protection on `main`: all of the above are required checks. Auto-merge only after all green.

Existing `deploy.yml` unchanged — still deploys on `push` to `main` after CI passes.

---

## Lefthook config (`lefthook.yml`)

```yaml
pre-commit:
  parallel: true
  commands:
    lint-staged:
      glob: "*.{ts,tsx,js,jsx,json,md,css}"
      run: pnpm exec eslint --fix {staged_files} && pnpm exec prettier --write {staged_files}
      stage_fixed: true
    typecheck:
      run: pnpm typecheck

commit-msg:
  commands:
    commitlint:
      run: pnpm exec commitlint --edit {1}
```

`pre-push` hook intentionally omitted — `pre-commit` typecheck already protects locally.

---

## i18n setup details

### `src/i18n/routing.ts`

```ts
import { defineRouting } from "next-intl/routing";
export const routing = defineRouting({
  locales: ["pl", "en"] as const,
  defaultLocale: "pl",
  localePrefix: "as-needed",
});
```

### `src/i18n/request.ts`

Loader for `getRequestConfig` — loads `messages/{locale}.json` based on the request's locale.

### `src/i18n/navigation.ts`

Typed wrappers around next-intl's `Link`, `redirect`, `useRouter`, `usePathname` so cross-locale navigation is type-safe.

### `src/types/i18n.d.ts`

```ts
import type messages from "../i18n/messages/en.json";
declare global {
  interface IntlMessages extends Messages {}
}
type Messages = typeof messages;
```

### Static-export compatibility

`src/app/[locale]/layout.tsx` exports `generateStaticParams()` returning `[{ locale: "pl" }, { locale: "en" }]`. Build produces `out/index.html` (PL no prefix), `out/en/index.html`, and every subroute under both. Middleware loads at dev time only — GH Pages serves static HTML, so runtime middleware is irrelevant. Post-Vercel migration: middleware activates server-side automatically.

### Test in CI: key parity

Vitest test loads both JSON files, recursively extracts the key tree (no values), `expect(plKeys).toEqual(enKeys)`. Fails CI on shape divergence.

---

## Content storage approach (boundary)

`src/content/*.ts` files export typed arrays of content items. Schemas in `src/types/content.ts` use zod for both compile-time types (`z.infer<typeof ProjectSchema>`) and runtime validation in a Vitest test that loads all content and `.parse()`s each item.

Translatable fields live as i18n keys, not strings:

```ts
// src/types/content.ts
export const ProjectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  nameKey: z.string(), // e.g. "projects.boltryk.name"
  descriptionKey: z.string(),
  techStack: z.array(z.string()),
  imageUrl: z.string().startsWith("/images/"),
  link: z.string().url().optional(),
});
export type Project = z.infer<typeof ProjectSchema>;
```

This boundary is locked in this spec. Adding MDX (rich case studies, articles) requires a future ADR.

---

## Workflow

### Branch + PR

- Branch: `feat|fix|docs|chore|refactor|test|perf|build|ci/<slug>`
- PR title is Conventional Commit (used as squash-commit message)
- PR body uses template: change summary, agent checklist, screenshots if UI

### PR template checklist

```md
## Summary

## Changes

-

## Agent checklist

- [ ] CI green
- [ ] `docs/conventions/` updated if a convention changed
- [ ] `docs/adr/` entry added if a new dependency / framework / convention was introduced
- [ ] `pl.json` and `en.json` both updated for any new user-facing string
- [ ] Tests added for new logic in `src/lib/**`
- [ ] No inline JSX strings introduced
```

### ADR process

- Template: MADR 4.x in `docs/adr/TEMPLATE.md`
- Filename: `NNNN-short-slug.md` (4-digit zero-padded)
- Status field updated on supersession
- Initial ADRs (created in implementation plan): one per Maximalist convention choice — gives future readers (and the user himself) the WHY for each rule

### Initial ADRs to create

1.  Record architecture decisions (meta-ADR, Nygard tradition)
2.  Use AGENTS.md as canonical agent contract
3.  Pin pnpm 9 + Node 22 via Corepack + .nvmrc
4.  ESLint flat config over Biome (until tailwind plugin parity)
5.  lefthook over husky
6.  next-intl with `localePrefix: as-needed` + same-URL strategy
7.  TS files + i18n keys for content, defer MDX
8.  No barrel exports
9.  Trunk-based with required PR + squash merge
10. Renovate over Dependabot
11. Vitest + Playwright + axe as the test stack; no coverage thresholds
12. dependency-cruiser for architecture boundaries
13. Knip for unused-export hygiene
14. Maximalist setup tradeoff: ~2 days upfront, payoff in agent consistency

---

## Out of scope (future specs)

- Visual design system (colors, type, spacing, components)
- Content writing (project list, about copy, services copy)
- Actual content items (filled `projects.ts`, `services.ts`, etc.)
- Image asset pipeline (sharp / squoosh, formats, sizes)
- SEO meta strategy (OpenGraph templates, sitemap.xml, robots.txt)
- Analytics (Vercel Analytics? Plausible? Skip on GH Pages.)
- Backend / API endpoints (deferred until Vercel migration)
- Storybook / visual regression (re-evaluate when ≥5 components)

---

## Success criteria

1. `AGENTS.md` exists at repo root, ~250 lines, references all `docs/conventions/*.md`.
2. `CLAUDE.md` exists as thin shim importing `AGENTS.md` + Claude-specific don'ts.
3. All `docs/conventions/*.md` files exist with rules + examples + enforcement note.
4. All 14 initial ADRs exist under `docs/adr/`.
5. `pnpm ci` runs locally and matches what CI does: install, lint, typecheck, test, build, e2e — and passes on a clean checkout.
6. CI workflow (`ci.yml`) runs on every PR, all jobs green.
7. Lefthook installed, `pre-commit` and `commit-msg` hooks active.
8. Renovate dashboard issue appears within 24h of first successful main push.
9. A Vitest test loads `pl.json` and `en.json` and asserts key parity.
10. A Playwright smoke test loads `/` and `/en/`, asserts 200 + `<title>` + zero axe violations.
11. ESLint catches: inline JSX string, default-export-on-component, kebab-case violation, barrel index.ts.
12. tsc catches: implicit any, unchecked index access.
13. A test commit with a non-Conventional message is blocked by lefthook locally AND by `commitlint-github-action` if pushed.
14. The site still loads at https://boltryk.com showing "Under construction." (no regression in deploy).
