# Commits

## Why

A consistent commit history is the canonical changelog. Conventional Commits format keeps log readable and makes future tooling (semantic-release, commitlint, Renovate's `semanticCommits`) opt-in without re-litigating format.

## Rules

1. Format: `<type>(<scope>)?: <subject>` — type required, scope optional.
2. Allowed types: `feat | fix | docs | style | refactor | perf | test | build | ci | chore | revert`.
3. Subject: imperative mood, lowercase, no trailing period, max ~100 chars on the header line.
4. Body: optional, wrap at ~100 chars, blank line between header and body.
5. Footer: `BREAKING CHANGE: <description>` or `Refs: #<issue>`.
6. **No `Co-Authored-By:` trailer.**
7. All commit messages are in English. Conversation with the user may be in Polish; the commit is not.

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
chore(deps): add next-intl for i18n routing
```

```
ci: add lint+typecheck+build workflow
```

```
refactor(routing): collapse locale layout into single async component
```

## Enforcement

- Not auto-enforced today (no commitlint, no commit-msg hook).
- Agent self-discipline: read this file before committing.
- Reviewer (you, self-review on PR).

## See also

- External: https://www.conventionalcommits.org/
