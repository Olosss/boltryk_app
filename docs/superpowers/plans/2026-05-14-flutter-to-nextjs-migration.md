# Flutter → Next.js + GitHub Pages — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Flutter web app with a Next.js 16 app (App Router, TS, Tailwind v4, pnpm) deployed to GitHub Pages under the custom domain `boltryk.com` via GitHub Actions.

**Architecture:** Pure Next.js static export (`output: 'export'`) with no Node runtime on the server. GitHub Actions builds the site → uploads `out/` as an artifact → `actions/deploy-pages` serves it on Pages. The custom domain is preserved by `public/CNAME`. No `basePath` because the site lives at the root of the custom domain. No tests in this iteration — verification is `pnpm build`, a local preview, and a green workflow.

**Tech Stack:** Next.js 16 (latest), TypeScript (strict, Next.js defaults), Tailwind CSS v4 (CSS-first config via `@tailwindcss/postcss`), pnpm 9.x, Node 22 LTS, GitHub Actions with `actions/deploy-pages@v4`.

**File structure (after migration):**

```
boltryk_app/
├── .github/workflows/deploy.yml    # CI/CD for GH Pages
├── .gitignore                       # Next.js defaults
├── docs/superpowers/specs/...       # already exists
├── docs/superpowers/plans/...       # this file
├── eslint.config.mjs                # Next.js default
├── next-env.d.ts                    # auto-generated
├── next.config.ts                   # output:'export' + static config
├── package.json                     # + "packageManager": "pnpm@..."
├── pnpm-lock.yaml
├── postcss.config.mjs               # @tailwindcss/postcss
├── public/
│   ├── .nojekyll                    # disables Jekyll
│   └── CNAME                        # boltryk.com
├── README.md                        # short project note
├── src/app/
│   ├── globals.css                  # @import "tailwindcss"
│   ├── layout.tsx                   # root layout + metadata
│   └── page.tsx                     # placeholder
└── tsconfig.json                    # Next.js default
```

**Files to remove (Flutter):** `lib/`, `web/`, `assets/`, `canvaskit/`, `icons/`, `test/`, `build/`, `.dart_tool/`, `pubspec.yaml`, `pubspec.lock`, `analysis_options.yaml`, `.metadata`.

---

## Task 1: Remove Flutter

**Files:**
- Delete: `lib/`, `web/`, `assets/`, `canvaskit/`, `icons/`, `test/`, `build/`, `.dart_tool/`
- Delete: `pubspec.yaml`, `pubspec.lock`, `analysis_options.yaml`, `.metadata`
- Keep: `.git/`, `.idea/`, `.claude/`, `docs/`, `README.md` (stays for now — rewritten in Task 5), `.gitignore` (stays for now — replaced in Task 2)

- [ ] **Step 1: Sanity check — what's in the repo before removal**

```bash
ls -la
```

Expected to include: `lib`, `web`, `assets`, `canvaskit`, `icons`, `test`, `build`, `.dart_tool`, `pubspec.yaml`, `pubspec.lock`, `analysis_options.yaml`, `.metadata`.

- [ ] **Step 2: Delete Flutter directories and files**

```bash
rm -rf lib web assets canvaskit icons test build .dart_tool
rm -f pubspec.yaml pubspec.lock analysis_options.yaml .metadata
```

- [ ] **Step 3: Verify only the intended files remain**

```bash
ls -la
```

Expected (besides `.`/`..`): `.claude`, `.git`, `.gitignore`, `.idea`, `README.md`, `docs`. No Flutter artifacts.

- [ ] **Step 4: Check git status**

```bash
git status
```

Expected: deletions visible. All Flutter files are either `deleted` or gone from untracked.

- [ ] **Step 5: Stage and commit**

```bash
git add -A
git commit -m "chore: remove Flutter web boilerplate"
```

Expected: commit succeeds, `git status` is clean (apart from `.idea/` if it's in gitignore).

---

## Task 2: Scaffold Next.js via create-next-app

Use the official scaffold instead of writing every file by hand — faster and consistent with the latest defaults (App Router + TS + Tailwind v4 + ESLint + src/).

**Files:**
- Create (via create-next-app): `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `next.config.ts`, `next-env.d.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.gitignore`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `public/*` (favicon, sample SVGs)
- Modify: `package.json` (add the `packageManager` field if the scaffold didn't include it)

- [ ] **Step 1: Check pnpm version**

```bash
pnpm --version
```

Expected: `9.x.y` or `10.x.y`. If pnpm isn't installed, run `npm install -g pnpm@latest` first.

- [ ] **Step 2: Run create-next-app in the project directory**

`create-next-app` needs `.` as the target and accepts that the directory has existing files. All settings are passed via flags — no interactive prompts.

```bash
pnpm create next-app@latest . \
  --ts \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --use-pnpm \
  --turbopack \
  --no-import-alias
```

If the scaffold asks about overwriting `.gitignore` or `README.md`, answer `Yes` to both (`.gitignore` is overwritten with the Next.js default; `README.md` is rewritten in Task 5).

Expected: the scaffold creates `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `src/app/{layout.tsx,page.tsx,globals.css}`, `public/`, `pnpm-lock.yaml`. `pnpm install` runs automatically at the end.

- [ ] **Step 3: Inspect scaffold output**

```bash
ls -la
cat package.json
```

The `package.json` should include:
- `"next": "16.x.y"` (latest)
- `"react": "19.x.y"`, `"react-dom": "19.x.y"`
- `"typescript"`, `"@types/node"`, `"@types/react"`, `"@types/react-dom"`
- `"tailwindcss": "^4.x.y"`, `"@tailwindcss/postcss": "^4.x.y"`
- `"eslint"`, `"eslint-config-next"`
- scripts: `dev`, `build`, `start`, `lint`

If anything is missing (rare), install it manually via `pnpm add ...`.

- [ ] **Step 4: Add `packageManager` to `package.json` if missing**

Check whether `package.json` has `"packageManager": "pnpm@..."`. If not:

```bash
pnpm pkg set packageManager="pnpm@$(pnpm --version)"
```

Expected: `package.json` now contains `"packageManager": "pnpm@9.x.y"` (or your current minor).

- [ ] **Step 5: Start the dev server and verify the scaffold runs**

```bash
pnpm dev
```

Expected: dev server starts on `http://localhost:3000`, no errors. Open it in a browser — you should see the default Next.js welcome page. Stop the server (`Ctrl+C`).

- [ ] **Step 6: Run a production build (still without static export)**

```bash
pnpm build
```

Expected: build succeeds; the route table shows `/` as static. A `.next/` directory is created.

- [ ] **Step 7: Commit the scaffold**

```bash
git add -A
git commit -m "feat: scaffold Next.js 16 (App Router, TS, Tailwind v4, pnpm)"
```

---

## Task 3: Configure static export + GH Pages files

**Files:**
- Modify: `next.config.ts`
- Create: `public/CNAME`
- Create: `public/.nojekyll`

- [ ] **Step 1: Overwrite `next.config.ts` with the static export config**

Open `next.config.ts` and replace its contents:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
```

- [ ] **Step 2: Create `public/CNAME` with the domain**

```bash
printf 'boltryk.com\n' > public/CNAME
```

Expected: `public/CNAME` contains exactly `boltryk.com\n` (check with `cat public/CNAME` → `boltryk.com`).

- [ ] **Step 3: Create an empty `public/.nojekyll`**

```bash
touch public/.nojekyll
```

Expected: `public/.nojekyll` exists with 0 bytes. Check: `ls -la public/.nojekyll`.

- [ ] **Step 4: Build and verify `out/` is generated correctly**

```bash
pnpm build
```

Expected output: a line about static export. After the build, an `out/` directory exists.

- [ ] **Step 5: Verify `out/` contents**

```bash
ls -la out/
cat out/CNAME
ls -la out/.nojekyll
```

Expected:
- `out/` contains `index.html`, `_next/`, `404.html`, `CNAME`, `.nojekyll`
- `out/CNAME` → `boltryk.com`
- `out/.nojekyll` exists (0 bytes)

- [ ] **Step 6: Local smoke test of the static build (optional but recommended)**

```bash
pnpm dlx serve out -p 8080
```

Open `http://localhost:8080` — you should see the same default Next.js page as `pnpm dev`, served statically. Stop (`Ctrl+C`).

- [ ] **Step 7: Make sure `out/` is gitignored**

```bash
grep -E "^/?out/?$" .gitignore || echo "MISSING"
```

Expected: `/out/` line is visible (the scaffold should have added it). If `MISSING`, append it manually:

```bash
printf '\n# static export output\n/out/\n' >> .gitignore
```

- [ ] **Step 8: Commit**

```bash
git add next.config.ts public/CNAME public/.nojekyll .gitignore
git commit -m "feat: configure static export for GitHub Pages"
```

---

## Task 4: GitHub Actions workflow

**Files:**
- Create: `.github/workflows/deploy.yml`

- [ ] **Step 1: Create the workflow directory**

```bash
mkdir -p .github/workflows
```

- [ ] **Step 2: Create `.github/workflows/deploy.yml`**

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm

      - name: Configure Pages
        uses: actions/configure-pages@v5

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Build
        run: pnpm build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 3: Validate the YAML locally**

```bash
python3 -c "import yaml,sys; yaml.safe_load(open('.github/workflows/deploy.yml')); print('OK')"
```

Expected output: `OK`. Fix any syntax errors and retry.

- [ ] **Step 4: Commit**

```bash
git add .github/workflows/deploy.yml
git commit -m "ci: add GitHub Pages deploy workflow"
```

---

## Task 5: Placeholder content + README

**Files:**
- Modify: `src/app/layout.tsx`
- Modify: `src/app/page.tsx`
- Modify: `README.md`

- [ ] **Step 1: Overwrite `src/app/layout.tsx` with a minimal layout**

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aleksander Bołtryk",
  description: "Under construction.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Overwrite `src/app/page.tsx` with a placeholder**

```tsx
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-4xl font-semibold">Aleksander Bołtryk</h1>
      <p className="text-lg text-gray-500">Under construction.</p>
    </main>
  );
}
```

- [ ] **Step 3: Overwrite `README.md`**

```markdown
# boltryk.com

Personal/company website of Aleksander Bołtryk.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · pnpm.

Hosted on GitHub Pages under the custom domain [boltryk.com](https://boltryk.com). Deployment is automated via GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main`.

## Local development

```bash
pnpm install
pnpm dev       # dev server, http://localhost:3000
pnpm build     # static export to out/
pnpm lint
```

## Deploy

Automatic on push to `main`. The workflow builds `out/` and uploads it as a Pages artifact. The custom domain is preserved via `public/CNAME`.
```

- [ ] **Step 4: Build and verify the placeholder locally**

```bash
pnpm build
pnpm dlx serve out -p 8080
```

Open `http://localhost:8080` — you should see "Aleksander Bołtryk / Under construction." Stop (`Ctrl+C`).

- [ ] **Step 5: Commit**

```bash
git add src/app/layout.tsx src/app/page.tsx README.md
git commit -m "feat: add placeholder content and README"
```

---

## Task 6: Push to main and observe CI

**Files:** no changes — push and verify only.

- [ ] **Step 1: Push to main**

```bash
git push origin main
```

Expected: push succeeds. If the branch is protected, you may need a PR or force-push (check repo settings; typical solo repos won't block this).

- [ ] **Step 2: Open GitHub Actions in your browser**

URL: `https://github.com/Olosss/boltryk_app/actions`

Expected: the "Deploy to GitHub Pages" workflow has started; status is `In progress` or, shortly after, `Success`.

- [ ] **Step 3: Check the `build` job**

Click on the running/finished workflow → `build` job. Expected: every step is green; the `Upload artifact` step reports a file count > 0.

- [ ] **Step 4: Check the `deploy` job**

The `deploy` job may be `Waiting` if Pages Source is still set to "Deploy from a branch". That's expected — move on to Task 7.

If `deploy` fails with something like "Get Pages site failed" or "HttpError: Not Found", that also means Source isn't switched yet. Move on to Task 7.

---

## Task 7: Manual Source switch in Settings + production smoke test

**Files:** no changes — a manual step in the GitHub UI plus production verification.

- [ ] **Step 1: Switch Source in GitHub Settings**

In the browser: `https://github.com/Olosss/boltryk_app/settings/pages`

Under **Build and deployment** → **Source**, select **GitHub Actions** (instead of "Deploy from a branch"). Save.

Expected: after saving, the UI confirms Source is set to GitHub Actions; the "Custom domain" section shows `boltryk.com` (already configured historically).

- [ ] **Step 2: Re-trigger the workflow**

Back to `https://github.com/Olosss/boltryk_app/actions` → latest workflow → **Re-run all jobs** (if `deploy` previously failed) **or** trigger manually: "Deploy to GitHub Pages" tab → **Run workflow** → branch `main` → **Run workflow**.

Expected: the workflow starts, both jobs go green. The `deploy` job's output shows the production URL (`https://boltryk.com` — if it shows `https://olosss.github.io/boltryk_app/` instead, the custom domain got reset, so re-enter it in Settings → Pages → Custom domain).

- [ ] **Step 3: Production smoke test**

Open in a browser: `https://boltryk.com`

Expected:
- The page loads over HTTPS (green padlock — GH Pages auto-issuing the cert for a custom domain can take up to ~10 minutes after the first deploy)
- You see the placeholder "Aleksander Bołtryk / Under construction."
- DevTools → Console: no errors
- DevTools → Network: `index.html` and `_next/static/...` return `200 OK`

If HTTPS doesn't work yet (`Your connection is not private`), toggle "Enforce HTTPS" off and on in Settings → Pages and wait a few minutes.

- [ ] **Step 4: Delete the legacy `gh-pages` branch (optional, after confirming the new deploy works)**

```bash
git push origin --delete gh-pages
```

Expected: the branch is removed from the remote. You don't have it locally anyway.

---

## Definition of Done

- [ ] The `Deploy to GitHub Pages` workflow is green on the latest commit on `main`
- [ ] `https://boltryk.com` serves the Next.js placeholder over HTTPS
- [ ] Settings → Pages → Source: `GitHub Actions`
- [ ] Settings → Pages → Custom domain: `boltryk.com`
- [ ] Legacy `gh-pages` branch deleted (or intentionally kept as an archive)
- [ ] `pnpm dev`, `pnpm build`, and `pnpm lint` all run cleanly locally
