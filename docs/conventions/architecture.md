# Architecture & code style

## Why

Clean decomposition is the single biggest determinant of how confidently an agent (or a human) can land changes in this codebase without ripple effects. The thresholds here are conservative defaults — they exist to make extraction decisions automatic, not aspirational.

---

## Component decomposition

Extract a new component when **any** of these triggers fires:

- The component file exceeds **120 lines** (excluding type definitions).
- The component accepts **>5 props**.
- The same JSX subtree is rendered in **2 places** (rule of three: extract on the second use, not the first).
- A meaningful, nameable piece of UI exists (`UserAvatar`, `ProjectCard`, `EmptyState`) — even if used once.
- A subtree owns its own loading/error/empty state.
- A subtree mixes Server Component and `"use client"` boundaries (extract the client piece).

**Composition over giants.** Prefer many small, well-named components that each do one thing over one large component with branchy JSX.

**Conditional rendering:** when a conditional is more than a single line, extract to a named variable first, then consider extracting to a component:

```tsx
// ✅
const showOnboardingBanner = !user.hasCompletedOnboarding && !isDismissed;
return (
  <main>
    {showOnboardingBanner && <OnboardingBanner onDismiss={dismiss} />}
    {children}
  </main>
);
```

---

## Function decomposition

Extract a new function when **any** of these triggers fires:

- Logic is duplicated **2+ times** (rule of three: extract on the second occurrence).
- The function exceeds **50 lines**.
- The function has **3+ side effects** (network, storage, DOM, time, randomness) — split them.
- Nesting depth exceeds **3 levels** — flatten with early returns or extract a helper.
- A block can be given a clear name (`validateEmail`, `formatProjectDate`) — extract it.

**Pure functions in `src/lib/`.** Anything in `src/lib/` must be framework-agnostic — no React, no Next.js imports. If a utility needs React (uses hooks, JSX), it belongs in `src/components/` or `src/features/`.

**Early returns over nested ifs.**

```ts
// ✅
function process(user: User | null): string {
  if (!user) return "no-user";
  if (user.isBanned) return "banned";
  return `hello-${user.name}`;
}

// ❌
function process(user: User | null): string {
  if (user) {
    if (!user.isBanned) {
      return `hello-${user.name}`;
    } else {
      return "banned";
    }
  } else {
    return "no-user";
  }
}
```

---

## Server vs Client Components

**Server Component is the default.** Add `"use client"` only when the file needs **at least one** of:

- React state (`useState`, `useReducer`)
- Lifecycle (`useEffect`, `useLayoutEffect`)
- Event handlers (`onClick`, `onChange`, etc.) — note: passing event handler **props** to a child Server Component is invalid; the child must be a Client Component
- Browser APIs (`window`, `document`, `localStorage`, `IntersectionObserver`, …)
- React Context (`createContext`, `useContext`)
- Custom hooks that internally use any of the above

**Layout-level Client Components are a smell.** `layout.tsx` at any level should almost always be a Server Component. If you need a client-side provider (theme, auth), wrap it in a thin `Providers` Client Component and import that into the Server Component layout, not the other way around.

**Server → Client boundary leaks secrets.** Any value passed as a prop from a Server Component to a Client Component is serialized into the HTML. Never pass a `process.env.SOME_SECRET` value (or anything derived from it) across this boundary. Use the `server-only` package on modules that must never leak.

---

## React 19 patterns

- **`use(promise)` replaces `await` in Client Components.** Server Components: keep using `await`. Client Components: wrap async work with `use(promise)` inside a Suspense boundary.
- **`useActionState`** replaces `useFormState` (deprecated). If you see `useFormState` in a snippet or dep, swap it.
- **`ref` is a plain prop.** `forwardRef` is dead code in React 19 — never write it.
- **`useFormStatus` must be inside the `<form>` subtree.** It reads from the nearest ancestor `<form>` via context. Outside one it silently returns `{ pending: false }`. Colocate the submit button with the form, in a child component.
- **`useOptimistic` only with Server Actions.** Pair with `useActionState` or a `startTransition` invoking a server action — never as a standalone pattern.
- **Transitions for non-urgent updates.** `startTransition` / `useTransition` for navigation, tab switches, filter changes. NOT for urgent updates (text input, scroll position).

---

## Suspense and error boundaries

- **One `<Suspense>` per page-level async fetch.** Don't put everything in one root boundary; don't shard so finely that the UI is a cascade of spinners. Page-section granularity.
- **`loading.tsx` is implicit Suspense.** Don't also wrap the page in `<Suspense>` — you'll nest boundaries.
- **`error.tsx` is a Client Component.** Mark it with `"use client"`; receive `error` and `reset` props.
- **`not-found.tsx` is a Server Component.** Triggered by `notFound()` from `next/navigation`.
- **For sub-route error isolation, use `react-error-boundary`.** Wrap heavy async subtrees so one failed fetch doesn't kill the page.

---

## Data fetching

- **`cache()` from `'react'` deduplicates within a single request.** Wrap data-fetching functions that may be called from multiple Server Components in the same render.
- **`unstable_cache` for persistent server-side caching** with TTL and tags. Once on Vercel, prefer **`revalidateTag`** over `revalidatePath` (tag-based is surgical).
- **Streaming.** Wrap slow async Server Components in `<Suspense fallback={<Skeleton />}>` at page-section granularity.
- **Static export caveat (current setup).** GH Pages is fully static — no `cache()` magic, no `revalidateTag`, no middleware at runtime. Build-time prerender only. The patterns above light up only after Vercel migration.

---

## TypeScript discipline

- **`satisfies` is the default; `as` only when unavoidable.**

  ```ts
  // ✅
  const routes = {
    home: "/",
    about: "/about",
  } satisfies Record<string, string>;

  // ❌
  const routes = {
    home: "/",
    about: "/about",
  } as Record<string, string>;
  ```

  `satisfies` validates the value against the type while preserving literal narrowing. `as` lies to the compiler.

- **`as` requires a comment with WHY** when unavoidable (e.g., interop with untyped lib, narrowing after exhaustive type guard).

- **`unknown` at every system boundary.** All external data — URL params, `localStorage`, `JSON.parse`, fetch responses — enters as `unknown`. Narrow with a type guard or schema parser before use. Never cast `unknown` directly to a domain type.

- **Discriminated unions over optional fields:**

  ```ts
  // ✅
  type Result<T> =
    | { status: "idle" }
    | { status: "loading" }
    | { status: "error"; error: Error }
    | { status: "success"; data: T };

  // ❌
  type Result<T> = { status: string; data?: T; error?: Error };
  ```

- **`as const` objects instead of `enum`.** `enum` compiles to an object with reverse mapping (surprising, larger bundle).

  ```ts
  // ✅
  export const ROLE = { ADMIN: "admin", USER: "user" } as const;
  export type Role = (typeof ROLE)[keyof typeof ROLE];

  // ❌
  export enum Role {
    Admin = "admin",
    User = "user",
  }
  ```

- **Branded types for domain IDs.**

  ```ts
  // src/lib/brand.ts
  export type Brand<T, B> = T & { readonly __brand: B };
  export type UserId = Brand<string, "UserId">;
  export type PostId = Brand<string, "PostId">;
  ```

  Prevents accidentally passing a `PostId` where a `UserId` is expected.

- **Type predicates for reusable narrowing.**

  ```ts
  export function isApiError(value: unknown): value is ApiError {
    return typeof value === "object" && value !== null && "code" in value;
  }
  ```

  Place reusable predicates in `src/lib/`.

- **`Result<T, E>` for fallible internal operations.**

  ```ts
  // src/lib/result.ts
  export type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };
  ```

  Internal lib functions return `Result` instead of throwing. Throw only at framework boundaries (route handlers, Server Actions — where Next.js's `error.tsx` catches it).

- **Explicit return types on every exported function.** Internal/private functions can rely on inference; exports document their contract.

- **`import type` for type-only imports.** Enforced informally today; if you see a missing one, fix it. (`verbatimModuleSyntax` was considered but dropped from `tsconfig.json` to reduce ceremony — convention-only for now.)

- **Never `any`.** Alternatives in order of preference: 1) `unknown` + narrow, 2) generic parameter, 3) `never` for exhaustiveness, 4) branded `Brand<unknown, "Source">` for typed escape hatches. If you genuinely need `any`, document why.

---

## Tailwind v4 patterns

- **`@theme` in `globals.css` is the single source of design tokens.** Colors, spacing, typography. No `tailwind.config.js` for tokens.
- **CSS variables for theming.** Dark mode via `[data-theme="dark"]` variable swaps on `:root`, not duplicate `dark:` classes per token.
- **`data-*` and `aria-*` attribute variants are first-class.**

  ```tsx
  <button
    aria-expanded={isOpen}
    className="rotate-0 transition-transform aria-expanded:rotate-180"
  />
  ```

- **`cn()` utility is required for conditional classes.**

  ```ts
  // src/lib/cn.ts
  import { clsx, type ClassValue } from "clsx";
  import { twMerge } from "tailwind-merge";

  export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
  }
  ```

  Never inline string concatenation for classes. Always go through `cn()` when conditionals or override-via-prop are involved. (Add this file the moment a second component composes class strings.)

- **Avoid arbitrary values `[...]` after the third use.** If `min-h-[42rem]` appears 3 times, it belongs in `@theme` as a token.
- **Max 3 responsive variants (`sm:` `md:` `lg:`)** unless the design genuinely requires more.
- **No `@apply` in component CSS.** It bypasses cascade. Use `cn()` in JSX instead.

---

## Performance defaults

- **`next/image` is non-negotiable.** Never `<img>`. Width/height required (avoids CLS), WebP/AVIF automatic, lazy by default.
- **`next/font` for all fonts.** Never `<link>` to Google Fonts directly.
- **`next/link` for internal navigation.** Never plain `<a href="/route">`.
- **`priority` on the LCP image only.** Above-the-fold hero image. All others: default lazy.
- **Dynamic imports for heavy components.** `next/dynamic` with `{ ssr: false }` for client-only heavy widgets (rich editors, charts).
- **Named imports always.** `import { format } from "date-fns"` — never `import * as`.
- **Prefer CSS over JS animations** for simple transitions. JS animation libs only for complex choreography.

---

## Accessibility (a11y)

- **Semantic HTML first; ARIA only when no semantic alternative exists.** If you wrote `role="button"`, you wanted `<button>`.
- **`<dialog>` for modals.** Native focus trap, Escape handler, backdrop.
- **Keyboard-reachable.** Tab order, Enter/Space activation, Arrow keys for compound widgets (tabs, menus, listbox).
- **Every icon-only button has a label.** Visible text OR `sr-only` text OR `aria-label`. Icon alone is never enough.
- **`alt=""` for decorative images.** Never omit `alt`. Empty string tells screen readers to skip.
- **Color is never the only signal.** Error states need icon + text, not just a red border.
- **`prefers-reduced-motion` on every animation > 100ms.**

  ```tsx
  <div className="transition-transform duration-300 motion-reduce:transition-none" />
  ```

---

## Forms (when they arrive)

- **Server Action is the source of truth.** Progressive enhancement: form works without JS; client-side `useActionState` adds optimistic / pending state.
- **Dual-layer validation.** One Zod schema in `src/lib/schemas/`. Client validates on blur for UX. Server re-validates inside the action — client-side validation is cosmetic.
- **Accessible error states.** `aria-describedby` links input to its error. `aria-invalid="true"` on the input. Error text is visible, not color-only.
- **`useFormStatus` disables submit button + shows spinner while pending.** Inside the form subtree, in a child component.

---

## Naming and code smells

- **Booleans: `is*` / `has*` / `should*` / `can*` / `will*`.** Not `loading`, `disabled`, `visible`.
- **Event handlers.** Prop name: `onSubmit`. Implementation name: `handleSubmit`. Never name the impl `onSubmit` — shadows the prop.
- **No content-free suffixes in identifiers.** Banned: `*Data`, `*Info`, `*Manager`, `*Helper`, `*Util`. Name the thing by what it is: `userProfile` not `userData`, `ImageOptimizer` not `ImageHelper`.
- **No `tmp` / `temp` variables in committed code.** Refactor before commit.
- **No magic numbers or strings.** Extract to named constants.

  ```ts
  // ✅
  const MAX_DESCRIPTION_LENGTH = 160;
  if (description.length > MAX_DESCRIPTION_LENGTH) { ... }

  // ❌
  if (description.length > 160) { ... }
  ```

- **Abbreviations: canonical set only.** Allowed: `URL`, `ID`, `API`, `UI`, `DB`, `i18n`, `a11y`, `Ref`, `Props`. Everything else: spell out. `idx` → `index`, `btn` → `button`, `evt` → `event`, `err` → `error`.

---

## Imports

- **No default exports** outside Next.js framework requirements (`page.tsx`, `layout.tsx`, `error.tsx`, `loading.tsx`, `not-found.tsx`, `route.ts`, `middleware.ts`) and config files (`next.config.ts`, `eslint.config.ts`, `postcss.config.mjs`, `src/i18n/request.ts`).
- **`import type` for type-only.** `import type { ReactNode } from "react"`.
- **Group order:** node built-ins → external packages → `@/*` internal → relative `../` → relative `./` → type imports. Enforced by `import-x/order`.
- **No `import *`.** Defeats tree-shaking.
- **No barrel `index.ts` re-exports.** Import from the canonical file.
- **No path aliases beyond `@/*`.**

---

## Comments and JSDoc

- **Comment the WHY, never the WHAT.** Names tell what; comments explain why.

  ```ts
  // ✅
  // Zod strips unknown keys; re-parse after DB merge to prevent prototype pollution.

  // ❌
  // Parse the user object.
  ```

- **Structured TODOs.** `// TODO(aleksander, 2026-05-16): replace once Safari ships <dialog> closedby` — never bare `// TODO`.
- **No commented-out code in commits.** Git remembers.
- **JSDoc required on every public export of `src/lib/`.** Minimum: one-line description. For non-obvious behavior: `@param`, `@returns`, `@throws`, `@example`.
- **No JSDoc on components or hooks.** Their prop types and usage sites are the documentation.

---

## Security

- **`NEXT_PUBLIC_*` env vars are PUBLIC.** Bundled into the client. Never put secrets, API keys, or internal URLs there.
- **All external data is `unknown` until parsed.** Use Zod at every entry: URL params, form data, fetch responses, `localStorage`, `JSON.parse`.
- **`server-only` package** on modules that must never leak to client. Import `"server-only"` at the top of any file with secrets, DB access, or sensitive logic. Build fails if accidentally imported in a Client Component.
- **No `dangerouslySetInnerHTML` with user content.** If unavoidable, sanitize with DOMPurify and document.
- **Banned constructs:** `eval()`, `new Function()`, `setTimeout("string")`. Automatic review failure.
- **Content Security Policy** headers when on Vercel. Even minimal `default-src 'self'` catches a surprising amount.

---

## See also

- [naming.md](naming.md) — file and identifier naming
- [file-organization.md](file-organization.md) — where things live
- [code-style.md](code-style.md) — TS, ESLint, Prettier baseline
- [i18n.md](i18n.md) — translation discipline
- [agent-workflow.md](agent-workflow.md) — how agents work in this repo
