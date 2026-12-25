---
name: backend
description: Use for authentication, roles, admin, database, API routes or server actions, image uploads and external services in this project.
---
# Backend

## Auth (Auth.js v5, `src/auth.ts`)
- Session strategy `jwt`. No hand-written JWT code.
- Env names are custom: pass `clientId: env.AUTH_GOOGLE_CLIENT_ID` and `clientSecret` explicitly.
- Google: require `profile.email_verified`; upsert the user by lowercased email on sign-in.
- Email + password (only if on): Credentials provider, hash with Node `scrypt` and a random salt, rate limit attempts.
- Password sign-up is unverified: refuse emails listed in `ADMIN_EMAILS`. If Google later signs in with that email, clear the old `password_hash`.
- JWT holds the user id. Read the role from the database on every protected request.

## Roles
- One role column: `user` or `admin`. Add roles only if `docs/SRS.md` lists them.
- All rules in `src/lib/permissions.ts`, e.g. `can(user, action, resource)`; default deny.
- Check in the service or route, not only in layout, middleware or UI.
- `ADMIN_EMAILS`: a verified Google sign-in with a listed email becomes admin.
- Don't let the last admin be removed.
- Role switch for manual testing: only when `NODE_ENV !== "production"` and `DEV_ROLE_SWITCH=true`.

## Database
- Neon with `pg`, one shared pool in `src/lib/db.ts`, pooled URL.
- Change `db/schema.sql`, keep it safe to re-run, then `npm run db:push` (uses the direct URL).
- `create table if not exists` does not change an existing table: add `alter table ... add column if not exists`.
- Seed believable, fictional data in `db/seed.sql`, safe to re-run.

## API
- Order: session, validate (Zod), permission, service, response.
- Errors: `{ error: { code, message } }` with 401, 403, 404, 409, 422, 429.
- Never return SQL, stack traces or other users' data.

## Env and services
- Read env only through `src/lib/env.ts` (Zod, fail fast). Require a key only if its service is on.
- One file per provider in `src/lib/services/`. Server secrets never use `NEXT_PUBLIC_`.
- Cloudinary: signed uploads from the server; check type and size; allow images only unless asked.
