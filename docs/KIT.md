# Using this kit

## Install
Works in a new or existing project. No file is overwritten.

1. New project only: `npx create-next-app@latest my-app --ts --app --src-dir --eslint --no-tailwind --import-alias "@/*"`
2. Inside the project folder, commit your work, then run:
   ```bash
   npx -y tiged Sayantan-B-dev/hackathon-kit .kit
   node .kit/install.mjs
   ```
3. `npm i pg`
4. Copy `.env.example` to `.env` and fill it.
5. Put `index.html`, `style.css`, `script.js` in `reference/`.
6. Check `git status`, then `git add -A && git commit -m "chore: add project kit"`.

The installer adds missing files, appends to `AGENTS.md`, `CLAUDE.md` and `.gitignore`, adds missing `package.json` scripts and removes `.kit/`.
Files marked `kept` were left as they were. In an existing project, check that `db/`, `scripts/` and `.env.example` fit your setup.

## Prompts
**Start:**
> Read AGENTS.md. Here is the problem statement: [paste]. Fill docs/SRS.md (with the roles table), docs/PHASES.md and the services in docs/STRUCTURE.md. Stop for my approval.

**Design (once):**
> Extract the reference.

**Each step:**
> Do the next unchecked item.

**End:**
> Prepare submission.

## Overrides
Change `docs/STRUCTURE.md` for services and folders. Add project-only rules at the bottom of `AGENTS.md`.
