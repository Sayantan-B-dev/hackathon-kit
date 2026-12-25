# Using this kit

## New project
1. `npx create-next-app@latest my-app --ts --app --src-dir --eslint --no-tailwind --import-alias "@/*"`
2. Unzip the kit **inside** `my-app` and let it overwrite: `unzip -o hackathon-kit.zip -d my-app`
3. `npm i pg`
4. Add to `package.json` scripts:
   ```json
   "typecheck": "tsc --noEmit",
   "db:push": "node --env-file=.env scripts/db-run.mjs"
   ```
5. `cp .env.example .env` and fill it.
6. Put `index.html`, `style.css`, `script.js` in `reference/`.
7. `git add -A && git commit -m "chore: add project kit"` (create-next-app already ran `git init`).

For an existing repo, don't use `-o`. Unzip elsewhere and merge `AGENTS.md`, `README.md` and `.gitignore` by hand.
`.agents/` and `.env.example` are hidden files, so copy by unzipping, not by dragging visible files.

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
