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
