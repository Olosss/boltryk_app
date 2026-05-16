# CLAUDE.md

This file is read by Claude Code. The canonical agent contract is `AGENTS.md` — read it first.

@./AGENTS.md

## Claude Code specific overrides

- **Never add `Co-Authored-By: Claude ...` trailer to commits.** The user has removed it from history before. Plain commit body only.
- **All commits, PRs, code, comments, documentation, file names are in English.** Conversation with the user is in Polish — that's separate.
- **For plans and specs use `docs/superpowers/`.** Plans go to `docs/superpowers/plans/YYYY-MM-DD-<slug>.md`, specs go to `docs/superpowers/specs/YYYY-MM-DD-<slug>-design.md`.
- **Memory location**: `/Users/aleksanderb/.claude/projects/-Users-aleksanderb-workspace-boltryk-app/memory/`. Read `MEMORY.md` for the index before assuming context.
- **Run `pnpm format` before committing.** No pre-commit hook is installed in this repo; format hygiene is on the agent.
