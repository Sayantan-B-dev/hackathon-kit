---
name: ship
description: Use for deploying, and when asked to "prepare submission" (README, demo script, PPT context).
---
# Ship

## Deploy
- `npm run build` passes first. Deploy on Vercel free tier; ask before deploying.
- Add env values in the host panel. Set the production Google redirect URI: `https://<domain>/api/auth/callback/google`.
- Production: `DEV_ROLE_SWITCH=false`.
- Smoke check by hand: home, login, main flow, a non-admin opening `/admin`.

## Prepare submission
Use only features that work and numbers with a real source. Say when data is fictional.

1. `README.md`: what, why, live link, features, stack, run steps, team.
2. `docs/DEMO.md`: timed script for the required length: problem, main flow, the standout moment, close. Include a fallback if something fails live.
3. `docs/ppt-context.md`: fill `ppt-context.template.md`.

Never put real passwords in these files. Share judge credentials privately and remove the account afterwards.
