# AI-First Conventions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the full AI-first convention system described in `docs/superpowers/specs/2026-05-15-ai-first-conventions-design.md` — tooling, enforcement, docs, ADRs — so any coding agent (or human) producing code in this repo follows the same rules without case-by-case guidance.

**Architecture:** Single canonical `AGENTS.md` at repo root, thin `CLAUDE.md` shim, deep-dive convention docs in `docs/conventions/`, MADR-style ADRs in `docs/adr/`. Tooling enforces what can be machine-checked (ESLint, tsc, lefthook, commitlint, Vitest, Playwright, axe, Knip, dependency-cruiser, CI). next-intl provides PL/EN routing with type-safe keys.

**Tech Stack:** Node 22 LTS, pnpm 9.15.x, Next.js 16 App Router (static export), React 19, TypeScript 5.9 strict, Tailwind 4, ESLint 9 flat, Prettier 3, lefthook, commitlint, Vitest 2, Playwright 1, @axe-core/playwright, next-intl 3, zod, Knip, dependency-cruiser, Renovate.

**Source spec:** `docs/superpowers/specs/2026-05-15-ai-first-conventions-design.md` — reference this for the "why" behind each task. Reference it when the plan says "follow spec section X".

---

## File structure produced by this plan

```
boltryk_app/
├── AGENTS.md                                  # NEW — canonical agent contract
├── CLAUDE.md                                  # NEW — @./AGENTS.md + Claude-specific
├── .nvmrc                                     # NEW — node 22
├── lefthook.yml                               # NEW — hook config
├── commitlint.config.ts                       # NEW
├── eslint.config.ts                           # NEW — replaces .mjs
├── .prettierrc.json                           # NEW
├── .prettierignore                            # NEW
├── knip.config.ts                             # NEW
├── .dependency-cruiser.cjs                    # NEW
├── .renovaterc.json                           # NEW
├── vitest.config.ts                           # NEW
├── playwright.config.ts                       # NEW
├── tsconfig.json                              # MODIFIED — strict extras
├── package.json                               # MODIFIED — deps + scripts + engines
├── next.config.ts                             # MODIFIED — withNextIntl plugin
├── .gitignore                                 # MODIFIED — playwright artifacts
├── .github/
│   ├── workflows/
│   │   └── ci.yml                             # NEW
│   └── pull_request_template.md               # NEW
├── docs/
│   ├── conventions/
│   │   ├── index.md                           # NEW
│   │   ├── commits.md                         # NEW
│   │   ├── naming.md                          # NEW
│   │   ├── file-organization.md               # NEW
│   │   ├── code-style.md                      # NEW
│   │   ├── i18n.md                            # NEW
│   │   ├── testing.md                         # NEW
│   │   ├── documentation.md                   # NEW
│   │   ├── dependencies.md                    # NEW
│   │   └── workflow.md                        # NEW
│   └── adr/
│       ├── TEMPLATE.md                        # NEW
│       └── 0001-0014-*.md                     # NEW — 14 ADRs
├── src/
│   ├── app/
│   │   ├── layout.tsx                         # MODIFIED — root, minimal
│   │   └── [locale]/                          # NEW — locale segment
│   │       ├── layout.tsx                     # NEW
│   │       └── page.tsx                       # NEW
│   ├── i18n/
│   │   ├── routing.ts                         # NEW
│   │   ├── request.ts                         # NEW
│   │   ├── navigation.ts                      # NEW
│   │   ├── key-parity.test.ts                 # NEW
│   │   └── messages/
│   │       ├── pl.json                        # NEW
│   │       └── en.json                        # NEW
│   ├── types/
│   │   ├── i18n.d.ts                          # NEW
│   │   └── content.ts                         # NEW
│   ├── middleware.ts                          # NEW
│   ├── content/.gitkeep                       # NEW
│   ├── lib/.gitkeep                           # NEW
│   ├── components/.gitkeep                    # NEW
│   └── features/.gitkeep                      # NEW
└── e2e/
    └── smoke.spec.ts                          # NEW — Playwright + axe
```

Files **deleted** by this plan:

- `eslint.config.mjs` (replaced by `eslint.config.ts`)
- `src/app/page.tsx` (moved to `src/app/[locale]/page.tsx`)
- `src/app/globals.css` is **kept** (root layout still imports it)

---

## Task list summary

| #   | Task                                                     | Key file                                                    |
| --- | -------------------------------------------------------- | ----------------------------------------------------------- |
| 1   | Pin Node 22                                              | `.nvmrc`, `package.json`                                    |
| 2   | Strict TypeScript extras                                 | `tsconfig.json`                                             |
| 3   | Prettier 3 + Tailwind sort plugin                        | `.prettierrc.json`                                          |
| 4   | ESLint 9 flat config rewrite                             | `eslint.config.ts`                                          |
| 5   | pnpm scripts                                             | `package.json`                                              |
| 6   | lefthook setup                                           | `lefthook.yml`                                              |
| 7   | commitlint setup                                         | `commitlint.config.ts`                                      |
| 8   | Vitest base setup                                        | `vitest.config.ts`                                          |
| 9   | Playwright + axe setup                                   | `playwright.config.ts`                                      |
| 10  | Knip config                                              | `knip.config.ts`                                            |
| 11  | dependency-cruiser config                                | `.dependency-cruiser.cjs`                                   |
| 12  | Install next-intl + zod + plugin                         | `next.config.ts`, `package.json`                            |
| 13  | i18n routing/request/navigation                          | `src/i18n/*`                                                |
| 14  | Messages + i18n.d.ts                                     | `src/i18n/messages/*.json`, `src/types/i18n.d.ts`           |
| 15  | middleware.ts                                            | `src/middleware.ts`                                         |
| 16  | Migrate `src/app` → `[locale]`                           | `src/app/[locale]/*`                                        |
| 17  | i18n key parity test                                     | `src/i18n/key-parity.test.ts`                               |
| 18  | Content zod schemas                                      | `src/types/content.ts`                                      |
| 19  | CI workflow                                              | `.github/workflows/ci.yml`                                  |
| 20  | Renovate config                                          | `.renovaterc.json`                                          |
| 21  | PR template                                              | `.github/pull_request_template.md`                          |
| 22  | AGENTS.md                                                | `AGENTS.md`                                                 |
| 23  | CLAUDE.md shim                                           | `CLAUDE.md`                                                 |
| 24  | docs/conventions index + commits + naming                | `docs/conventions/{index,commits,naming}.md`                |
| 25  | docs/conventions file-organization + code-style          | `docs/conventions/{file-organization,code-style}.md`        |
| 26  | docs/conventions i18n + testing                          | `docs/conventions/{i18n,testing}.md`                        |
| 27  | docs/conventions documentation + dependencies + workflow | `docs/conventions/{documentation,dependencies,workflow}.md` |
| 28  | docs/adr TEMPLATE + 0001                                 | `docs/adr/{TEMPLATE,0001-record-architecture-decisions}.md` |
| 29  | docs/adr 0002–0007                                       | `docs/adr/000{2-7}-*.md`                                    |
| 30  | docs/adr 0008–0014                                       | `docs/adr/00{08-14}-*.md`                                   |
| 31  | End-to-end `pnpm ci` verification                        | (no new files)                                              |

Each task ends with a commit. Conventional Commits, English, no `Co-Authored-By` trailer (per memory: `feedback-english-everywhere`).

---

## Tasks

### Task 1: Pin Node 22

**Files:**

- Create: `.nvmrc`
- Modify: `package.json` (add `engines.node`)

- [ ] **Step 1: Create `.nvmrc`**

```
22
```

- [ ] **Step 2: Add `engines.node` to `package.json`**

After `"packageManager": "pnpm@9.15.9"`, add:

```json
  "engines": {
    "node": ">=22.0.0 <23.0.0"
  }
```

- [ ] **Step 3: Verify**

Run: `node -v`
Expected: `v22.x.x` (warn if not 22 — `nvm use` if `nvm` available, otherwise install Node 22 first).

- [ ] **Step 4: Commit**

```bash
git add .nvmrc package.json
git commit -m "build: pin Node 22 via .nvmrc and engines field"
```

---

### Task 2: Strict TypeScript extras

**Files:**

- Modify: `tsconfig.json`

- [ ] **Step 1: Add strict flags to `tsconfig.json`**

Replace the entire `compilerOptions` block with:

```json
"compilerOptions": {
  "target": "ES2022",
  "lib": ["dom", "dom.iterable", "esnext"],
  "allowJs": true,
  "skipLibCheck": true,
  "strict": true,
  "noUncheckedIndexedAccess": true,
  "noImplicitOverride": true,
  "exactOptionalPropertyTypes": true,
  "noFallthroughCasesInSwitch": true,
  "verbatimModuleSyntax": true,
  "noEmit": true,
  "esModuleInterop": true,
  "module": "esnext",
  "moduleResolution": "bundler",
  "resolveJsonModule": true,
  "isolatedModules": true,
  "jsx": "preserve",
  "incremental": true,
  "plugins": [{ "name": "next" }],
  "paths": { "@/*": ["./src/*"] }
}
```

Note `jsx: "preserve"` — Next.js wants this (the previous `"react-jsx"` was scaffold drift). `target: "ES2022"` matches Node 22's V8.

- [ ] **Step 2: Run typecheck**

Run: `pnpm exec tsc --noEmit`
Expected: PASS (current minimal code has no offending patterns).

- [ ] **Step 3: Commit**

```bash
git add tsconfig.json
git commit -m "build(ts): enable strict compiler flags"
```

---

### Task 3: Prettier 3 + Tailwind sort plugin

**Files:**

- Create: `.prettierrc.json`
- Create: `.prettierignore`
- Modify: `package.json` (devDeps added by install)

- [ ] **Step 1: Install Prettier + plugin**

Run: `pnpm add -D prettier@^3 prettier-plugin-tailwindcss@^0.6`
Expected: dependencies appear in `package.json` devDependencies.

- [ ] **Step 2: Create `.prettierrc.json`**

```json
{
  "singleQuote": false,
  "semi": true,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "arrowParens": "always",
  "endOfLine": "lf",
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

- [ ] **Step 3: Create `.prettierignore`**

```
node_modules
.next
out
build
pnpm-lock.yaml
public
coverage
playwright-report
test-results
.idea
```

- [ ] **Step 4: Verify formatting works**

Run: `pnpm exec prettier --check .`
Expected: may report a few files needing format. If so, run `pnpm exec prettier --write .` then re-check.

- [ ] **Step 5: Commit**

```bash
git add .prettierrc.json .prettierignore package.json pnpm-lock.yaml
git commit -m "build(prettier): add Prettier 3 with Tailwind class sort plugin"
```

If prettier-formatted any source files, include them in this commit.

---

### Task 4: ESLint 9 flat config rewrite

**Files:**

- Delete: `eslint.config.mjs`
- Create: `eslint.config.ts`
- Modify: `package.json` (devDeps)

- [ ] **Step 1: Install plugins**

Run:

```bash
pnpm add -D typescript-eslint@^8 eslint-plugin-import-x@^4 eslint-plugin-unicorn@^56 eslint-plugin-jsdoc@^50 eslint-plugin-i18next@^6 eslint-config-prettier@^9 jiti@^2
```

(`jiti` lets ESLint flat config load `.ts`.)

- [ ] **Step 2: Delete `eslint.config.mjs`**

```bash
git rm eslint.config.mjs
```

- [ ] **Step 3: Create `eslint.config.ts`**

```ts
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tseslint from "typescript-eslint";
import importX from "eslint-plugin-import-x";
import unicorn from "eslint-plugin-unicorn";
import jsdoc from "eslint-plugin-jsdoc";
import i18next from "eslint-plugin-i18next";
import prettier from "eslint-config-prettier";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    plugins: {
      "import-x": importX,
      unicorn,
      jsdoc,
      i18next,
    },
    rules: {
      "import-x/order": [
        "error",
        {
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
          groups: ["builtin", "external", "internal", "parent", "sibling", "index", "type"],
        },
      ],
      "import-x/no-default-export": "error",
      "import-x/no-self-import": "error",
      "import-x/no-cycle": "error",
      "unicorn/filename-case": [
        "error",
        {
          cases: { kebabCase: true, pascalCase: true },
          ignore: ["next-env\\.d\\.ts$"],
        },
      ],
      "unicorn/prevent-abbreviations": "off",
      "unicorn/no-null": "off",
      "jsdoc/require-jsdoc": [
        "warn",
        {
          publicOnly: true,
          require: { FunctionDeclaration: true, ClassDeclaration: true },
        },
      ],
      "i18next/no-literal-string": [
        "warn",
        {
          markupOnly: true,
          ignoreAttribute: [
            "aria-label",
            "alt",
            "data-testid",
            "className",
            "href",
            "src",
            "id",
            "role",
          ],
        },
      ],
    },
  },
  {
    files: [
      "src/app/**/{page,layout,loading,error,not-found,template,default,route}.{ts,tsx}",
      "src/middleware.ts",
      "next.config.ts",
      "playwright.config.ts",
      "vitest.config.ts",
      "commitlint.config.ts",
      "knip.config.ts",
      "*.config.{ts,js,mjs,cjs}",
    ],
    rules: {
      "import-x/no-default-export": "off",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "node_modules/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
    "pnpm-lock.yaml",
  ]),
  prettier,
]);
```

- [ ] **Step 4: Run lint to verify clean**

Run: `pnpm exec eslint .`
Expected: PASS on current minimal code. If failures appear, they should be auto-fixable — run `pnpm exec eslint . --fix` and re-run.

- [ ] **Step 5: Commit**

```bash
git add eslint.config.ts package.json pnpm-lock.yaml
git commit -m "build(eslint): migrate to flat TS config with strict plugins"
```

---

### Task 5: pnpm scripts in `package.json`

**Files:**

- Modify: `package.json`

- [ ] **Step 1: Replace `scripts` block in `package.json`**

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint .",
  "lint:fix": "eslint . --fix",
  "format": "prettier --write .",
  "format:check": "prettier --check .",
  "typecheck": "tsc --noEmit",
  "test": "vitest run",
  "test:watch": "vitest",
  "test:e2e": "playwright test",
  "knip": "knip",
  "depcruise": "depcruise src",
  "ci": "pnpm lint && pnpm format:check && pnpm typecheck && pnpm test && pnpm knip && pnpm depcruise && pnpm build && pnpm test:e2e"
}
```

- [ ] **Step 2: Verify scripts that should work right now**

Run sequentially:

```bash
pnpm lint
pnpm format:check
pnpm typecheck
pnpm build
```

Expected: all PASS. (`test`, `test:e2e`, `knip`, `depcruise` will fail until Tasks 8–11 are done — that's OK, we'll get them green there.)

- [ ] **Step 3: Commit**

```bash
git add package.json
git commit -m "build(scripts): add lint, typecheck, format, test, ci scripts"
```

---

### Task 6: lefthook setup

**Files:**

- Create: `lefthook.yml`
- Modify: `package.json` (devDep)

- [ ] **Step 1: Install lefthook**

Run: `pnpm add -D lefthook@^1`
Expected: lefthook downloads Go binary on postinstall.

- [ ] **Step 2: Create `lefthook.yml`**

```yaml
pre-commit:
  parallel: true
  commands:
    eslint:
      glob: "*.{ts,tsx,js,jsx,mjs,cjs}"
      run: pnpm exec eslint --fix {staged_files}
      stage_fixed: true
    prettier:
      glob: "*.{ts,tsx,js,jsx,json,md,css,yml,yaml}"
      run: pnpm exec prettier --write {staged_files}
      stage_fixed: true
    typecheck:
      run: pnpm typecheck

commit-msg:
  commands:
    commitlint:
      run: pnpm exec commitlint --edit {1}
```

- [ ] **Step 3: Install hooks**

Run: `pnpm exec lefthook install`
Expected: `.git/hooks/pre-commit` and `.git/hooks/commit-msg` created.

- [ ] **Step 4: Verify hook fires (sanity)**

```bash
echo "// scratch" > scratch.ts
git add scratch.ts
```

Then attempt commit:

```bash
git commit -m "this will be checked"
```

Expected: `commitlint` step fails (no commitlint config yet — that's Task 7). Abort commit, remove file:

```bash
git restore --staged scratch.ts && rm scratch.ts
```

- [ ] **Step 5: Commit**

```bash
git add lefthook.yml package.json pnpm-lock.yaml
git commit --no-verify -m "build(hooks): add lefthook pre-commit and commit-msg hooks"
```

`--no-verify` is acceptable here ONLY because commitlint isn't installed yet (next task). After Task 7, never use `--no-verify` again.

---

### Task 7: commitlint setup

**Files:**

- Create: `commitlint.config.ts`
- Modify: `package.json` (devDeps)

- [ ] **Step 1: Install commitlint**

Run: `pnpm add -D @commitlint/cli@^19 @commitlint/config-conventional@^19`

- [ ] **Step 2: Create `commitlint.config.ts`**

```ts
import type { UserConfig } from "@commitlint/types";

const config: UserConfig = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "perf",
        "test",
        "build",
        "ci",
        "chore",
        "revert",
      ],
    ],
    "subject-case": [2, "always", "lower-case"],
    "header-max-length": [2, "always", 100],
  },
};

export default config;
```

- [ ] **Step 3: Sanity test commitlint**

```bash
echo "feat: do a thing" | pnpm exec commitlint
echo "FEAT: bad case" | pnpm exec commitlint
```

Expected: first passes silently, second fails with subject-case error.

- [ ] **Step 4: Commit**

```bash
git add commitlint.config.ts package.json pnpm-lock.yaml
git commit -m "build(commitlint): add Conventional Commits enforcement"
```

The lefthook commit-msg hook will run commitlint on this commit message — it must pass.

---

### Task 8: Vitest base setup

**Files:**

- Create: `vitest.config.ts`
- Create: `src/lib/.gitkeep`
- Modify: `package.json` (devDeps)

- [ ] **Step 1: Install Vitest**

Run: `pnpm add -D vitest@^2`

- [ ] **Step 2: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    exclude: ["node_modules", ".next", "out", "e2e"],
    globals: false,
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
});
```

- [ ] **Step 3: Create placeholder dir**

```bash
mkdir -p src/lib && touch src/lib/.gitkeep
```

- [ ] **Step 4: Verify**

Run: `pnpm test`
Expected: `No test files found` (exit 0 in Vitest 2 with `--passWithNoTests`, or non-zero — see step 4a).

- [ ] **Step 4a: If Vitest exits non-zero on no tests**

Add `passWithNoTests: true` to `test` block of `vitest.config.ts`. Re-run `pnpm test` — should pass.

- [ ] **Step 5: Commit**

```bash
git add vitest.config.ts src/lib/.gitkeep package.json pnpm-lock.yaml
git commit -m "build(test): add Vitest 2 base setup"
```

---

### Task 9: Playwright + axe setup

**Files:**

- Create: `playwright.config.ts`
- Create: `e2e/.gitkeep`
- Modify: `.gitignore`
- Modify: `package.json` (devDeps)

- [ ] **Step 1: Install Playwright + axe**

Run: `pnpm add -D @playwright/test@^1 @axe-core/playwright@^4`

- [ ] **Step 2: Install Chromium browser**

Run: `pnpm exec playwright install --with-deps chromium`
Expected: Chromium downloads (may take 1-2 minutes).

- [ ] **Step 3: Create `playwright.config.ts`**

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env["CI"],
  retries: process.env["CI"] ? 2 : 0,
  workers: process.env["CI"] ? 1 : undefined,
  reporter: process.env["CI"] ? "github" : "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  webServer: {
    command: "pnpm exec next start -p 3000",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env["CI"],
    timeout: 120_000,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
```

Note: tests run against the **built + started** app (`next start`), not `next dev`. CI must build first.

- [ ] **Step 4: Create empty `e2e/.gitkeep`**

```bash
mkdir -p e2e && touch e2e/.gitkeep
```

- [ ] **Step 5: Update `.gitignore`**

Append to existing `.gitignore`:

```
# playwright
/playwright-report/
/test-results/
/.playwright/
```

- [ ] **Step 6: Commit**

```bash
git add playwright.config.ts e2e/.gitkeep .gitignore package.json pnpm-lock.yaml
git commit -m "build(e2e): add Playwright + axe-core for smoke tests"
```

The actual smoke test (`e2e/smoke.spec.ts`) is written after `[locale]` routing exists — see Task 16.

---

### Task 10: Knip config

**Files:**

- Create: `knip.config.ts`
- Modify: `package.json` (devDep)

- [ ] **Step 1: Install Knip**

Run: `pnpm add -D knip@^5`

- [ ] **Step 2: Create `knip.config.ts`**

```ts
import type { KnipConfig } from "knip";

const config: KnipConfig = {
  entry: [
    "src/app/**/page.tsx",
    "src/app/**/layout.tsx",
    "src/app/**/route.ts",
    "src/app/**/not-found.tsx",
    "src/app/**/error.tsx",
    "src/middleware.ts",
    "next.config.ts",
    "playwright.config.ts",
    "vitest.config.ts",
    "eslint.config.ts",
    "commitlint.config.ts",
    "lefthook.yml",
    "e2e/**/*.spec.ts",
  ],
  project: ["src/**/*.{ts,tsx}", "!src/**/*.{test,spec}.{ts,tsx}"],
  ignore: ["next-env.d.ts", "src/**/*.d.ts"],
  ignoreDependencies: ["prettier-plugin-tailwindcss"],
};

export default config;
```

- [ ] **Step 3: Verify**

Run: `pnpm knip`
Expected: PASS or report only known/expected items. Current minimal source likely produces zero issues.

- [ ] **Step 4: Commit**

```bash
git add knip.config.ts package.json pnpm-lock.yaml
git commit -m "build(knip): add unused-export detection"
```

---

### Task 11: dependency-cruiser config

**Files:**

- Create: `.dependency-cruiser.cjs`
- Modify: `package.json` (devDep)

- [ ] **Step 1: Install dependency-cruiser**

Run: `pnpm add -D dependency-cruiser@^16`

- [ ] **Step 2: Create `.dependency-cruiser.cjs`**

```js
/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "no-circular",
      severity: "error",
      from: {},
      to: { circular: true },
    },
    {
      name: "no-feature-imports-from-app",
      comment: "features/ must not import from app/. Routes compose features, not the reverse.",
      severity: "error",
      from: { path: "^src/features" },
      to: { path: "^src/app" },
    },
    {
      name: "no-cross-feature-imports",
      comment: "Features should not import each other. Move shared code to lib/ or components/.",
      severity: "error",
      from: { path: "^src/features/([^/]+)/" },
      to: { path: "^src/features/(?!\\1/)" },
    },
    {
      name: "ui-pure",
      comment: "components/ui/ primitives must not depend on features.",
      severity: "error",
      from: { path: "^src/components/ui/" },
      to: { path: "^src/features/" },
    },
    {
      name: "no-orphans",
      comment: "Unreachable file. Either delete it or import it from somewhere.",
      severity: "warn",
      from: {
        orphan: true,
        pathNot: [
          "(^|/)\\.[^/]+\\.(js|cjs|mjs|ts|json)$",
          "\\.d\\.ts$",
          "(^|/)next-env\\.d\\.ts$",
          "(^|/)\\.gitkeep$",
        ],
      },
      to: {},
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    tsConfig: { fileName: "tsconfig.json" },
    enhancedResolveOptions: {
      exportsFields: ["exports"],
      conditionNames: ["import", "require", "node", "default"],
    },
  },
};
```

- [ ] **Step 3: Verify**

Run: `pnpm depcruise`
Expected: PASS (no source to violate rules yet).

- [ ] **Step 4: Commit**

```bash
git add .dependency-cruiser.cjs package.json pnpm-lock.yaml
git commit -m "build(deps): add dependency-cruiser architecture rules"
```

---

### Task 12: Install next-intl + zod + plugin

**Files:**

- Modify: `package.json`
- Modify: `next.config.ts`

- [ ] **Step 1: Install**

Run: `pnpm add next-intl@^3 zod@^3`

(Both are runtime deps — `next-intl` ships server + client code, `zod` is used in content validation.)

- [ ] **Step 2: Update `next.config.ts`**

Replace contents with:

```ts
import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default withNextIntl(nextConfig);
```

- [ ] **Step 3: Verify build still works (will fail until Task 13 — that's expected)**

Run: `pnpm build`
Expected: FAIL with `Cannot find module './src/i18n/request.ts'`. That's correct — we wire it in Task 13.

- [ ] **Step 4: Commit**

```bash
git add next.config.ts package.json pnpm-lock.yaml
git commit -m "feat(i18n): install next-intl and zod, wire next.config.ts plugin"
```

The repo is intentionally in a broken-build state for one commit. Task 13 fixes it.

---

### Task 13: i18n routing/request/navigation

**Files:**

- Create: `src/i18n/routing.ts`
- Create: `src/i18n/request.ts`
- Create: `src/i18n/navigation.ts`

- [ ] **Step 1: Create `src/i18n/routing.ts`**

```ts
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pl", "en"] as const,
  defaultLocale: "pl",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
```

- [ ] **Step 2: Create `src/i18n/request.ts`**

```ts
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const messages = (await import(`./messages/${locale}.json`)) as {
    default: Record<string, unknown>;
  };
  return { locale, messages: messages.default };
});
```

- [ ] **Step 3: Create `src/i18n/navigation.ts`**

```ts
import { createNavigation } from "next-intl/navigation";

import { routing } from "./routing";

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
```

- [ ] **Step 4: Verify typecheck**

Run: `pnpm typecheck`
Expected: PASS. (Build still fails — missing `messages/` files, fixed in Task 14.)

- [ ] **Step 5: Commit**

```bash
git add src/i18n/routing.ts src/i18n/request.ts src/i18n/navigation.ts
git commit -m "feat(i18n): add routing, request loader, and navigation helpers"
```

---

### Task 14: Messages + i18n.d.ts type augmentation

**Files:**

- Create: `src/i18n/messages/pl.json`
- Create: `src/i18n/messages/en.json`
- Create: `src/types/i18n.d.ts`

- [ ] **Step 1: Create `src/i18n/messages/en.json`** (source of truth for types)

```json
{
  "meta": {
    "site-title": "Aleksander Bołtryk",
    "site-description": "Personal portfolio. Currently under construction."
  },
  "home": {
    "under-construction": "Under construction."
  }
}
```

- [ ] **Step 2: Create `src/i18n/messages/pl.json`** (same shape, PL values)

```json
{
  "meta": {
    "site-title": "Aleksander Bołtryk",
    "site-description": "Strona osobista. W trakcie budowy."
  },
  "home": {
    "under-construction": "W trakcie budowy."
  }
}
```

- [ ] **Step 3: Create `src/types/i18n.d.ts`**

```ts
import type messages from "../i18n/messages/en.json";

type Messages = typeof messages;

declare global {
  interface IntlMessages extends Messages {}
}

export {};
```

- [ ] **Step 4: Verify typecheck**

Run: `pnpm typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/i18n/messages/pl.json src/i18n/messages/en.json src/types/i18n.d.ts
git commit -m "feat(i18n): add PL/EN message dictionaries and typed IntlMessages"
```

---

### Task 15: middleware.ts

**Files:**

- Create: `src/middleware.ts`

- [ ] **Step 1: Create `src/middleware.ts`**

```ts
import createMiddleware from "next-intl/middleware";

import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
```

Note: with `output: "export"` on GH Pages, the middleware is dev-only. On Vercel after migration it activates at request time.

- [ ] **Step 2: Verify typecheck**

Run: `pnpm typecheck`
Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add src/middleware.ts
git commit -m "feat(i18n): add next-intl middleware for locale routing"
```

---

### Task 16: Migrate `src/app` → `src/app/[locale]`

**Files:**

- Modify: `src/app/layout.tsx` (root, minimal)
- Create: `src/app/[locale]/layout.tsx`
- Create: `src/app/[locale]/page.tsx`
- Delete: `src/app/page.tsx`
- Create: `e2e/smoke.spec.ts`
- Modify: `src/app/globals.css` (keep as-is, just verify still imported)

- [ ] **Step 1: Replace `src/app/layout.tsx`** (root layout — minimal, no `<html>`)

Per Next.js App Router with i18n, the root layout still needs `<html>` + `<body>`. Since `[locale]` is the only child, set `lang` at the locale layout level via `params`.

Replace contents with:

```tsx
import "./globals.css";

import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
```

This is intentionally pass-through. The locale-aware `<html>` is rendered in `[locale]/layout.tsx`.

Wait — Next.js requires `<html>` and `<body>` in the root `app/layout.tsx`. Use this pattern instead:

```tsx
import "./globals.css";

import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
```

This actually does NOT satisfy Next.js. Use **Step 1 (revised)**:

- [ ] **Step 1 (revised): Replace `src/app/layout.tsx`**

```tsx
import type { ReactNode } from "react";

import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
```

AND add `notFound()` handling — Next 16 with App-Router + next-intl `[locale]` pattern keeps `<html>` inside `[locale]/layout.tsx`. We need a `src/app/not-found.tsx` for non-locale paths. See Step 6 below.

- [ ] **Step 2: Create `src/app/[locale]/layout.tsx`**

```tsx
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { routing } from "@/i18n/routing";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("site-title"),
    description: t("site-description"),
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  return (
    <html lang={locale} className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Create `src/app/[locale]/page.tsx`**

```tsx
import { setRequestLocale, getTranslations } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <p className="text-lg text-gray-500">{t("under-construction")}</p>
    </main>
  );
}
```

- [ ] **Step 4: Delete `src/app/page.tsx`**

```bash
git rm src/app/page.tsx
```

- [ ] **Step 5: Create `e2e/smoke.spec.ts`**

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/", "/en/"];

for (const route of routes) {
  test.describe(`route ${route}`, () => {
    test("returns 200, has a non-empty title, and has zero axe violations", async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);

      await expect(page).toHaveTitle(/.+/);

      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  });
}
```

- [ ] **Step 6: Verify build**

Run: `pnpm build`
Expected: SUCCESS. Output should include:

- `out/index.html` (PL home, default locale, no prefix)
- `out/en/index.html` (EN home)

Verify:

```bash
ls out/index.html out/en/index.html
```

- [ ] **Step 7: Verify e2e**

Run: `pnpm test:e2e`
Expected: 2 tests pass (`/` and `/en/`). If axe finds violations on the minimal page (e.g. missing `<h1>`), fix by adding to `page.tsx`:

Change `<p>` to `<h1>` with the same class. Re-run.

Updated `src/app/[locale]/page.tsx` heading:

```tsx
<h1 className="text-lg text-gray-500">{t("under-construction")}</h1>
```

- [ ] **Step 8: Commit**

```bash
git add src/app/ e2e/smoke.spec.ts
git commit -m "feat(i18n): migrate routes to [locale] segment with PL/EN"
```

---

### Task 17: i18n key parity test

**Files:**

- Create: `src/i18n/key-parity.test.ts`

- [ ] **Step 1: Create `src/i18n/key-parity.test.ts`**

```ts
import { describe, it, expect } from "vitest";

import en from "./messages/en.json";
import pl from "./messages/pl.json";

function extractKeyTree(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") return [];
  const obj = value as Record<string, unknown>;
  return Object.entries(obj).flatMap(([key, child]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (child !== null && typeof child === "object" && !Array.isArray(child)) {
      return extractKeyTree(child, path);
    }
    return [path];
  });
}

describe("i18n message dictionaries", () => {
  it("pl.json and en.json have identical key structure", () => {
    const enKeys = extractKeyTree(en).sort();
    const plKeys = extractKeyTree(pl).sort();
    expect(plKeys).toEqual(enKeys);
  });
});
```

- [ ] **Step 2: Run and verify pass**

Run: `pnpm test`
Expected: 1 test passes.

- [ ] **Step 3: Sanity — temporarily break parity**

Add a key to `en.json` only (e.g., `"home": { "under-construction": "...", "extra": "x" }`).
Run: `pnpm test`
Expected: FAIL with array mismatch.
Revert the change. Re-run. Expect PASS.

- [ ] **Step 4: Commit**

```bash
git add src/i18n/key-parity.test.ts
git commit -m "test(i18n): assert pl.json and en.json key parity"
```

---

### Task 18: Content zod schemas

**Files:**

- Create: `src/types/content.ts`
- Create: `src/content/.gitkeep`
- Create: `src/components/.gitkeep`
- Create: `src/features/.gitkeep`

- [ ] **Step 1: Create `src/types/content.ts`**

```ts
import { z } from "zod";

export const ProjectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/, "kebab-case slug only"),
  nameKey: z.string().min(1),
  descriptionKey: z.string().min(1),
  techStack: z.array(z.string().min(1)).nonempty(),
  imageUrl: z.string().regex(/^\/images\/.+/, "must live under /images/"),
  link: z.string().url().optional(),
  type: z.enum(["personal", "client", "open-source"]),
});
export type Project = z.infer<typeof ProjectSchema>;

export const ServiceSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  nameKey: z.string().min(1),
  descriptionKey: z.string().min(1),
  iconName: z.string().min(1).optional(),
});
export type Service = z.infer<typeof ServiceSchema>;

export const SkillSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  labelKey: z.string().min(1),
  category: z.enum(["language", "framework", "tool", "platform"]),
});
export type Skill = z.infer<typeof SkillSchema>;

export const SocialLinkSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  labelKey: z.string().min(1),
  url: z.string().url(),
  iconName: z.string().min(1),
});
export type SocialLink = z.infer<typeof SocialLinkSchema>;
```

- [ ] **Step 2: Create placeholder dirs**

```bash
mkdir -p src/content src/components src/features
touch src/content/.gitkeep src/components/.gitkeep src/features/.gitkeep
```

- [ ] **Step 3: Verify typecheck**

Run: `pnpm typecheck`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/types/content.ts src/content/.gitkeep src/components/.gitkeep src/features/.gitkeep
git commit -m "feat(content): add zod schemas for Project, Service, Skill, SocialLink"
```

---

### Task 19: CI workflow

**Files:**

- Create: `.github/workflows/ci.yml`

- [ ] **Step 1: Create `.github/workflows/ci.yml`**

```yaml
name: CI

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  install:
    runs-on: ubuntu-latest
    outputs:
      pnpm-store: ${{ steps.pnpm-cache.outputs.STORE_PATH }}
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile

  lint:
    needs: install
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm format:check
      - run: pnpm knip
      - run: pnpm depcruise

  typecheck:
    needs: install
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm typecheck

  test:
    needs: install
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm test

  build-and-e2e:
    needs: [lint, typecheck, test]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec playwright install --with-deps chromium
      - run: pnpm build
      - run: pnpm test:e2e

  commitlint:
    if: github.event_name == 'pull_request'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec commitlint --from origin/main --to HEAD --verbose
      - uses: wagoid/commitlint-github-action@v6
```

- [ ] **Step 2: Commit**

```bash
git add .github/workflows/ci.yml
git commit -m "ci: add lint, typecheck, test, build, e2e, commitlint workflow"
```

After push, branch protection on `main` should require these checks. That's a one-time GitHub UI setting — flag to user in Task 31.

---

### Task 20: Renovate config

**Files:**

- Create: `.renovaterc.json`

- [ ] **Step 1: Create `.renovaterc.json`**

```json
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": ["config:recommended", ":semanticCommits"],
  "schedule": ["before 6am on monday"],
  "timezone": "Europe/Warsaw",
  "labels": ["deps"],
  "prHourlyLimit": 4,
  "packageRules": [
    {
      "matchUpdateTypes": ["patch", "pin", "digest"],
      "automerge": true
    },
    {
      "matchUpdateTypes": ["minor"],
      "matchDepTypes": ["devDependencies"],
      "automerge": true
    },
    {
      "groupName": "eslint",
      "matchPackagePatterns": ["^eslint", "^@typescript-eslint", "^typescript-eslint$"]
    },
    {
      "groupName": "next.js",
      "matchPackagePatterns": ["^next$", "^eslint-config-next$", "^@next/"]
    },
    {
      "groupName": "test tooling",
      "matchPackagePatterns": ["^vitest", "^@vitest", "^@playwright", "^@axe-core"]
    }
  ],
  "lockFileMaintenance": { "enabled": true, "schedule": ["before 6am on monday"] }
}
```

- [ ] **Step 2: Commit**

```bash
git add .renovaterc.json
git commit -m "ci(renovate): add Renovate config with grouped updates and patch automerge"
```

Renovate dashboard PR appears after first push to `main` (requires Renovate app to be installed on the repo — flag in Task 31).

---

### Task 21: PR template

**Files:**

- Create: `.github/pull_request_template.md`

- [ ] **Step 1: Create `.github/pull_request_template.md`**

```md
## Summary

<!-- 1-3 sentences: what changes, why now. -->

## Changes

-

## Agent checklist

- [ ] CI green (lint, typecheck, test, build, e2e, commitlint)
- [ ] `docs/conventions/` updated if a convention changed
- [ ] `docs/adr/` entry added if a new dependency, framework, or convention was introduced
- [ ] `pl.json` and `en.json` both updated for any new user-facing string
- [ ] Tests added for new logic in `src/lib/**`
- [ ] No inline JSX strings introduced (all visible text via `t()`)
- [ ] No new barrel `index.ts` exports
- [ ] No new default exports outside `src/app/**` and config files
```

- [ ] **Step 2: Commit**

```bash
git add .github/pull_request_template.md
git commit -m "ci(github): add PR template with agent checklist"
```

---

### Task 22: AGENTS.md

**Files:**

- Create: `AGENTS.md`

- [ ] **Step 1: Create `AGENTS.md`**

```md
# AGENTS.md

Canonical agent contract for `boltryk_app` (https://boltryk.com). All AI coding agents and human contributors must read this file before editing the repository.

Supported agents: Claude Code (via `CLAUDE.md` shim), OpenAI Codex CLI, Aider, Windsurf, Sourcegraph Amp (read this file natively). Cursor and GitHub Copilot are not currently shimmed — add a thin import file if your workflow needs them.

## Project

Personal portfolio site for Aleksander Bołtryk, freelance software engineer. Deployed as a static export to GitHub Pages at https://boltryk.com via `.github/workflows/deploy.yml`. Future plan: migrate to Vercel when the first dynamic feature is needed — write all code so this migration is a config change, not a refactor.

## Stack

|                           | Version                                          |
| ------------------------- | ------------------------------------------------ |
| Node                      | 22 LTS (pinned via `.nvmrc` and `engines`)       |
| pnpm                      | 9.15.x (pinned via `packageManager` + Corepack)  |
| Next.js                   | 16 (App Router, `output: "export"`)              |
| React                     | 19                                               |
| TypeScript                | 5.9, strict + `noUncheckedIndexedAccess`         |
| Tailwind                  | 4                                                |
| next-intl                 | 3 (PL default + EN, `localePrefix: "as-needed"`) |
| ESLint                    | 9 flat config                                    |
| Prettier                  | 3 + `prettier-plugin-tailwindcss`                |
| Vitest                    | 2 (unit)                                         |
| Playwright                | 1 + `@axe-core/playwright` (e2e smoke + a11y)    |
| lefthook                  | latest (pre-commit + commit-msg)                 |
| Knip + dependency-cruiser | latest (quality guards)                          |
| Renovate                  | hosted (dependency updates)                      |

## Commands

| Purpose                    | Command             |
| -------------------------- | ------------------- |
| Install deps               | `pnpm install`      |
| Dev server                 | `pnpm dev`          |
| Production build           | `pnpm build`        |
| Production serve (locally) | `pnpm start`        |
| Lint                       | `pnpm lint`         |
| Lint + auto-fix            | `pnpm lint:fix`     |
| Format check               | `pnpm format:check` |
| Format write               | `pnpm format`       |
| Typecheck                  | `pnpm typecheck`    |
| Unit tests                 | `pnpm test`         |
| Unit tests (watch)         | `pnpm test:watch`   |
| E2E smoke + axe            | `pnpm test:e2e`     |
| Unused code check          | `pnpm knip`         |
| Architecture deps check    | `pnpm depcruise`    |
| Full CI suite locally      | `pnpm ci`           |

## Conventions (one rule each, link → deep dive)

- **Commits**: Conventional Commits, English, lowercase subject, no `Co-Authored-By` trailer. See [docs/conventions/commits.md](docs/conventions/commits.md).
- **Naming**: kebab-case filenames, PascalCase component files only, named exports on components, hooks `use-thing.ts` / `useThing`. See [docs/conventions/naming.md](docs/conventions/naming.md).
- **File organization**: feature folders under `src/features/`, UI primitives in `src/components/ui/`, framework-agnostic utils in `src/lib/`, no barrel `index.ts` exports. See [docs/conventions/file-organization.md](docs/conventions/file-organization.md).
- **Code style**: TS strict, no default exports on components, ESLint flat config is law. See [docs/conventions/code-style.md](docs/conventions/code-style.md).
- **i18n**: every user-visible string lives in `src/i18n/messages/{pl,en}.json`. No inline JSX strings. Keys English, kebab-case segments. See [docs/conventions/i18n.md](docs/conventions/i18n.md).
- **Testing**: Vitest for `src/lib/**`, Playwright + axe for smoke routes, no component tests, no coverage thresholds. See [docs/conventions/testing.md](docs/conventions/testing.md).
- **Documentation**: JSDoc on public exports of `src/lib/**`, convention docs updated in the same PR as the convention change, ADRs for new dependencies and architectural decisions. See [docs/conventions/documentation.md](docs/conventions/documentation.md).
- **Dependencies**: new production deps require an ADR. Renovate handles updates. See [docs/conventions/dependencies.md](docs/conventions/dependencies.md).
- **Workflow**: trunk-based, PR required (even solo), squash merge, branch protection on `main`. See [docs/conventions/workflow.md](docs/conventions/workflow.md).

## Do nots

| ❌ Don't                                       | Why                                                                                                                                               |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Use `git commit --no-verify`                   | Bypasses lefthook commit-msg / commit checks — the rules exist for a reason.                                                                      |
| Add `Co-Authored-By: Claude ...` to commits    | Explicitly removed by user.                                                                                                                       |
| Put inline strings in JSX (`<h1>Welcome</h1>`) | Use `t("home.welcome")` from `useTranslations()` / `getTranslations()`. Lint catches this.                                                        |
| Add new keys to `en.json` only                 | Both `pl.json` and `en.json` must stay in lockstep. The `key-parity.test.ts` Vitest test will fail otherwise.                                     |
| Use default exports on components              | Default exports drift on rename. Use named exports. Exceptions: Next.js route files (`page.tsx`, `layout.tsx`, etc.) — required by the framework. |
| Create barrel `index.ts` re-exports            | Kills tree-shaking and slows `tsserver`. Import from the canonical file.                                                                          |
| Add a production `dependency` without an ADR   | New runtime deps must have a recorded reason in `docs/adr/`.                                                                                      |
| Hand-edit `pnpm-lock.yaml`                     | Always change via `pnpm` commands.                                                                                                                |
| Create new CSS files                           | Tailwind utility classes only. `src/app/globals.css` is the single global.                                                                        |
| Add a new top-level path alias                 | `@/*` is the only alias. Multiple aliases add tax for no gain.                                                                                    |
| Translate URL paths                            | Both PL and EN share the same URLs. PL `/projects/`, EN `/en/projects/` — never `/projekty/`.                                                     |

## References

- Spec: [`docs/superpowers/specs/2026-05-15-ai-first-conventions-design.md`](docs/superpowers/specs/2026-05-15-ai-first-conventions-design.md)
- Implementation plan: [`docs/superpowers/plans/2026-05-15-ai-first-conventions-plan.md`](docs/superpowers/plans/2026-05-15-ai-first-conventions-plan.md)
- ADRs: [`docs/adr/`](docs/adr/)
- Convention index: [`docs/conventions/index.md`](docs/conventions/index.md)
- Next.js App Router docs: https://nextjs.org/docs/app
- next-intl docs: https://next-intl.dev/
- ESLint flat config docs: https://eslint.org/docs/latest/use/configure/configuration-files
```

- [ ] **Step 2: Commit**

```bash
git add AGENTS.md
git commit -m "docs(agents): add canonical AGENTS.md contract"
```

---

### Task 23: CLAUDE.md shim

**Files:**

- Create: `CLAUDE.md`

- [ ] **Step 1: Create `CLAUDE.md`**

```md
# CLAUDE.md

This file is read by Claude Code. The canonical agent contract is `AGENTS.md` — read it first.

@./AGENTS.md

## Claude Code specific overrides

- **Never use `git commit --no-verify`.** The lefthook hooks must run on every commit. If a hook fails, fix the underlying issue.
- **Never add `Co-Authored-By: Claude ...` trailer to commits.** The user has removed it from history before. Plain commit body only.
- **All commits, PRs, code, comments, documentation, file names are in English.** Conversation with the user is in Polish; that's separate.
- **For plans and specs use `docs/superpowers/`.** Plans go to `docs/superpowers/plans/YYYY-MM-DD-<slug>.md`, specs go to `docs/superpowers/specs/YYYY-MM-DD-<slug>-design.md`.
- **When invoking the brainstorming or writing-plans skills**, save outputs into `docs/superpowers/` per above.
- **Memory location**: `/Users/aleksanderb/.claude/projects/-Users-aleksanderb-workspace-boltryk-app/memory/` already contains baseline memories. Read `MEMORY.md` for the index before assuming context.
```

- [ ] **Step 2: Commit**

```bash
git add CLAUDE.md
git commit -m "docs(agents): add CLAUDE.md shim with Claude Code specifics"
```

---

### Task 24: docs/conventions/ — index, commits, naming

**Files:**

- Create: `docs/conventions/index.md`
- Create: `docs/conventions/commits.md`
- Create: `docs/conventions/naming.md`

- [ ] **Step 1: Create `docs/conventions/index.md`**

```md
# Conventions

Deep-dive rulebooks for each area of the codebase. Start with `AGENTS.md` for the overview — descend here only when you need details.

| Area                                             | Doc                                          |
| ------------------------------------------------ | -------------------------------------------- |
| Commits & PR titles                              | [commits.md](commits.md)                     |
| Naming (files, components, hooks, vars)          | [naming.md](naming.md)                       |
| File organization & path aliases                 | [file-organization.md](file-organization.md) |
| Code style (TS, ESLint, Prettier)                | [code-style.md](code-style.md)               |
| i18n (next-intl, dictionaries, keys)             | [i18n.md](i18n.md)                           |
| Testing (Vitest, Playwright, axe)                | [testing.md](testing.md)                     |
| Documentation (JSDoc, doc-in-sync, ADR triggers) | [documentation.md](documentation.md)         |
| Dependencies (ADR-required, Renovate)            | [dependencies.md](dependencies.md)           |
| Workflow (branches, PRs, reviews)                | [workflow.md](workflow.md)                   |
```

- [ ] **Step 2: Create `docs/conventions/commits.md`**

```md
# Commits

## Why

A consistent commit history is the canonical changelog. Conventional Commits also feed `commitlint`, Renovate's `semanticCommits`, and (future) `semantic-release`.

## Rules

1. Format: `<type>(<scope>)?: <subject>` — type required, scope optional.
2. Allowed types: `feat | fix | docs | style | refactor | perf | test | build | ci | chore | revert`.
3. Subject: imperative mood, lowercase, no trailing period, max 100 chars on the header line.
4. Body: optional, wrap at 100 chars, blank line between header and body.
5. Footer: `BREAKING CHANGE: <description>` or `Refs: #<issue>`.
6. **No `Co-Authored-By:` trailer.**
7. All commit messages are in English.

## Examples
```

feat(i18n): add PL/EN message dictionaries

Adds `src/i18n/messages/pl.json` and `en.json` plus the
`IntlMessages` type augmentation so `t()` autocompletes.

```

```

fix(home): translate hardcoded "Welcome" to t("home.welcome")

```

```

docs(adr): record decision to use next-intl over react-intl

Refs: #12

```

```

chore(deps): add zod for content schema validation

```

```

ci: cache pnpm store in CI jobs

```

## Enforcement
- Local: lefthook `commit-msg` hook → `commitlint`
- CI: `wagoid/commitlint-github-action` validates PR title (which becomes the squash-commit message)
- Both blockers — a bad commit is rejected before push and a bad PR title fails the CI job

## See also
- ADR: [`docs/adr/0001-record-architecture-decisions.md`](../adr/0001-record-architecture-decisions.md)
- External: https://www.conventionalcommits.org/
```

- [ ] **Step 3: Create `docs/conventions/naming.md`**

````md
# Naming

## Why

Predictable names mean predictable file locations and consistent agent output. Agents that drift on casing produce code review noise.

## Rules

### Files

- Default: `kebab-case.ts` (e.g., `format-date.ts`, `user-service.ts`).
- React components: `PascalCase.tsx` (e.g., `ProjectCard.tsx`).
- Tests: same case as source + `.test.ts(x)` (e.g., `format-date.test.ts`, `ProjectCard.test.tsx`).
- Hooks: `use-thing.ts`, function inside named `useThing`.

### Identifiers

- React components: `PascalCase`, named export only (no defaults except where the framework requires).
- Hooks: function starts with `use`, camelCase otherwise.
- Functions / variables: `camelCase`.
- Constants (compile-time literals only): `SCREAMING_SNAKE_CASE`.
- Types and interfaces: `PascalCase`, no `I` prefix on interfaces.
- Booleans: `is/has/should/can/will` prefix (`isLoading`, `hasError`).
- Event handlers: `handle<Event>` (`handleSubmit`), prop name `on<Event>` (`onSubmit`).
- Translation keys: dot-separated, kebab-case segments (`home.hero-title`).

## Examples

```ts
// ✅ Files
src / components / ui / Button.tsx;
src / lib / format - date.ts;
src / lib / use - debounced - value.ts;
src / lib / format - date.test.ts;

// ❌ Files
src / components / ui / button.tsx; // component must be PascalCase
src / lib / FormatDate.ts; // util must be kebab-case
src / lib / UseDebouncedValue.ts; // hook file must be use-thing.ts
```
````

```ts
// ✅ Identifiers
export function formatDate(value: Date): string { ... }
export const MAX_RETRIES = 3;
export function useDebouncedValue<T>(value: T, delay: number): T { ... }
export interface ProjectCardProps { project: Project }
export const ProjectCard = ({ project }: ProjectCardProps) => { ... };

// ❌ Identifiers
export const MaxRetries = 3;                       // constants are SCREAMING_SNAKE
export interface IProject { ... }                  // no I prefix
export default function ProjectCard() { ... }      // no default export on components
```

## Enforcement

- `eslint-plugin-unicorn/filename-case` — file casing (kebab + PascalCase override)
- `eslint-plugin-import-x/no-default-export` — no default exports outside route files
- `@typescript-eslint/naming-convention` (configured in flat config) — identifier casing

## See also

- [code-style.md](code-style.md)
- [file-organization.md](file-organization.md)

````

- [ ] **Step 4: Commit**

```bash
git add docs/conventions/index.md docs/conventions/commits.md docs/conventions/naming.md
git commit -m "docs(conventions): add index, commits, and naming rules"
````

---

### Task 25: docs/conventions/ — file-organization, code-style

**Files:**

- Create: `docs/conventions/file-organization.md`
- Create: `docs/conventions/code-style.md`

- [ ] **Step 1: Create `docs/conventions/file-organization.md`**

```md
# File organization

## Why

A predictable layout makes the codebase navigable for agents working with limited context. Co-locating things that change together reduces edit-drift across distant files.

## Layout
```

src/
├── app/ # Next.js routes ONLY (page.tsx, layout.tsx, route.ts, etc.)
│ └── [locale]/ # locale segment, defines per-locale layout
├── components/
│ ├── ui/ # primitives (Button, Card, Input)
│ └── layout/ # site-wide layout pieces (Header, Footer)
├── features/ # feature-scoped modules (each owns its sub-tree)
│ └── <feature>/ # components, hooks, types, helpers for that feature
├── lib/ # framework-agnostic utilities (no React, no Next imports)
├── content/ # typed content arrays (projects.ts, services.ts)
├── i18n/ # next-intl wiring + messages
├── types/ # cross-cutting types (i18n.d.ts, content.ts)
├── styles/ # Tailwind globals (if expanded beyond app/globals.css)
└── middleware.ts # next-intl middleware

````

## Rules
1. Routes ONLY live in `src/app/`. No business logic, no fetching glue — those go to `src/features/` or `src/lib/`.
2. UI primitives (no business knowledge) live in `src/components/ui/`. They MUST NOT import from `src/features/`.
3. Features under `src/features/<feature>/` own their components, hooks, types. They MUST NOT import each other — extract shared code to `src/lib/` or `src/components/`.
4. `src/lib/` is framework-agnostic. No React, no Next.js imports. Should be portable to any TS project.
5. Tests are colocated next to source: `format-date.ts` next to `format-date.test.ts`.
6. **No barrel `index.ts` files.** Import from the canonical file: `import { Button } from "@/components/ui/Button"`, not `from "@/components/ui"`.
7. Only one path alias: `@/*` → `src/*`. No `@components`, `@lib`, etc.

## Examples

```ts
// ✅ allowed imports
// In src/app/[locale]/page.tsx:
import { Hero } from "@/features/home/Hero";

// In src/features/home/Hero.tsx:
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/format-date";

// ❌ forbidden
// In src/components/ui/Button.tsx:
import { something } from "@/features/projects/SomeThing";   // ui must stay pure

// In src/features/home/Hero.tsx:
import { ProjectCard } from "@/features/projects/ProjectCard";   // cross-feature import

// Any file:
import { Button } from "@/components/ui";                    // no barrel
````

## Enforcement

- `dependency-cruiser` rules: `no-feature-imports-from-app`, `no-cross-feature-imports`, `ui-pure`, `no-orphans`, `no-circular`
- `eslint-plugin-import-x/no-self-import`
- Knip catches orphans (files never imported)

## See also

- [`.dependency-cruiser.cjs`](../../.dependency-cruiser.cjs)
- [naming.md](naming.md)

````

- [ ] **Step 2: Create `docs/conventions/code-style.md`**

```md
# Code style

## Why
A locked-down style eliminates an entire class of agent drift: formatting, import order, Tailwind class order, exhaustive switches. The strict TS flags catch bugs that would otherwise slip into production.

## TypeScript

Compiler flags (in `tsconfig.json`):
- `strict: true`
- `noUncheckedIndexedAccess: true` — `arr[i]` is `T | undefined`. Forces explicit handling.
- `noImplicitOverride: true` — must mark `override` on subclass methods.
- `exactOptionalPropertyTypes: true` — `{ x?: string }` is distinct from `{ x?: string | undefined }`.
- `noFallthroughCasesInSwitch: true`
- `verbatimModuleSyntax: true` — type-only imports must use `import type`.
- `isolatedModules: true`
- `moduleResolution: "bundler"`

## ESLint

The flat config in `eslint.config.ts` is law. Highlights:
- `typescript-eslint` strict-type-checked + stylistic-type-checked
- `import-x/no-default-export` — banned outside Next.js route files
- `import-x/order` with newlines between groups
- `import-x/no-cycle`
- `unicorn/filename-case` — kebab-case + PascalCase override
- `i18next/no-literal-string` — warn on inline JSX strings (post-migration: error)
- `jsdoc/require-jsdoc` — warn on missing JSDoc for public exports
- `prettier` config last to disable formatting conflicts

## Prettier

Config (`.prettierrc.json`):
- `singleQuote: false` (double quotes)
- `semi: true`
- `trailingComma: "all"`
- `printWidth: 100`
- `plugins: ["prettier-plugin-tailwindcss"]` — sorts Tailwind classes deterministically

## Examples

```ts
// ✅
import type { ReactNode } from "react";

import { Button } from "@/components/ui/Button";

export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-center rounded-lg bg-white p-4 shadow">
      {children}
    </div>
  );
}

// ❌
import { ReactNode } from 'react';        // missing `type`, wrong quote, no group separator
export default function card({ children }) {    // default export, no type, wrong casing
  return <div className="bg-white p-4 flex shadow rounded-lg items-center justify-center">{children}</div>;
}
````

## Enforcement

- `pnpm lint` runs ESLint
- `pnpm format:check` runs Prettier
- `pnpm typecheck` runs `tsc --noEmit`
- All three in CI; all are blocking
- lefthook auto-fixes Prettier + ESLint on `pre-commit`

## See also

- [`eslint.config.ts`](../../eslint.config.ts)
- [`.prettierrc.json`](../../.prettierrc.json)
- [`tsconfig.json`](../../tsconfig.json)

````

- [ ] **Step 3: Commit**

```bash
git add docs/conventions/file-organization.md docs/conventions/code-style.md
git commit -m "docs(conventions): add file organization and code style rules"
````

---

### Task 26: docs/conventions/ — i18n, testing

**Files:**

- Create: `docs/conventions/i18n.md`
- Create: `docs/conventions/testing.md`

- [ ] **Step 1: Create `docs/conventions/i18n.md`**

````md
# i18n

## Why

Every user-visible string lives in a dictionary so translating a copy change touches one location, not a dozen JSX files. Type-safe keys mean agents physically cannot ship a typo.

## Setup

- Library: `next-intl` 3.x
- Locales: `pl` (default), `en`
- Routing: `localePrefix: "as-needed"` → PL has no prefix (`/`, `/projects/`), EN uses `/en/` (`/en/`, `/en/projects/`)
- **Same URL structure for both locales** — no translated pathnames
- Dictionaries: `src/i18n/messages/{pl,en}.json`
- Source-of-truth for the type: `en.json` (TS messages stay in English)

## Rules

1. **No inline strings in JSX.** Every user-visible piece of text goes through `t()` or `getTranslations()`.
2. **Both `pl.json` and `en.json` must have identical key shapes.** Adding to one without the other breaks `key-parity.test.ts`.
3. **Keys are kebab-case dot-paths in English.** Example: `home.hero-title`, `projects.boltryk.description`.
4. **Server components use `getTranslations()`** (async). Client components use `useTranslations()` (hook).
5. **Layouts must call `setRequestLocale(locale)`** before reading translations, so Next.js can pre-render statically.
6. **Don't add translation values that contain HTML.** Use `t.rich()` with components or split into multiple keys.

## Adding a new string

1. Pick a key: `<area>.<thing>` (e.g., `about.cta-button`).
2. Add to **both** `en.json` and `pl.json` with the same path.
3. In a Server Component:
   ```tsx
   import { getTranslations } from "next-intl/server";
   const t = await getTranslations("about");
   return <button>{t("cta-button")}</button>;
   ```
````

4. In a Client Component:
   ```tsx
   "use client";
   import { useTranslations } from "next-intl";
   export function CtaButton() {
     const t = useTranslations("about");
     return <button>{t("cta-button")}</button>;
   }
   ```

## Static export caveat

The site builds with `output: "export"`, so `middleware.ts` runs only in `pnpm dev`. Locale detection in production happens via URL only — there is no `Accept-Language` header inspection. Build produces:

- `out/index.html` (PL home, default locale)
- `out/en/index.html` (EN home)
- `out/<route>/index.html` (PL each route)
- `out/en/<route>/index.html` (EN each route)

After the future Vercel migration, the middleware activates at runtime — same code, no changes needed.

## Examples

```tsx
// ✅
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };
export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  return <h1>{t("title")}</h1>;
}

// ❌
export default function AboutPage() {
  return <h1>About me</h1>; // inline string, no translation
}
```

```json
// ✅ en.json
{ "about": { "title": "About", "cta-button": "Get in touch" } }
// ✅ pl.json
{ "about": { "title": "O mnie", "cta-button": "Skontaktuj się" } }

// ❌ en.json
{ "about": { "title": "About", "cta-button": "Get in touch", "extra": "x" } }
// ❌ pl.json (missing `extra` → key parity fails)
{ "about": { "title": "O mnie", "cta-button": "Skontaktuj się" } }
```

## Enforcement

- `i18next/no-literal-string` (ESLint) — warns on inline JSX text
- `src/i18n/key-parity.test.ts` — fails CI on dictionary divergence
- `IntlMessages` type augmentation — `t("nonexistent.key")` is a TS error

## See also

- [`src/i18n/routing.ts`](../../src/i18n/routing.ts)
- [`src/i18n/request.ts`](../../src/i18n/request.ts)
- External: https://next-intl.dev/docs/getting-started/app-router

````

- [ ] **Step 2: Create `docs/conventions/testing.md`**

```md
# Testing

## Why
A small, targeted test suite gives confidence without ceremony. Coverage thresholds invite gaming; smoke + a11y on real routes catches the failures that matter.

## What we test

| Type | Tool | When |
|---|---|---|
| Pure utilities (`src/lib/**`) | Vitest | Always — TDD when adding logic |
| i18n dictionaries (key parity, loading) | Vitest | `key-parity.test.ts` runs in CI |
| Content schemas (`src/content/**`) | Vitest | One test that loads each content file and `.parse()`s all items |
| Routes (smoke: 200 + title + a11y) | Playwright + axe | `/`, `/en/`, and one test per top-level top-level route |
| Component behavior | — | Skipped. Display logic; visual regression covers this later if needed. |

## Conventions

1. Test files colocated next to source: `format-date.ts` ↔ `format-date.test.ts`.
2. Test names: `it("returns X when Y")` / `it("throws when Z")`. Imperative description of behavior, not the function name.
3. One assertion per intent. Multiple `expect` calls in one test are fine if they verify the same behavior.
4. No mocks unless absolutely necessary. Prefer fakes/stubs at the boundary.
5. **No coverage thresholds.** Test what matters; skip ceremony.
6. **TDD when implementing logic in `src/lib/**`.** Write the failing test first, then implement.

## Examples

```ts
// src/lib/format-date.test.ts
import { describe, it, expect } from "vitest";

import { formatDate } from "./format-date";

describe("formatDate", () => {
  it("returns YYYY-MM-DD for valid Date", () => {
    expect(formatDate(new Date("2026-05-15"))).toBe("2026-05-15");
  });
  it("throws on invalid Date", () => {
    expect(() => formatDate(new Date("nope"))).toThrow();
  });
});
````

```ts
// e2e/smoke.spec.ts already exists; add new routes here.
test.describe("route /projects", () => {
  test("returns 200, has title, zero axe violations", async ({ page }) => {
    const r = await page.goto("/projects/");
    expect(r?.status()).toBe(200);
    await expect(page).toHaveTitle(/.+/);
    const a = await new AxeBuilder({ page }).analyze();
    expect(a.violations).toEqual([]);
  });
});
```

## Running

- Unit: `pnpm test` (one-shot) or `pnpm test:watch`
- E2E: `pnpm build && pnpm test:e2e` (Playwright config starts `next start` after build)
- All: `pnpm ci`

## Enforcement

- CI runs `pnpm test` (unit) and `pnpm test:e2e` (after `pnpm build`). Both block merge.

## See also

- [`vitest.config.ts`](../../vitest.config.ts)
- [`playwright.config.ts`](../../playwright.config.ts)

````

- [ ] **Step 3: Commit**

```bash
git add docs/conventions/i18n.md docs/conventions/testing.md
git commit -m "docs(conventions): add i18n and testing rules"
````

---

### Task 27: docs/conventions/ — documentation, dependencies, workflow

**Files:**

- Create: `docs/conventions/documentation.md`
- Create: `docs/conventions/dependencies.md`
- Create: `docs/conventions/workflow.md`

- [ ] **Step 1: Create `docs/conventions/documentation.md`**

````md
# Documentation

## Why

Documentation that drifts from code is worse than no documentation — agents take stale guidance as truth and propagate the rot. The discipline is: docs change in the same commit as the code they describe.

## Layers

1. **Code-level JSDoc / TSDoc** — on every public export of `src/lib/**` and on non-trivial components.
2. **`docs/conventions/*.md`** — rules for how to write code in each area.
3. **`docs/adr/*.md`** — decisions and their context.
4. **`AGENTS.md`** + **`CLAUDE.md`** — the contract every agent reads first.
5. **`README.md`** — short, human-oriented overview (stack + commands + deploy link).
6. **`docs/superpowers/`** — specs and plans from the brainstorming/writing-plans flow.

## JSDoc rules

Required tags on public exports of `src/lib/**`:

- `@param` for each parameter
- `@returns` (unless `void`)
- `@example` when the function's name doesn't fully describe behavior
- `@throws` when the function can throw

Components and hooks don't require JSDoc (their props/return types ARE the contract).

## Examples

```ts
/**
 * Format a Date as ISO YYYY-MM-DD in UTC.
 *
 * @param date - a valid Date instance
 * @returns ISO date string
 * @throws {RangeError} when date is invalid
 * @example
 *   formatDate(new Date("2026-05-15")) // "2026-05-15"
 */
export function formatDate(date: Date): string { ... }
```
````

## Doc-in-sync rule

- Convention change → update `docs/conventions/<area>.md` in the **same PR** (PR template checklist enforces this socially)
- New dep → ADR in `docs/adr/` in the **same PR** as the `package.json` change
- Public API change → JSDoc update in the **same commit**

## When an ADR is required

| Change                                                                    | ADR required?                   |
| ------------------------------------------------------------------------- | ------------------------------- |
| New `dependency` (production)                                             | YES                             |
| New `devDependency` (toolchain, e.g., a new linter)                       | YES                             |
| New `devDependency` (minor utility)                                       | NO                              |
| Removed `dependency`                                                      | NO (one line in commit message) |
| Existing dep major version bump                                           | YES                             |
| New framework or major lib (e.g., switching from next-intl to react-intl) | YES                             |
| New convention (anything that becomes a rule)                             | YES                             |
| Bug fix                                                                   | NO                              |
| Refactor with no behavior change                                          | NO                              |

## Enforcement

- `jsdoc/require-jsdoc` — warn on missing JSDoc for public exports of `src/lib/**`
- PR template checklist (social enforcement for doc-in-sync)
- Reviewer (you, self-review)

## See also

- [`docs/adr/TEMPLATE.md`](../adr/TEMPLATE.md)
- [dependencies.md](dependencies.md)

````

- [ ] **Step 2: Create `docs/conventions/dependencies.md`**

```md
# Dependencies

## Why
Every dependency is a long-term cost: security patches, breaking changes, bundle size, supply-chain risk. ADR-gating production deps forces a conscious choice and leaves a paper trail.

## Rules

1. **New production `dependency` requires an ADR** in `docs/adr/`. The ADR must list at least one alternative considered and why it was rejected.
2. **New tooling `devDependency` (linter, test framework, hook runner) requires an ADR.**
3. Trivial `devDependencies` (one-off utilities, plugins for existing tools) don't require an ADR — mention in the commit message.
4. Removing a dep: no ADR. Mention in commit message: `chore(deps): remove <name>`.
5. Major version bumps: require an ADR or at least a note in the existing ADR for that dep.
6. Don't add a dep if you can implement the functionality in <50 lines of `src/lib/**` code.
7. **Never hand-edit `pnpm-lock.yaml`.** Always use `pnpm` commands.

## Commands

| Action | Command |
|---|---|
| Add prod dep | `pnpm add <name>` |
| Add dev dep | `pnpm add -D <name>` |
| Update dep | `pnpm update <name>` (or let Renovate do it) |
| Remove dep | `pnpm remove <name>` |

## Renovate

- Runs Monday mornings (Europe/Warsaw)
- Patch + pin + digest updates → automerge on green CI
- Minor devDependency updates → automerge on green CI
- Minor production deps → manual review
- Major updates → manual review
- Lockfile maintenance → weekly

Grouped updates: ESLint family, Next.js family, test tooling family.

## Knip

`pnpm knip` finds unused exports, files, and deps. Runs in CI on every PR. Warnings tolerated locally; errors on `main`.

## See also
- [`.renovaterc.json`](../../.renovaterc.json)
- [`knip.config.ts`](../../knip.config.ts)
- [documentation.md](documentation.md)
````

- [ ] **Step 3: Create `docs/conventions/workflow.md`**

```md
# Workflow

## Why

Trunk-based development with a required PR keeps `main` always-deployable and forces every change through CI. Solo developers benefit from the same discipline — Future You is the reviewer.

## Branch naming

`<type>/<slug>` where type is one of:

- `feat/` — new feature
- `fix/` — bug fix
- `docs/` — docs only
- `chore/` — toolchain, deps, config
- `refactor/` — no behavior change
- `test/` — tests only
- `ci/` — CI/CD changes
- `perf/` — perf improvements

Examples: `feat/projects-page`, `fix/i18n-key-parity`, `chore/deps-update-q2`.

## PR lifecycle

1. Push branch.
2. Open PR against `main`. **Title = the Conventional Commit** (commitlint validates).
3. Body uses `.github/pull_request_template.md` — fill the checklist.
4. CI runs: lint, typecheck, test, build, e2e, commitlint.
5. Self-review the diff.
6. Squash-merge after all green. Delete branch.

## Main branch protection (one-time GitHub setting)

- Require pull request before merging
- Require status checks to pass:
  - `lint`
  - `typecheck`
  - `test`
  - `build-and-e2e`
  - `commitlint`
- Require branches to be up to date before merging
- Require linear history
- Do NOT allow force pushes
- Do NOT allow deletions

## ADR + doc-in-sync inside the PR

If the PR adds a production dep, the PR MUST include the ADR in the same change.
If the PR changes a convention, the PR MUST include the updated `docs/conventions/<area>.md`.
PR template checklist surfaces both.

## See also

- [commits.md](commits.md)
- [documentation.md](documentation.md)
- [`.github/pull_request_template.md`](../../.github/pull_request_template.md)
```

- [ ] **Step 4: Commit**

```bash
git add docs/conventions/documentation.md docs/conventions/dependencies.md docs/conventions/workflow.md
git commit -m "docs(conventions): add documentation, dependencies, and workflow rules"
```

---

### Task 28: docs/adr/ — TEMPLATE + 0001 meta-ADR

**Files:**

- Create: `docs/adr/TEMPLATE.md`
- Create: `docs/adr/0001-record-architecture-decisions.md`

- [ ] **Step 1: Create `docs/adr/TEMPLATE.md`** (MADR 4.x)

```md
# NNNN. <Short title>

- Status: Proposed | Accepted | Superseded by [NNNN](./NNNN-...md)
- Date: YYYY-MM-DD
- Deciders: <names>

## Context and problem statement

<2-4 sentences: what's the situation, what's the question we need to answer.>

## Decision drivers

- <Driver 1>
- <Driver 2>

## Considered options

1. <Option A>
2. <Option B>
3. <Option C>

## Decision outcome

Chosen option: **<Option X>**, because <one-sentence justification>.

### Consequences

- Good: <positive consequence>
- Bad: <negative consequence / trade-off>

## Pros and cons of the options

### <Option A>

- ✅ <pro>
- ❌ <con>

### <Option B>

- ✅ <pro>
- ❌ <con>

## More information

<Links, references, related ADRs.>
```

- [ ] **Step 2: Create `docs/adr/0001-record-architecture-decisions.md`**

```md
# 0001. Record architecture decisions

- Status: Accepted
- Date: 2026-05-15
- Deciders: Aleksander Bołtryk

## Context and problem statement

We need a lightweight, durable way to capture significant decisions (new dependencies, architectural choices, convention shifts) so that future contributors — human or agent — can understand the why behind the code, not just the what.

## Decision drivers

- Decisions get forgotten; their rationales evaporate within months
- Agents benefit greatly from explicit reasoning when re-evaluating an area
- Solo developer context — Future Me is the only reviewer, so written rationale is the conversation

## Considered options

1. ADRs as MADR 4.x markdown in `docs/adr/`
2. Decisions captured only in commit messages
3. Decisions captured in `docs/conventions/` (mixed with rules)
4. No formal capture — rely on memory

## Decision outcome

Chosen option: **MADR 4.x markdown in `docs/adr/`**, because it's the de facto industry pattern, plays well with both human and agent reading, and is searchable from any agent that supports `Grep` / file search.

### Consequences

- Good: Every significant decision is traceable; new contributors orient quickly
- Good: Agents can read past ADRs to make consistent future decisions
- Bad: Slight ceremony — one new file per decision

## Pros and cons of the options

### MADR 4.x markdown

- ✅ Standard format; agents recognize structure
- ✅ Git-versioned; supersession is explicit
- ✅ Discoverable via filename pattern

### Commit messages only

- ✅ Zero overhead
- ❌ Hard to find later; conflated with implementation details

### Mixed into conventions

- ✅ Single docs tree
- ❌ Rules vs. rationale get muddled; conventions are present-tense rules, ADRs are historical decisions

### No formal capture

- ❌ Memory is unreliable; agents have none

## More information

- MADR project: https://adr.github.io/madr/
- Original Nygard post: https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions
```

- [ ] **Step 3: Commit**

```bash
git add docs/adr/TEMPLATE.md docs/adr/0001-record-architecture-decisions.md
git commit -m "docs(adr): add MADR template and 0001 meta-ADR"
```

---

### Task 29: docs/adr/ — 0002 through 0007

**Files:**

- Create: `docs/adr/0002-use-agents-md-as-canonical-contract.md`
- Create: `docs/adr/0003-pin-node-22-and-pnpm-9.md`
- Create: `docs/adr/0004-eslint-flat-config-over-biome.md`
- Create: `docs/adr/0005-lefthook-over-husky.md`
- Create: `docs/adr/0006-next-intl-with-as-needed-same-url.md`
- Create: `docs/adr/0007-typed-content-files-defer-mdx.md`

Each ADR follows the `TEMPLATE.md` shape — Context, Drivers, Options, Decision, Consequences, Pros/Cons.

- [ ] **Step 1: Create `docs/adr/0002-use-agents-md-as-canonical-contract.md`**

```md
# 0002. Use AGENTS.md as the canonical agent contract

- Status: Accepted
- Date: 2026-05-15
- Deciders: Aleksander Bołtryk

## Context and problem statement

Multiple AI coding agents (Claude Code, Codex CLI, Aider, Windsurf, Sourcegraph Amp, Cursor) each have their own preferred config file (CLAUDE.md, AGENTS.md, .cursor/rules, .windsurfrules). We need a single source of truth so a rule change updates everywhere.

## Decision drivers

- Multi-vendor agent support without rule drift
- Solo developer can't maintain 4+ parallel config files
- Future-proof against new agents adopting the de facto standard

## Considered options

1. AGENTS.md as canonical + thin shims for vendor-specific files
2. Per-vendor configs (CLAUDE.md is canonical, others copy)
3. One vendor only — Claude Code

## Decision outcome

Chosen option: **AGENTS.md canonical + thin shims**. CLAUDE.md imports `@./AGENTS.md` plus Claude-specific overrides. Codex / Aider / Windsurf read AGENTS.md natively.

### Consequences

- Good: One rule change updates all agents
- Good: AGENTS.md is becoming an industry standard (agents.md spec)
- Bad: Two files to maintain (AGENTS.md + CLAUDE.md) — but the shim is one line plus Claude overrides

## More information

- agents.md spec: https://agents.md
- Memory: `user-ai-first-dev`, `feedback-english-everywhere`
```

- [ ] **Step 2: Create `docs/adr/0003-pin-node-22-and-pnpm-9.md`**

```md
# 0003. Pin Node 22 LTS and pnpm 9.x

- Status: Accepted
- Date: 2026-05-15
- Deciders: Aleksander Bołtryk

## Context and problem statement

Node and pnpm versions vary across local machines and CI. Mismatched versions cause "works on my machine" bugs and confusing CI failures.

## Decision drivers

- Reproducibility between local and CI
- Stability — LTS over latest
- pnpm 10 requires `node:sqlite` (Node 22+ but breaks on some setups)

## Considered options

1. Node 22 LTS + pnpm 9.15.x
2. Node 24 (latest) + pnpm 10.x
3. No pinning — accept drift

## Decision outcome

Chosen option: **Node 22 LTS + pnpm 9.15.x**, pinned via `.nvmrc`, `engines.node`, and `packageManager` (Corepack-enabled).

### Consequences

- Good: Reproducible local + CI
- Good: LTS = long support window
- Bad: Manual `nvm use` if user has different default Node — mitigated by `engines` warning

## More information

- Node release schedule: https://nodejs.org/en/about/releases/
- Corepack: https://nodejs.org/api/corepack.html
```

- [ ] **Step 3: Create `docs/adr/0004-eslint-flat-config-over-biome.md`**

```md
# 0004. ESLint 9 flat config + Prettier over Biome

- Status: Accepted
- Date: 2026-05-15
- Deciders: Aleksander Bołtryk

## Context and problem statement

Biome (Rust-based, single binary) is faster and simpler than ESLint+Prettier. But as of early 2026 it lacks `prettier-plugin-tailwindcss` equivalent — Tailwind class sorting. Tailwind class order is one of the highest-leverage anti-drift levers for AI agents.

## Decision drivers

- Tailwind class order determinism (agent-drift prevention)
- Plugin ecosystem maturity
- Migration cost from default Next.js scaffold

## Considered options

1. ESLint 9 flat + Prettier 3 + `prettier-plugin-tailwindcss`
2. Biome only
3. Biome + Prettier (Biome lint, Prettier format) — duplicative

## Decision outcome

Chosen option: **ESLint 9 flat config + Prettier 3**. Reconsider Biome in 6-12 months if the Tailwind plugin gap closes.

### Consequences

- Good: Tailwind class sort is deterministic
- Good: Mature plugin ecosystem (next/typescript-eslint/import-x/unicorn/jsdoc/i18next)
- Bad: Slower than Biome, two tools to configure

## More information

- Biome: https://biomejs.dev/
- prettier-plugin-tailwindcss: https://github.com/tailwindlabs/prettier-plugin-tailwindcss
```

- [ ] **Step 4: Create `docs/adr/0005-lefthook-over-husky.md`**

```md
# 0005. lefthook over husky and simple-git-hooks

- Status: Accepted
- Date: 2026-05-15
- Deciders: Aleksander Bołtryk

## Context and problem statement

We need git hooks for: pre-commit lint+format, pre-commit typecheck, commit-msg commitlint. Options vary in speed and parallelism.

## Decision drivers

- Speed (hooks run on every commit)
- Parallel execution
- Minimal `node_modules` footprint
- Long-term maintainability

## Considered options

1. lefthook (Evil Martians, Go binary)
2. husky 9 (Node, single-script-per-hook)
3. simple-git-hooks (Node, minimal)

## Decision outcome

Chosen option: **lefthook**. Single Go binary, parallel commands, clean YAML config.

### Consequences

- Good: Fast, parallel hooks
- Good: Survives future monorepo split
- Bad: Adds a non-Node binary dep (mitigated — installed via npm package)

## More information

- lefthook: https://github.com/evilmartians/lefthook
```

- [ ] **Step 5: Create `docs/adr/0006-next-intl-with-as-needed-same-url.md`**

```md
# 0006. next-intl with `localePrefix: as-needed` and same-URL across locales

- Status: Accepted
- Date: 2026-05-15
- Deciders: Aleksander Bołtryk

## Context and problem statement

Site must support PL (primary) and EN (secondary). Need to decide: which i18n library, URL prefix strategy, whether to translate URLs.

## Decision drivers

- PL is the primary audience; clean PL URLs preferred
- Maintainability — translated URLs (`/projekty/` vs `/projects/`) double the pathnames config
- Static export compatibility (today's deploy target)
- Vercel readiness (future)

## Considered options

1. next-intl + `as-needed` + same URLs (PL: `/projects/`, EN: `/en/projects/`)
2. next-intl + `always` + translated URLs
3. next-i18next (Pages Router era — legacy)
4. react-intl / formatjs (heavier, less App-Router-ergonomic)

## Decision outcome

Chosen option: **next-intl + `as-needed` + same URLs**.

### Consequences

- Good: Clean PL URLs, single pathnames config
- Good: Static export works; Vercel-compatible without changes
- Good: Type-safe keys via `IntlMessages` augmentation
- Bad: PL URLs not localized (e.g., `/projects/` instead of `/projekty/`) — accepted trade-off

## More information

- next-intl docs: https://next-intl.dev/
```

- [ ] **Step 6: Create `docs/adr/0007-typed-content-files-defer-mdx.md`**

```md
# 0007. Typed TS content files with zod, defer MDX

- Status: Accepted
- Date: 2026-05-15
- Deciders: Aleksander Bołtryk

## Context and problem statement

Portfolio sections (projects, services, skills, contact links) need a storage format. Long-form articles / case studies are likely later.

## Decision drivers

- Type-safety from day one
- Runtime validation of content shape
- YAGNI — no MDX until rich content is actually needed
- Agent-friendly (a structured TS file is easy to edit deterministically)

## Considered options

1. TS files in `src/content/*.ts` + zod schemas in `src/types/content.ts`, MDX later
2. MDX from day one (`@next/mdx`)
3. JSON files (no rich types)
4. Headless CMS (Sanity, Contentful)

## Decision outcome

Chosen option: **TS files + zod + i18n keys for translatable strings**. MDX added in a future ADR when the first long-form article exists.

### Consequences

- Good: Full type-safety, autocomplete on content edits
- Good: Translatable strings live in i18n dictionary, not in content
- Good: Vitest test loads each file and `.parse()`s — runtime safety
- Bad: Body text limited to short keys (long-form would be ugly) — solved by introducing MDX later

## More information

- zod: https://zod.dev
- Memory: `project-vercel-migration-plan` (don't lock into static-only patterns)
```

- [ ] **Step 7: Commit**

```bash
git add docs/adr/0002-use-agents-md-as-canonical-contract.md docs/adr/0003-pin-node-22-and-pnpm-9.md docs/adr/0004-eslint-flat-config-over-biome.md docs/adr/0005-lefthook-over-husky.md docs/adr/0006-next-intl-with-as-needed-same-url.md docs/adr/0007-typed-content-files-defer-mdx.md
git commit -m "docs(adr): record 0002-0007 — agent contract, runtime pinning, lint, hooks, i18n, content"
```

---

### Task 30: docs/adr/ — 0008 through 0014

**Files:**

- Create: `docs/adr/0008-no-barrel-exports.md`
- Create: `docs/adr/0009-trunk-based-required-pr-squash-merge.md`
- Create: `docs/adr/0010-renovate-over-dependabot.md`
- Create: `docs/adr/0011-vitest-playwright-axe-no-coverage-thresholds.md`
- Create: `docs/adr/0012-dependency-cruiser-architecture-boundaries.md`
- Create: `docs/adr/0013-knip-for-unused-export-hygiene.md`
- Create: `docs/adr/0014-maximalist-setup-tradeoff.md`

- [ ] **Step 1: Create `docs/adr/0008-no-barrel-exports.md`**

```md
# 0008. No barrel `index.ts` re-exports

- Status: Accepted
- Date: 2026-05-15

## Context and problem statement

Barrel files (`index.ts` that re-exports a folder's contents) are a common pattern but break tree-shaking in bundlers, slow down `tsserver`, and obscure import paths during refactors.

## Considered options

1. No barrels — import from canonical files
2. Selective barrels (`components/ui/index.ts` only)
3. Barrels everywhere (default React pattern)

## Decision outcome

Chosen: **No barrels.** Always import from the canonical file: `import { Button } from "@/components/ui/Button"`.

### Consequences

- Good: Tree-shaking works; bundle stays lean
- Good: `tsserver` faster on large projects
- Good: Imports point to actual files — easier to navigate
- Bad: Slightly longer import paths

## Enforcement

`eslint-plugin-import-x/no-self-import` + manual review.

## More information

- Vercel + TS team have both publicly called out barrel files in 2024-2025
```

- [ ] **Step 2: Create `docs/adr/0009-trunk-based-required-pr-squash-merge.md`**

```md
# 0009. Trunk-based development with required PRs and squash merge

- Status: Accepted
- Date: 2026-05-15

## Context

Solo developer + AI agents. Need a workflow that forces every change through CI and keeps `main` always deployable.

## Decision outcome

Chosen: **Trunk-based — feature branches → PR → CI → squash merge to `main`.** Self-review and self-merge OK once CI is green. Branch protection requires the CI checks.

### Consequences

- Good: `main` always deployable
- Good: Every change touches CI before landing
- Good: Linear history via squash
- Bad: Slight overhead vs direct commits — accepted

## More information

- GitHub branch protection rules apply to `main`
```

- [ ] **Step 3: Create `docs/adr/0010-renovate-over-dependabot.md`**

```md
# 0010. Renovate over Dependabot

- Status: Accepted
- Date: 2026-05-15

## Context

Need automated dependency updates that don't drown the inbox in single-package PRs.

## Considered options

1. Renovate (Mend)
2. Dependabot (GitHub native)
3. No automation

## Decision outcome

Chosen: **Renovate.** Better grouping (ESLint family, Next.js family, test family), `lockFileMaintenance`, and automerge rules per update-type.

### Consequences

- Good: Fewer PRs, sane grouping
- Good: Automerge patch+minor on green CI
- Bad: External app must be installed on the repo (one-time setup)

## More information

- Renovate config: `.renovaterc.json`
```

- [ ] **Step 4: Create `docs/adr/0011-vitest-playwright-axe-no-coverage-thresholds.md`**

```md
# 0011. Vitest + Playwright + axe; no coverage thresholds

- Status: Accepted
- Date: 2026-05-15

## Context

Need a test stack that catches real failures without inviting coverage theater.

## Decision outcome

Chosen: **Vitest 2 for unit, Playwright + axe-core for e2e smoke + a11y, no coverage thresholds.**

### Consequences

- Good: Smoke + axe on real routes catches regressions that matter
- Good: Unit tests focus on `src/lib/**` where logic actually lives
- Bad: No "coverage %" badge for the README — accepted trade-off

## Why no coverage thresholds

Coverage thresholds incentivize gaming (testing trivial getters to hit %). The point of tests is confidence, not a number.
```

- [ ] **Step 5: Create `docs/adr/0012-dependency-cruiser-architecture-boundaries.md`**

```md
# 0012. dependency-cruiser for architecture boundaries

- Status: Accepted
- Date: 2026-05-15

## Context

Feature folders and the `app/` / `features/` / `components/ui/` / `lib/` layering only matter if cross-imports stay disciplined.

## Decision outcome

Chosen: **dependency-cruiser** with rules:

- No circular imports
- `features/` cannot import from `app/`
- Features cannot import each other
- `components/ui/` cannot import from `features/`

### Consequences

- Good: Architecture rot caught at PR time, not after months
- Good: Rules are documented in config (self-explaining)
- Bad: Occasional false-positive on legit-looking imports — fix the rule, not the workaround
```

- [ ] **Step 6: Create `docs/adr/0013-knip-for-unused-export-hygiene.md`**

```md
# 0013. Knip for unused export, file, and dep hygiene

- Status: Accepted
- Date: 2026-05-15

## Context

Dead code accumulates silently. Eventually agents start editing files no one imports.

## Decision outcome

Chosen: **Knip** runs in CI; warn locally, fail on `main` if anything's orphaned.

### Consequences

- Good: Repo stays lean
- Good: Catches forgotten files after a refactor
- Bad: Occasional false-positive on entry points — solved by Knip's `entry` config
```

- [ ] **Step 7: Create `docs/adr/0014-maximalist-setup-tradeoff.md`**

```md
# 0014. Maximalist setup before design phase

- Status: Accepted
- Date: 2026-05-15

## Context

Two-day setup before any visual design work. Trade-off: speed-to-first-pixel vs. consistency of every-agent-output thereafter.

## Decision outcome

Chosen: **Maximalist.** ~2 days upfront on conventions + tooling. Payoff: every subsequent agent-driven change ships in the same style without case-by-case review.

### Consequences

- Good: Every PR after this is a small delta against a consistent baseline
- Good: Portfolio quality showcased — the repo itself is part of the showcase
- Bad: Design work delayed by setup window — accepted

## Why not "Balanced" or "Lean"

Balanced was tempting (half a day of setup vs two), but the user explicitly prioritized agent-output consistency over time-to-first-pixel. Lean would have left rules as soft markdown that agents inconsistently apply.

## More information

- Spec: [`docs/superpowers/specs/2026-05-15-ai-first-conventions-design.md`](../superpowers/specs/2026-05-15-ai-first-conventions-design.md)
- Memory: `user-ai-first-dev`
```

- [ ] **Step 8: Commit**

```bash
git add docs/adr/0008-no-barrel-exports.md docs/adr/0009-trunk-based-required-pr-squash-merge.md docs/adr/0010-renovate-over-dependabot.md docs/adr/0011-vitest-playwright-axe-no-coverage-thresholds.md docs/adr/0012-dependency-cruiser-architecture-boundaries.md docs/adr/0013-knip-for-unused-export-hygiene.md docs/adr/0014-maximalist-setup-tradeoff.md
git commit -m "docs(adr): record 0008-0014 — barrels, workflow, deps, tests, arch, knip, scale"
```

---

### Task 31: End-to-end `pnpm ci` verification + push

**Files:** none new

- [ ] **Step 1: Run the full local CI suite**

Run: `pnpm ci`
Expected: every step PASSES — lint, format:check, typecheck, test, knip, depcruise, build, test:e2e.

If anything fails: stop, diagnose, fix, re-run. Do not move on with a failing CI suite.

- [ ] **Step 2: Verify `out/` structure after build**

```bash
ls out/index.html out/en/index.html out/CNAME out/.nojekyll
```

Expected: all four exist.

- [ ] **Step 3: Push the branch and open the PR**

Create a single feature branch from `main` for the entire convention setup work (or merge each task as its own PR — recommended if you want fine-grained review history; otherwise this is one large PR).

```bash
git push -u origin <branch-name>
```

Open the PR — fill the template. Verify CI on the PR runs and is green.

- [ ] **Step 4: One-time GitHub UI setup (flag to user)**

After the PR merges, the user must do these GitHub UI steps:

- **Settings → Branches → Branch protection rules**: add rule for `main`, require checks `lint`, `typecheck`, `test`, `build-and-e2e`, `commitlint`, require linear history, disable force pushes and deletions.
- **Settings → Integrations → Renovate**: install the Renovate app on the repo (link in `.renovaterc.json` docs).

- [ ] **Step 5: Verify production deploy**

After merge to `main`, the existing `deploy.yml` runs. Within ~3 minutes:

- Visit https://boltryk.com → loads "W trakcie budowy." (PL default)
- Visit https://boltryk.com/en/ → loads "Under construction." (EN)

- [ ] **Step 6: Final commit (if any leftover)**

If anything was tweaked during verification:

```bash
git add <files>
git commit -m "chore: final verification adjustments"
```

---

## Self-review checklist (for the engineer running this plan)

Before declaring done, verify each spec section is covered:

1. **AGENTS.md + CLAUDE.md** → Tasks 22-23 ✓
2. **docs/conventions/ (10 files)** → Tasks 24-27 ✓
3. **docs/adr/ (TEMPLATE + 14 ADRs)** → Tasks 28-30 ✓
4. **lefthook + commitlint** → Tasks 6-7 ✓
5. **ESLint 9 flat + Prettier 3 + tailwind sort** → Tasks 3-4 ✓
6. **TS strict + noUncheckedIndexedAccess** → Task 2 ✓
7. **next-intl (PL default + EN, as-needed, same URLs)** → Tasks 12-16 ✓
8. **Vitest + Playwright + axe** → Tasks 8-9, 16-17 ✓
9. **Knip, dependency-cruiser, Renovate** → Tasks 10-11, 20 ✓
10. **CI workflow** → Task 19 ✓
11. **src/[locale] routing** → Task 16 ✓
12. **src/content/ + zod** → Task 18 ✓
13. **PR template** → Task 21 ✓
14. **Site at boltryk.com stays green** → Task 31 verifies ✓

Success criteria from the spec:

- All 14 success criteria listed in spec § "Success criteria" → covered by Tasks 22, 23, 24-27, 28-30, 5 (`pnpm ci`), 19 (CI), 6 (lefthook), 20 (Renovate), 17 (key parity test), 16 (smoke + axe), 4 (ESLint catches), 2 (tsc catches), 7 (commitlint blocks), 31 (boltryk.com still loads).

If any spec requirement is not covered above — stop and add a task before proceeding.
