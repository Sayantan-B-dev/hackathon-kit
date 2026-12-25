# Structure

## Services
The agent skips anything marked off.

| Service | State |
|---|---|
| auth: Google | on |
| auth: email + password | off |
| database: Neon Postgres | on |
| images: Cloudinary | off |
| email: Resend | off |
| maps | off |

## Tree
Create a folder only when something goes in it.

```
AGENTS.md  CLAUDE.md  DESIGN.md  README.md
.env.example  .gitignore
.agents/skills/{backend,ui,ship}/
docs/          SRS, PHASES, PROGRESS, STRUCTURE, KIT
reference/     one-time style input
db/            schema.sql, seed.sql
scripts/       db-run.mjs
public/        images, icons
src/
  auth.ts
  app/
    (public)/          landing, login
    (app)/             signed-in pages
    (app)/admin/       admin pages
    api/
    layout.tsx
    globals.css        style imports only
  components/ui/       shared pieces
  components/<feature>/
  modules/<feature>/   service.ts, repository.ts, schema.ts
  lib/                 db.ts, env.ts, permissions.ts
  lib/services/        one file per external service
  styles/              tokens.css, base.css, layout.css
  styles/components/   one file per component
  styles/pages/        one file per page
```
