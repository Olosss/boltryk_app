# Naming

## Why

Predictable names mean predictable file locations and consistent agent output. Casing drift is a top source of review noise.

## Rules

### Files

- Default: `kebab-case.ts` (e.g., `format-date.ts`, `user-service.ts`).
- React components: `PascalCase.tsx` (e.g., `ProjectCard.tsx`).
- Hooks: `use-thing.ts`, function inside named `useThing`.
- Routes (Next.js): framework names — `page.tsx`, `layout.tsx`, `route.ts`, `not-found.tsx`, etc.
- Configs at root: `<tool>.config.<ext>` (e.g., `next.config.ts`, `playwright.config.ts`).

### Identifiers

- React components: `PascalCase`, **named export only** (no defaults except where the framework requires them).
- Hooks: function starts with `use`, camelCase otherwise.
- Functions / variables: `camelCase`.
- Constants (compile-time literals only): `SCREAMING_SNAKE_CASE`.
- Types and interfaces: `PascalCase`, no `I` prefix on interfaces.
- Booleans: `is/has/should/can/will` prefix (`isLoading`, `hasError`).
- Event handlers in components: `handle<Event>` (`handleSubmit`); prop name `on<Event>` (`onSubmit`).
- Translation keys: dot-separated, kebab-case segments (`home.hero-title`).

## Examples

```ts
// ✅ Files
src / components / ui / Button.tsx;
src / lib / format - date.ts;
src / lib / use - debounced - value.ts;

// ❌ Files
src / components / ui / button.tsx; // component must be PascalCase
src / lib / FormatDate.ts; // util must be kebab-case
src / lib / UseDebouncedValue.ts; // hook file must be kebab-case
```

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

- `eslint-plugin-import-x/no-default-export` — no default exports outside Next.js route files and config files.
- The rest is convention only — agents follow this file before committing.

## See also

- [code-style.md](code-style.md)
- [file-organization.md](file-organization.md)
