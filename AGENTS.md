# Agent rules

## Start
1. Read `docs/PROGRESS.md`, then only the current phase in `docs/PHASES.md`.
2. Open other files only when the task needs them:

| Need | File |
|---|---|
| Folders, enabled services | `docs/STRUCTURE.md` |
| Features, roles | `docs/SRS.md` |
| Look and feel | `DESIGN.md` |
| Auth, database, API, uploads | `.agents/skills/backend/SKILL.md` |
| UI, reference extraction | `.agents/skills/ui/SKILL.md` |
| Deploy, README, demo, PPT | `.agents/skills/ship/SKILL.md` |

3. Say the plan in 1-3 lines. Ask first if it changes roles, data or structure.

## Token rules
- Talk short. Fragments fine. No preamble, no recap.
- Think only what the task needs.
- Search first, read only needed lines. Don't reread unchanged files.
- Don't paste back code.
- Report: changed, checked, not checked.
- Code, commits and docs stay clear and normal.
- Full sentences for security warnings and destructive actions.

## Code
- Next.js App Router, strict TypeScript. Smallest change that works.
- Follow `docs/STRUCTURE.md`. Add or move a folder: update it in the same commit.
- Logic in `src/modules/*`. SQL only in `repository.ts` files and `db/`.
- CSS only in `src/styles/`, imported only in `src/app/globals.css`. Hex colors only in `tokens.css`. No Tailwind.
- No new dependency, refactor or feature unless needed for the task. Say why.
- Free tiers only.

## Security
- Never read, print or commit `.env*`. Only `.env.example` is allowed.
- Never use `.env.local`. Use the names in `.env.example` and assume they are set.
- Check role and ownership on the server for every protected read and write.
- Never trust a user id, role or price sent by the client.
- Parameterized SQL. Validate every input with Zod.

## Verify
- After a change: `npm run typecheck`. The owner tests by hand.
- No test files unless asked. `npm run build` once before deploy.
- Never say it works unless you ran it.

## Git
- Commit after each working change. One line: `feat: add login`.
- No body, emojis, AI names or co-author tags.
- Stage only your files. Never push, force or rewrite history unless asked.
- Ask before deleting data or running a destructive SQL statement.

## Docs
- `PROGRESS.md`: overwrite after each change, max 30 lines.
- `PHASES.md`: tick only what works, max 60 lines.
- One fact in one place. No history logs. No new docs unless asked.
- Never read `reference/` after `DESIGN.md` is filled, unless asked.

<!-- BEGIN:nextjs-agent-rules -->
This Next.js version may differ from your training data. Before using an unfamiliar Next.js API, read the matching guide in `node_modules/next/dist/docs/`.
<!-- END:nextjs-agent-rules -->
