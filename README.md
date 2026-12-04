# Unionville landing site

Single-page marketing site for a Unionville condominium (Next.js App Router, TypeScript, CSS Modules). The section structure matches the Bridgelands landing site. Content lives in `src/content/`. Suite names, sizes, deposit figures and images are placeholders — replace them with vendor materials before launch.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

See [`.env.example`](.env.example):

| Variable | Purpose |
|----------|---------|
| `RESEND_API_KEY` | Resend API key for `/api/lead` emails |
| `LEAD_TO_EMAIL` | Inbox that receives leads |
| `LEAD_FROM_EMAIL` | Verified sender in Resend |
| `NEXT_PUBLIC_GTM_ID` | Optional Google Tag Manager container |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata and sitemap |

During development, leads still POST successfully if Resend is unset; the API logs a warning and skips email.

Verify your sending domain in Resend before production.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build (`output: "standalone"`)
- `npm run start` — run production server
- `npm run lint` — ESLint

## Deploy (Vercel)

Import [the GitHub repo](https://github.com/sandyyim/unionville-condo-web-page) in the Vercel dashboard. Framework preset is Next.js. Production deploys from `main`.

Set these in the project’s environment variables before the production build:

| Variable | Notes |
|----------|--------|
| `NEXT_PUBLIC_SITE_URL` | Public URL, including `https://`. Used for metadata and the sitemap. |
| `NEXT_PUBLIC_GTM_ID` | Optional Google Tag Manager container. |
| `RESEND_API_KEY` | Required for lead emails. |
| `LEAD_TO_EMAIL` | Inbox that receives leads. |
| `LEAD_FROM_EMAIL` | Verified sender in Resend. |

`NEXT_PUBLIC_*` values are baked in at build time. After the first deploy, set `NEXT_PUBLIC_SITE_URL` to the Vercel URL (or your custom domain) and redeploy.

## Assets

Image paths are centralized in [`src/content/images.ts`](src/content/images.ts), [`src/content/modelSuite.ts`](src/content/modelSuite.ts) and [`src/content/sitePlans.ts`](src/content/sitePlans.ts). Replace the generated placeholders in `public/images/` with photography and renderings.
