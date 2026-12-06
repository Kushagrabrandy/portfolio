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

Set `NITRO_PRESET=vercel` under Vercel's Environment Variables before deploying.
The contact form posts directly to FormSubmit and does not require secrets.
The owner must activate FormSubmit for `kushagrabrandy.fi@gmail.com` using the
activation email sent after the first submission. Check spam too. Keep the
provider CAPTCHA enabled; delivery is not confirmed until a test message arrives.

## The build target

The build picks its hosting automatically (nitro detects Vercel). To force a
target, set `NITRO_PRESET` in the build environment, for example:

- `NITRO_PRESET=vercel` — Vercel
- `NITRO_PRESET=node-server` — a plain VPS running Node
- `NITRO_PRESET=cloudflare-module` — Cloudflare Workers

## After deploying

- The photos live in `public/images/`, and the hosting adapter explicitly includes
  that directory. Keep both `portrait.webp` and `hero-bg.webp` when uploading.
- After deployment, open `/images/portrait.webp` and `/images/hero-bg.webp` on your
  Vercel address. Both must display an image, not a 404 page. If either fails,
  check that the deployed repository contains the files and redeploy with the
  build cache disabled. Do not set the output directory to `dist`.
- The browser icon is `public/favicon.svg`; keep it in the deployed repository.
- Check the live URL, then open a page directly (for example `/contact`) to
  confirm deep links work.
- The résumé is included as `public/documents/Kushagra-Brandy-CV.pdf`. Keep this
  file when uploading. Click **Download CV** on the live Home and About pages and
  confirm that the PDF downloads as `Kushagra-Brandy-CV.pdf`.

## Build error: Could not resolve entry for router entry

If the log says `Could not resolve entry for router entry: router in /vercel/path0/src`,
Vercel cannot find the router entry in the uploaded source folder.

1. In the GitHub repository connected to Vercel, check that `src/router.tsx`
   exists with that exact lowercase spelling. It must not be named
   `Router.tsx`, `router.tsx.txt`, or be placed outside `src`.
2. Upload the complete `src` folder from this project, not only the page files.
   Keep `src/router.tsx`, `src/routes`, `src/components`, and `src/lib` together.
3. In Vercel's project settings, set **Root Directory** to the folder containing
   both `package.json` and `src`. If those are at the repository root, leave
   Root Directory empty.
4. Commit the restored files to the branch Vercel deploys, then redeploy the
   latest commit. Redeploying the old commit will still use its missing files.

Changing the output directory or `NITRO_PRESET` does not fix this missing-entry
error. The router entry already exists in the original portfolio source; the
deployed repository and root-directory settings need to be checked.
