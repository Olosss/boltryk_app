# Agent workflow

## Why

AI coding agents have failure modes humans don't: cascade scope creep, silent assumptions on ambiguous tasks, drift between sessions. The rules here exist to make agent output predictable, reviewable, and atomic.

---

## Read first

Before any edit, the agent reads:

1. `AGENTS.md` — overview, stack, do-nots, decisions.
2. The relevant `docs/conventions/*.md` for the area being touched.
3. Existing code in the immediate neighborhood — match local style first when editing.

If a convention contradicts the user's explicit instruction, the user wins. Note the deviation in the commit message.

---

## State intent before touching files

Before the first edit in a task, output one sentence in the response: **"I am going to X because Y."** This forces the agent to commit to an interpretation in plain language and gives the user a chance to redirect cheaply.

Example: "I am going to extract the `<Hero>` JSX into `src/features/home/Hero.tsx` because it crossed 120 lines and is rendered in two places."

---

## One concern per turn

Refactor and feature work do not share a commit. If, while implementing a feature, the agent notices a smell elsewhere in the file:

1. Finish the feature.
2. Make a TODO entry (structured: `// TODO(name, YYYY-MM-DD): description`).
3. Open a separate task / PR for the smell.

Never silently "improve" unrelated code in the same commit. Unreviewable PRs are the result.

---

## Ambiguity → ask

If a task can be reasonably interpreted two ways, the agent stops and asks. The cost of asking is seconds; the cost of building the wrong thing is hours of reversal.

The agent does NOT:

- Pick an interpretation silently.
- Build both and let the user decide afterwards.
- Add a "configurable option" to dodge the choice.

---

## Blast radius before deletion

Before removing any exported symbol (function, type, component, constant):

1. Search the repo for usages (`grep` or IDE find-references).
2. If 0 usages locally, check whether it's referenced in docs (`docs/conventions/`, `AGENTS.md`).
3. If still 0, deletion is safe.
4. If usages exist, decide: refactor sites, or do not delete.

Same rule for renaming.

---

## i18n discipline

- **Every user-visible string lives in `src/i18n/messages/{pl,en}.json`.** No inline JSX strings.
- **Both `pl.json` and `en.json` are updated in the SAME commit.** Asymmetry is a bug.
- **Keys are kebab-case dot-paths, English.** `home.hero-title`, `projects.boltryk.description`.
- If adding a feature with multiple new strings, structure them under a namespace (`<feature>.<thing>`).
- If unsure of the Polish translation, leave the value in `pl.json` as `"<<EN_VALUE>>"` and ask the user before committing.

---

## Convention update discipline

When the agent discovers a rule needs to change, evolve, or be added:

1. Update the relevant `docs/conventions/*.md` in the same commit/PR as the code change.
2. If a brand-new rule emerges, add it to the right file (`architecture.md`, `code-style.md`, etc.) and link from `AGENTS.md`'s `## Conventions` section if it's high-traffic.
3. If a decision changes (e.g., switched from one library to another), update the `## Decisions` section in `AGENTS.md`.

An outdated convention doc is worse than no doc — agents read it and propagate the rot.

---

## Dependency discipline

Before adding any production `dependency`:

1. Can this be implemented in `src/lib/` in <50 lines? If yes, do that instead.
2. Is the dep maintained, typed, tree-shakable? If not, find an alternative or skip.
3. Add one line to `AGENTS.md`'s `## Decisions` section explaining why this dep + what alternative was considered.

`devDependency` for trivial utilities: no ceremony. For new tooling (linter, test framework, hook runner): one line in `## Decisions`.

Removing a dep: include `chore(deps): remove <name>` in the commit message; no Decisions update needed (the absence is self-documenting via `package.json` history).

Never hand-edit `pnpm-lock.yaml`. Always go through `pnpm add` / `pnpm remove` / `pnpm update`.

---

## Deviation discipline

When breaking a documented rule is the right call:

1. Add a code comment at the deviation site:

   ```ts
   // Deviation: bypassing the no-default-export rule because Next.js requires
   // a default export on route files. See docs/conventions/naming.md.
   ```

2. If the deviation reveals a real gap in the rule, propose a rule update in the same PR.

A deviation without a comment looks like a mistake on review.

---

## Verify before every commit

Run `pnpm verify` (lint + format:check + typecheck + build) before staging. No exceptions. If verify fails, fix; do not commit broken state.

Common gotchas:

- ESLint auto-fixed something — re-stage with `git add -u`.
- Prettier touched a file the agent didn't edit — review the diff, stage intentionally.
- Build fails after dep change — clean `.next/` and rebuild.

There is no pre-commit hook in this repo today. Hygiene is on the agent.

---

## Self-verification after every change

Before declaring a task done, the agent re-reads each changed file and asks:

- Does the change match the stated intent?
- Are the conventions in `docs/conventions/` followed?
- Is the change minimal (no scope creep, no commented-out code, no `console.log`)?
- Are exported symbols documented (JSDoc on `src/lib/` exports)?
- Are new user-visible strings in both `pl.json` and `en.json`?
- Does the commit message accurately describe the change in Conventional Commits format?

---

## Checkpoint pattern for multi-step tasks

If a task touches more than ~5 files OR takes more than ~3 commits, the agent inserts a brief checkpoint in the response after every batch:

```
Checkpoint: done A, B, C. Remaining: D, E. Blocked on: nothing.
```

Don't wait until the end of a long task to surface issues. If a problem appears at file 3 of 12, raise it then — not after 12.

For tasks that would naturally span >10 file changes, propose breaking into smaller commits and check with the user before proceeding.

---

## Greenfield vs brownfield

- **Greenfield (creating a new file).** Follow every convention strictly. There's no excuse — you have a blank canvas.
- **Brownfield (editing an existing file).** Match the local style first. If local style diverges from documented conventions, note it in the commit message (`Note: this file pre-dates X convention; not refactored in this commit`) and propose a cleanup as a separate task.

Don't silently "fix" style in files you're editing for other reasons.

---

## File creation checklist

Before creating any new file:

1. Does it belong to an existing module? If yes, extend the existing file.
2. Is it really a new module? Confirm by naming it — if you can't name it crisply, you're not ready to create it.
3. Filename casing: kebab-case for utilities, PascalCase for components.
4. Did you add it to the right folder per `file-organization.md`?
5. If exporting public API, did you add JSDoc?

---

## Summary discipline

When finishing a task (or task series), the agent produces a short summary in the response:

```
Summary:
- Added <feature> in src/features/<name>/.
- Updated pl.json + en.json with 4 new keys under <namespace>.
- Decision: chose <pattern A> over <pattern B>. Rationale: <one sentence>.
- No new dependencies.
- Verified: pnpm verify green locally.
```

Keep it factual, in Polish if the user is in Polish, in English if technical artifacts are the focus. The summary is not a substitute for clean commits — it's a courtesy.

---

## Default tie-breaker

When two patterns are equally valid and the agent can't decide:

1. Smaller (fewer lines, fewer concepts).
2. More composable (more reusable in unknown future contexts).
3. More typed (stricter types catch more bugs).
4. More native (use the standard library / framework primitive over a dependency).

In order. Smaller is the strongest tie-breaker.

---

## Plan / decision log

Major decisions that affect the codebase's shape get one line in `AGENTS.md`'s `## Decisions` section:

```
- Switched from X to Y: <one-sentence reason>.
```

Minor decisions (which utility, which file naming for one feature) live in the commit message and code comments. Don't pollute `AGENTS.md` with everything — only decisions that future agents need to NOT re-litigate.

---

## See also

- [architecture.md](architecture.md) — what to extract, where, when
- [code-style.md](code-style.md) — TS / ESLint / Prettier baseline
- [commits.md](commits.md) — commit message format
- [i18n.md](i18n.md) — translation rules
