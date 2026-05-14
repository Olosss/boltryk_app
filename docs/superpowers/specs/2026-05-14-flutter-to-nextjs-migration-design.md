# Migration: Flutter web → Next.js + GitHub Pages

**Date:** 2026-05-14
**Repo:** `Olosss/boltryk_app`
**Production domain:** `https://boltryk.com`
**Current state:** unmodified Flutter starter (counter app, no custom content), deployed from the legacy `gh-pages` branch.

## Goal

Replace Flutter with Next.js + GitHub Pages so that after the first push to `main` the site at `boltryk.com` serves a Next.js placeholder, built and deployed by GitHub Actions. No design work — just a green CI pipeline and a working deployment.

## Stack

- **Next.js** (latest stable) with the **App Router**
- **TypeScript** (strict)
- **Tailwind CSS** v4 (latest; CSS-first configuration — no `tailwind.config.js`)
- **pnpm** as the package manager
- **Node** 22 LTS in CI
- Default Next.js ESLint config
- `src/app/` layout

## Static export configuration

`next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
```

- `output: 'export'` — required, since GH Pages has no Node runtime.
- `images: { unoptimized: true }` — required for static mode (Next.js Image Optimization needs a server).
- `trailingSlash: true` — emits `/about/index.html` instead of `/about.html`, which plays nicely with GH Pages routing.
- `basePath` is not used — the site is served from the root of the custom domain.

## Files in `public/`

- **`public/CNAME`** — content: `boltryk.com`. Required so GH Pages keeps the custom domain after each deploy.
- **`public/.nojekyll`** — empty file. Disables GH Pages' Jekyll preprocessing (otherwise `_next/` assets would be ignored).

## Placeholder page

`src/app/page.tsx` — minimal content: heading "Aleksander Bołtryk" + a one-line subtitle "Under construction." No assets, no fonts, no logo. Just enough to verify the first build renders correctly.

`src/app/layout.tsx` — default Next.js layout with metadata (`title: "Aleksander Bołtryk"`, short `description`), `<html lang="en">`.

`src/app/globals.css` — `@import "tailwindcss";` plus reset and base variables (the `create-next-app` default).

**Tailwind v4 dev-deps:** `tailwindcss@^4`, `@tailwindcss/postcss@^4`, `postcss`. PostCSS config lives in `postcss.config.mjs` with the `@tailwindcss/postcss` plugin (no `tailwind.config.js`).

**`packageManager` field in `package.json`:** e.g. `"packageManager": "pnpm@9.x.y"`. `pnpm/action-setup@v4` in CI reads this field to pin the same pnpm version locally and in CI.

## CI/CD — `.github/workflows/deploy.yml`

Single workflow, two jobs (`build` + `deploy`), triggered on push to `main` and manual `workflow_dispatch`.

**Workflow-level permissions:**

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

**Concurrency:**

```yaml
concurrency:
  group: "pages"
  cancel-in-progress: false
```

**`build` job:**
- `actions/checkout@v4`
- `pnpm/action-setup@v4` (pnpm version from `packageManager` in `package.json`)
- `actions/setup-node@v4` with `node-version: 22`, `cache: 'pnpm'`
- `actions/configure-pages@v5`
- `pnpm install --frozen-lockfile`
- `pnpm build` (runs `next build`, emits `out/`)
- `actions/upload-pages-artifact@v3` with `path: ./out`

**`deploy` job:**
- `needs: build`
- `environment: { name: github-pages, url: ${{ steps.deployment.outputs.page_url }} }`
- `actions/deploy-pages@v4`

## Removing Flutter

**To delete:**
- `lib/`, `web/`, `assets/`, `canvaskit/`, `icons/`, `test/`, `build/`, `.dart_tool/`
- `pubspec.yaml`, `pubspec.lock`, `analysis_options.yaml`, `.metadata`

**To keep:**
- `.git/`, `.idea/`, `.claude/` (editor and Claude Code config)
- `README.md` — rewritten for the new project (short note: stack, dev, deploy)
- `.gitignore` — replaced by the Next.js default (`.next/`, `out/`, `node_modules/`, etc.)

**Remote `gh-pages` branch:** leave untouched until the new deployment is confirmed working. Delete manually afterwards (`git push origin --delete gh-pages`).

## Manual steps on your side

1. **After the first push and workflow run:** GitHub → repo → Settings → Pages → "Build and deployment" → Source: switch from **Deploy from a branch** to **GitHub Actions**. Without this change, the workflow will build the artifact but Pages will still serve the old Flutter build from `gh-pages`. One-time operation.
2. **After confirming the new deployment works** (optional): delete the legacy branch — `git push origin --delete gh-pages`.

The custom domain (`boltryk.com`) in Settings → Pages should already be configured (the DNS A-records and `www` CNAME are in place). The `public/CNAME` file in each build will keep it that way.

## Acceptance criteria

- `pnpm install && pnpm dev` starts locally and serves the placeholder at `localhost:3000`
- `pnpm build` produces a complete `out/` directory (including `CNAME` and `.nojekyll`)
- A push to `main` triggers the workflow; the workflow runs green
- After switching Pages Source to "GitHub Actions" — `https://boltryk.com` serves the Next.js placeholder
- No console warnings in the browser (apart from anything Next.js itself logs in production)

## Out of scope (for later)

- Actual site design (components, sections, content)
- Custom fonts, icons, brand assets
- SEO meta tags, sitemap, robots.txt (beyond the minimal `metadata` in the root layout)
- Analytics
- i18n
- Tests (E2E / unit)
- Prettier / extra linters
