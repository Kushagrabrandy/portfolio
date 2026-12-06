# Deploying to Vercel

The site is a TanStack Start app: the pages are rendered on a server, so it needs
hosting that runs code (Vercel, Netlify, a VPS), not a plain static file host.

## Option A — connect a Git repository (recommended)

1. Put this code in a GitHub / GitLab / Bitbucket repository.
2. On vercel.com: **Add New → Project → Import** that repository.
3. Vercel detects **TanStack Start**. Check the settings:
   - Build command: `npm run build`
   - Output directory: leave empty
   - Node.js version: 22
4. Click **Deploy**.

Because `bun.lock` is in the folder, Vercel installs with Bun instead of npm.
That is fine and needs no change.

## Option B — Vercel CLI from your computer

```sh
npm i -g vercel
cd <this folder>
vercel            # first run links or creates the project
vercel --prod     # publishes
```

## Environment variables

None needed. The site has no login, no database and no secret keys, so there is
nothing to fill in under Vercel's Environment Variables tab.

## The build target

The build picks its hosting automatically (nitro detects Vercel). To force a
target, set `NITRO_PRESET` in the build environment, for example:

- `NITRO_PRESET=vercel` — Vercel
- `NITRO_PRESET=node-server` — a plain VPS running Node
- `NITRO_PRESET=cloudflare-module` — Cloudflare Workers

## After deploying

- The photos live in `public/images/`, so they ship with the code.
- Check the live URL, then open a page directly (for example `/contact`) to
  confirm deep links work.
- "Download CV" stays disabled until the real CV file is added to the project.
