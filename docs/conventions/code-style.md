# Code style

## Why

A locked-down style eliminates an entire class of agent drift: formatting, import order, Tailwind class order. Strict TS flags catch bugs before they ship.

## TypeScript

Compiler flags in `tsconfig.json`:

- `strict: true`
- `noUncheckedIndexedAccess: true` — `arr[i]` is `T | undefined`. Forces explicit handling.
- `noImplicitOverride: true` — must mark `override` on subclass methods.
- `noFallthroughCasesInSwitch: true`
- `isolatedModules: true`
- `moduleResolution: "bundler"`
- `target: "ES2022"`
- `jsx: "react-jsx"` (Next.js manages this — don't change it; the file is in `.prettierignore` for this reason).

## ESLint

`eslint.config.ts` (flat config). Plugins:

- `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`
- `typescript-eslint recommended`
- `eslint-plugin-import-x`: `no-default-export`, `no-self-import`, `no-cycle` (all error)

Route files (`src/app/**/{page,layout,...}.{ts,tsx}`) and config files (`next.config.ts`, `eslint.config.ts`, `postcss.config.mjs`, `src/i18n/request.ts`, `src/middleware.ts`) override `no-default-export: off` because the framework requires defaults.

## Prettier

`.prettierrc.json`:

- `singleQuote: false` (double quotes)
- `semi: true`
- `trailingComma: "all"`
- `printWidth: 100`
- `tabWidth: 2`
- `plugins: ["prettier-plugin-tailwindcss"]` — sorts Tailwind classes deterministically. This is the #1 anti-drift lever for AI agents.

Ignored from Prettier: `tsconfig.json` (Next.js manages it), `pnpm-lock.yaml`, `public/`, build outputs.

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
import { ReactNode } from 'react';                  // wrong quote, may also need `type`
export default function card({ children }) {       // default export, no type, wrong casing
  return <div className="bg-white p-4 flex shadow rounded-lg items-center justify-center">{children}</div>;
}
```

## Running

- `pnpm lint` — ESLint
- `pnpm format` — Prettier write
- `pnpm format:check` — Prettier check
- `pnpm typecheck` — `tsc --noEmit`
- `pnpm verify` — full chain (lint + format:check + typecheck + build); named `verify` because `pnpm ci` is a reserved pnpm command

## Enforcement

- All four scripts run in CI on every PR (`.github/workflows/ci.yml`).
- No pre-commit hook today — run `pnpm format` before committing.

## See also

- [`eslint.config.ts`](../../eslint.config.ts)
- [`.prettierrc.json`](../../.prettierrc.json)
- [`tsconfig.json`](../../tsconfig.json)
