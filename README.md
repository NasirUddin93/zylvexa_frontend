# Zylvexa Website

Corporate + SaaS marketing website for **Zylvexa** — [zylvexa.com](https://zylvexa.com).

Built with Next.js (App Router, Cache Components), TypeScript (strict), Tailwind CSS v4, shadcn/ui, Motion,
React Hook Form + Zod and Resend. Self-hosted on a Contabo VPS with Docker, Nginx and Cloudflare.

## Requirements

- **Node.js 22** (see `.nvmrc`; Node 20 is end-of-life and the test tooling needs 22+)
- **pnpm 10** (`corepack enable` picks up the version pinned in `package.json`)

## Getting started

```bash
nvm use            # or install Node 22
corepack enable
pnpm install
cp .env.example .env.local
pnpm dev           # http://localhost:3000
```

Without `RESEND_API_KEY`, form submissions are validated but no email is sent (development only).

## Scripts

| Command                             | Purpose                                                                                                                                       |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`                          | Development server                                                                                                                            |
| `pnpm build`                        | Production build (standalone output)                                                                                                          |
| `pnpm lint` / `pnpm typecheck`      | ESLint / TypeScript                                                                                                                           |
| `pnpm format` / `pnpm format:check` | Prettier                                                                                                                                      |
| `pnpm test`                         | Unit + component tests (Vitest, React Testing Library)                                                                                        |
| `pnpm test:e2e`                     | End-to-end tests (Playwright, desktop + mobile). `E2E_USE_BUILD=1` tests the production build; `E2E_BASE_URL=https://…` tests a deployed site |

First E2E run: `pnpm exec playwright install chromium`.

## Project structure

```
src/
  app/
    (marketing)/       Home, products, services, industries, about, careers, blog, case studies, FAQ, docs, contact, quote
    (legal)/           Privacy, terms, cookie policy
    api/contact|quote  Inquiry endpoints  ·  api/health  Health check
    sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.png apple-icon.png favicon.ico not-found.tsx error.tsx
  components/          ui (shadcn), layout, navigation, sections, forms, seo
  features/            products (cards), contact (inquiry pipeline)
  content/             Content as code: services, industries, company, case studies, blog (MDX)
  config/              site.ts, navigation.ts, products.ts, route-slugs.ts
  lib/                 email, seo, schemas, rate limiting, formatting
  proxy.ts             Returns real 404s for unknown product/service/blog/case-study slugs
tests/unit, tests/e2e
Dockerfile, compose.yaml, nginx/, .github/workflows/
```

### Media (videos, photos)

Reused from the previous Globix Tech site and re-encoded for the web in `public/media/`:
`videos/` (1280px H.264, muted, ~1 MB each), `posters/` (first frames), `industries/` (stills) and `people/`
(640×640 photos). **When replacing a photo or clip, use a new filename** — the image optimizer and browsers cache by URL, so an overwritten file can keep showing the old version. Clips are attached in `src/config/products.ts` and `src/content/services.ts` with
`clip("name", "alt text")`. `AutoplayVideo` loads a clip only near the viewport, plays it only while visible,
honours reduced-motion settings and always offers pause. To add a clip, re-encode it first, for example:

```bash
ffmpeg -i input.mp4 -t 10 -an -vf "scale=1280:-2,fps=30" -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart public/media/videos/name.mp4
ffmpeg -ss 3 -i input.mp4 -frames:v 1 -vf scale=1280:-2 -q:v 5 public/media/posters/name.jpg
```

### Editing content

- Company details, emails, social links: `src/config/site.ts`
- Products: `src/config/products.ts` · Services, industries, company copy: `src/content/`
- **New product, service, case study or blog post:** add it to the content file _and_ its slug to
  `src/config/route-slugs.ts` (a unit test fails if they drift).
- **Blog post:** add `src/content/blog/<slug>.mdx` and an entry in `src/content/blog/index.ts`.

## Forms and security

Contact (`/api/contact`) and quote (`/api/quote`) requests pass through one pipeline
(`src/features/contact/handle-inquiry.ts`): same-origin check → per-IP rate limit (5 per 10 min) → 20 KB body
limit → honeypot + time trap → Zod validation (shared with the client) → Resend email. User content is
HTML-escaped, single-line fields reject CR/LF (header injection), the API key is server-only, and logs never
contain submitted data. Nginx adds its own rate limit; Cloudflare WAF/rate-limiting rules should sit in front.

Analytics (GA4) loads only when `NEXT_PUBLIC_GA_ID` is set **and** the visitor accepts the consent banner.

## Deployment (Contabo VPS)

Flow: push to `main` → **CI** (lint, format, typecheck, unit, build, E2E) → **Deploy** builds an image tagged
`sha-<commit>`, pushes it to GHCR, SSHes to the VPS, runs `docker compose up`, health-checks, and rolls back to
the previous tag on failure. Re-deploy any earlier tag via _Run workflow_ with `image_tag`.

### One-time server setup

1. Create a non-root deploy user with Docker access and SSH-key login only.
2. `mkdir -p /opt/zylvexa/app /opt/zylvexa/nginx /opt/zylvexa/backups`
3. Copy `compose.yaml` to `/opt/zylvexa/app/` and create `/opt/zylvexa/app/.env` with the server-only
   variables from `.env.example` (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`).
4. Install a Cloudflare Origin Certificate at `/etc/ssl/cloudflare/zylvexa.com.{pem,key}`.
5. Copy `nginx/zylvexa.conf` to `/etc/nginx/sites-available/`, symlink it into `sites-enabled`, then
   `nginx -t && systemctl reload nginx`. Check port 3000 is free (existing G_POS services); if not, change the
   published port in `compose.yaml` and the Nginx upstream together.
6. Firewall: allow 80/443 only from [Cloudflare IP ranges](https://www.cloudflare.com/ips/), plus SSH.
7. Cloudflare: proxied records for `zylvexa.com` and `www`, SSL mode **Full (strict)**, and a rate-limiting rule
   on `/api/contact` and `/api/quote`.

### GitHub configuration

- **Secrets** (environment `production`): `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, `VPS_HOST_FINGERPRINT`,
  optional `VPS_PORT`.
- **Variables:** `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION`.
- The VPS pulls from GHCR with the workflow's job token during each deploy.

## Before launch

- [ ] Have the CEO approve the updated message wording (`ceoMessage` in `src/content/company/index.ts`).
- [ ] Confirm testimonial clients are happy to stay quoted, and the team list is current (`src/content/company/team.ts`).
- [ ] Confirm the case-study figures and the company stats (`companyStats`) carried over from globix.tech.
- [ ] Update open roles in `src/content/company/index.ts` (or empty the list).
- [ ] Have the privacy, terms and cookie policies reviewed, then remove `LegalDraftNotice`.
- [ ] Confirm mailboxes and add social profiles in `src/config/site.ts`.
- [ ] Verify the Resend sending domain; set up Google Search Console and Bing Webmaster Tools.
