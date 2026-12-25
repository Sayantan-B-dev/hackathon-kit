# hackathon-kit

Lean AI-agent starter kit for Next.js hackathons: token-friendly rules, skills and docs, with Neon Postgres, Google login and user/admin roles.

## Install

Run inside your project folder (new or existing):

```bash
npx -y tiged Sayantan-B-dev/hackathon-kit .kit
node .kit/install.mjs
```

No file is overwritten. Missing files are added, and missing lines are appended to `AGENTS.md`, `CLAUDE.md` and `.gitignore`. Your `README.md` is not touched.

Starting from zero? Create the app first:

```bash
npx create-next-app@latest my-app --ts --app --src-dir --eslint --no-tailwind --import-alias "@/*"
cd my-app
```

## After installing

1. `npm i pg`
2. Copy `.env.example` to `.env` and fill it.
3. Put your style reference in `reference/`.
4. Follow the prompts in `docs/KIT.md`.
