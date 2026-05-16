# File organization

## Why

A predictable layout makes the codebase navigable for agents working with limited context. Co-locating things that change together reduces edit-drift across distant files.

## Layout

```
src/
├── app/                      # Next.js routes ONLY (page.tsx, layout.tsx, route.ts, etc.)
│   ├── layout.tsx            # root pass-through layout
│   └── [locale]/             # locale segment, defines per-locale html/body/provider
├── components/
│   ├── ui/                   # primitives (Button, Card, Input)
│   └── layout/               # site-wide layout pieces (Header, Footer)
├── features/                 # feature-scoped modules (each owns its sub-tree)
│   └── <feature>/            # components, hooks, types, helpers for that feature
├── lib/                      # framework-agnostic utilities (no React, no Next imports)
├── content/                  # typed content arrays (projects.ts, services.ts)
├── i18n/                     # next-intl wiring + messages
│   ├── routing.ts
│   ├── request.ts
│   ├── navigation.ts
│   └── messages/{pl,en}.json
├── types/                    # cross-cutting types (i18n.d.ts)
└── middleware.ts             # next-intl middleware (dev only on GH Pages)
```

## Rules

1. Routes ONLY live in `src/app/`. No business logic, no fetching glue — those go to `src/features/` or `src/lib/`.
2. UI primitives (no business knowledge) live in `src/components/ui/`. They MUST NOT import from `src/features/`.
3. Features under `src/features/<feature>/` own their components, hooks, types. They MUST NOT import each other — extract shared code to `src/lib/` or `src/components/`.
4. `src/lib/` is framework-agnostic. No React, no Next.js imports. Should be portable to any TS project.
5. **No barrel `index.ts` files.** Import from the canonical file: `import { Button } from "@/components/ui/Button"`, not `from "@/components/ui"`.
6. Only one path alias: `@/*` → `src/*`. No `@components`, `@lib`, etc.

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
import { something } from "@/features/projects/SomeThing"; // ui must stay pure

// In src/features/home/Hero.tsx:
import { ProjectCard } from "@/features/projects/ProjectCard"; // cross-feature import

// Any file:
import { Button } from "@/components/ui"; // no barrel
```

## Enforcement

- `import-x/no-self-import` and `import-x/no-cycle` (ESLint).
- Cross-feature and `ui → features` boundaries are convention-only today; the dependency-cruiser rules from the original spec were cut from the lean stack.

## See also

- [naming.md](naming.md)
