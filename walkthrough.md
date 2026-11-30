# Zylvexa Website — Work Walkthrough

This document explains what has been built in `zylvexa/` following `plan.md`: where everything lives, how to run it, and what is still left before launch.

> Date: November 30, 2026 · Status: code complete, not yet committed, not yet deployed.

---

## 1. Summary

| Plan phase                     | Status         | What was done                                                                                                          |
| ------------------------------ | -------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Phase 1 — Project foundation   | ✅ Done        | Next.js 16 + TypeScript (strict), Tailwind CSS v4, shadcn/ui, ESLint, Prettier, brand colours, folder structure        |
| Phase 2 — UI and homepage      | ✅ Done        | Navbar with mega menu, mobile menu, footer, hero, product cards, all 12 homepage sections                              |
| Phase 3 — Website pages        | ✅ Done        | Products, Services, Industries, About, Careers, Blog (MDX), Case Studies, FAQ, Docs, Contact, Get a Quote, legal pages |
| Phase 4 — SEO and integrations | ✅ Done        | Metadata, sitemap, robots, structured data, OG image, Resend email, GA4 with consent, form security                    |
| Phase 5 — Deployment           | ✅ Files ready | Dockerfile, compose.yaml, Nginx config, GitHub Actions (CI + Deploy)                                                   |
| Phase 6 — Production launch    | ⏳ Pending     | GitHub repo, VPS, Cloudflare, Resend, Search Console — these need your accounts                                        |

**Verification results:**

- `pnpm lint` ✅ · `pnpm format:check` ✅ · `pnpm typecheck` ✅ · `pnpm build` ✅ (50 routes)
- Unit/component tests: **36 passing** (Vitest)
- End-to-end tests: **66 passing** (Playwright, desktop + mobile)
- Docker image built and run → health check `healthy`, unknown URLs return a real `404`
- Checked in the browser at desktop (1440px) and mobile (375px): no console errors, no horizontal scroll on mobile

---

## 2. Technology stack

| Layer        | Used                                                                |
| ------------ | ------------------------------------------------------------------- |
| Framework    | Next.js 16.4 (App Router, Cache Components, Turbopack)              |
| Language     | TypeScript (strict mode)                                            |
| UI           | React 19, Tailwind CSS v4, shadcn/ui (Radix), Lucide icons          |
| Animation    | Motion (respects `prefers-reduced-motion`)                          |
| Forms        | React Hook Form + Zod v4                                            |
| Email        | Resend                                                              |
| Blog         | MDX (`@next/mdx`)                                                   |
| Testing      | Vitest + React Testing Library, Playwright                          |
| Code quality | ESLint, Prettier (with Tailwind plugin)                             |
| Deployment   | Docker (standalone output), Nginx, GitHub Actions, GHCR, Cloudflare |

**Node.js 22 is required** (pinned in `.nvmrc`). This machine currently has Node 20, which is end-of-life, so the tests were run inside a Node 22 Docker container. Run `nvm install 22` before working on the project.

---

## 3. Folder structure

```
zylvexa/
├── src/
│   ├── app/
│   │   ├── (marketing)/          All marketing pages
│   │   │   ├── page.tsx          Homepage
│   │   │   ├── products/         Product list + [slug] (pos, erp, ecommerce, hotel-management)
│   │   │   ├── services/         Service list + [slug] (4 services)
│   │   │   ├── industries/       Industry solutions
│   │   │   ├── about/  careers/  faq/  docs/
│   │   │   ├── blog/             Blog list + [slug] (MDX)
│   │   │   ├── case-studies/     List + [slug]
│   │   │   ├── contact/          Contact form
│   │   │   └── get-a-quote/      Quote form
│   │   ├── (legal)/              privacy-policy, terms-of-service, cookie-policy
│   │   ├── api/
│   │   │   ├── contact/          Contact form API
│   │   │   ├── quote/            Quote form API
│   │   │   └── health/           Health check (for Docker and CI)
│   │   ├── layout.tsx            Root layout (header, footer, analytics, JSON-LD)
│   │   ├── sitemap.ts  robots.ts  manifest.ts  opengraph-image.tsx  icon.png  apple-icon.png  favicon.ico
│   │   ├── not-found.tsx         404 page
│   │   └── error.tsx             Error page
│   ├── components/
│   │   ├── ui/                   shadcn components (button, card, input, sheet …)
│   │   ├── layout/               Logo, SiteHeader, SiteFooter
│   │   ├── navigation/           DesktopNav (mega menu), MobileNav
│   │   ├── sections/             Section, PageHero, FeatureGrid, CtaSection, FaqList, HeroVisual, Reveal
│   │   ├── forms/                ContactForm, QuoteForm, FormField, Honeypot
│   │   └── seo/                  JsonLd, Analytics (consent banner)
│   ├── features/
│   │   ├── products/             ProductCard, CaseStudyCard
│   │   └── contact/              handle-inquiry.ts (core form API pipeline)
│   ├── content/                  Content as code — services, industries, company, case studies, blog (MDX)
│   ├── config/                   site.ts, navigation.ts, products.ts, route-slugs.ts
│   ├── lib/                      email/, seo/, schemas/, rate-limit.ts, format.ts, utils.ts
│   ├── types/content.ts          Content types
│   ├── mdx-components.tsx        MDX link handling
│   └── proxy.ts                  Returns a real 404 for unknown slugs
├── tests/
│   ├── unit/                     7 test files
│   └── e2e/                      pages, navigation, forms
├── public/images/brand/          logo.png (full lockup), logo-mark.png, wordmark.png, wordmark-white.png
├── .github/workflows/            ci.yml, deploy.yml
├── nginx/zylvexa.conf
├── Dockerfile  compose.yaml  .dockerignore
├── .env.example  .nvmrc  .prettierrc.json
├── playwright.config.ts  vitest.config.mts  next.config.ts
└── README.md
```

---

## 4. Design system

- **Brand colours** (`src/app/globals.css`):
  Navy `#071F5B` · Blue `#0866D9` · Cyan `#08B9F5` · Light `#F4F7FC`
- Available as Tailwind classes: `text-navy`, `bg-brand`, `text-cyan`, `bg-light`, `bg-navy-900`
- shadcn's `primary` is the brand blue, so every Button uses the brand colour automatically
- **Fonts:** Geist Sans (headings and body), Geist Mono
- Helper classes: `.container-page` (page width), `.text-gradient`, `.bg-grid`
- **Logo:** white "Z" on a gradient square — `src/components/layout/logo.tsx` and `public/images/brand/`
- Animations are restrained and switch off for visitors with reduced motion enabled

---

## 5. Homepage — 12 sections

As specified in the plan (`src/app/(marketing)/page.tsx`):

1. **Navigation bar** — Products, Solutions, Services, Resources, Company (hover/click mega menu, closes on Escape)
2. **Hero** — "Intelligent Software. Smarter Businesses. Unlimited Possibilities." with _Explore Our Solutions_ and _Talk to Our Team_ buttons and a dashboard illustration
3. **Technology positioning strip**
4. **Featured products** — 5 product cards
5. **Solutions by industry** — 7 industries
6. **Why choose Zylvexa** — 6 reasons
7. **Capabilities and integrations** (navy section)
8. **Services** — 6 services
9. **How we work** — 4 steps
10. **Featured case studies**
11. **Technology, innovation and security**
12. **CTA section** + **footer**

---

## 6. All pages

| URL                                                                                                                                     | Description                                                                        |
| --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `/`                                                                                                                                     | Homepage                                                                           |
| `/products`                                                                                                                             | All products                                                                       |
| `/products/pos`, `/erp`, `/ecommerce`, `/hotel-management`, `/school-management`                                                        | Product page: features, modules, ideal for, integrations, FAQ, "Request a demo"    |
| `/services` + `custom-software`, `web-development`, `api-integration`, `cloud-solutions`, `mobile-app-development`, `ai-data-solutions` | Service page: deliverables, process, technologies, FAQ                             |
| `/industries`                                                                                                                           | Retail, Hospitality, F&B, Manufacturing, Distribution, Education, Healthcare       |
| `/about`                                                                                                                                | Story, mission (`/about#mission`), vision, track-record stats, values              |
| `/careers`                                                                                                                              | Open roles (placeholders)                                                          |
| `/blog` + 3 posts                                                                                                                       | Written in MDX                                                                     |
| `/case-studies` + 3                                                                                                                     | School system (2,000+ students), multi-vendor marketplace, hospital & pharmacy ERP |
| `/faq`                                                                                                                                  | General and product FAQs                                                           |
| `/docs`                                                                                                                                 | Documentation (coming soon)                                                        |
| `/contact`                                                                                                                              | Contact form                                                                       |
| `/get-a-quote`                                                                                                                          | Quote form (`?product=erp` preselects the product)                                 |
| `/privacy-policy`, `/terms-of-service`, `/cookie-policy`                                                                                | Legal pages                                                                        |

**Redirects:** `/about-us → /about`, `/quote → /get-a-quote`, `/products/hotel → /products/hotel-management`

---

## 7. How the contact and quote forms work

```
Visitor fills in the form
   │  Zod validation in the browser (errors shown immediately)
   ▼
POST /api/contact or /api/quote
   │  1. Same-origin check → otherwise 403
   │  2. Rate limit: 5 per IP per 10 minutes → otherwise 429
   │  3. Body max 20 KB → otherwise 413
   │  4. Honeypot field filled, or submitted in under 2.5 s → treated as a bot, silently dropped
   │  5. Same Zod schema validated again on the server → 422 with field errors
   ▼
Email sent via Resend (HTML-escaped, newlines stripped from the subject)
   ▼
"Thank you" message on success
```

Key files:

- `src/lib/schemas/inquiry.ts` — validation rules (shared by client and server)
- `src/features/contact/handle-inquiry.ts` — the full pipeline
- `src/lib/email/send.ts`, `templates.ts` — sending and building the email
- `src/lib/rate-limit.ts` — rate limiter

**Security:** the API key stays on the server, email header injection is blocked, and logs never contain what visitors typed.
In development without `RESEND_API_KEY`, the email is skipped (the form still works); in production without it, the form shows a safe error message.

---

## 8. SEO

- Every page has its own title, description and canonical URL (`https://zylvexa.com/...`)
- Open Graph and Twitter cards with an auto-generated image from `/opengraph-image`
- `sitemap.xml` (all pages) and `robots.txt` (`/api/` blocked)
- Structured data (JSON-LD): Organization, WebSite, SoftwareApplication (product pages), Article (blog), BreadcrumbList, FAQPage
- Google and Bing verification via environment variables
- **Google Analytics 4** loads only when `NEXT_PUBLIC_GA_ID` is set **and** the visitor clicks "Accept" on the cookie banner
- `src/proxy.ts` returns a real `404` status for unknown URLs (e.g. `/products/xyz`), so search engines don't see "soft 404s"

---

## 9. Deployment

### Request flow

```
Internet → Cloudflare (DNS, CDN, WAF) → Nginx :443 (VPS) → Docker container 127.0.0.1:3000 (Next.js)
```

### Files

| File                           | Purpose                                                                                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Dockerfile`                   | Node 22 Alpine, multi-stage build, non-root user, built-in health check                                                                          |
| `compose.yaml`                 | Exposed only on `127.0.0.1:3000`, read-only filesystem, all capabilities dropped, 512 MB memory limit, log rotation                              |
| `nginx/zylvexa.conf`           | HTTP→HTTPS, www→apex redirect, Cloudflare real IP, HSTS, gzip, rate limit on form endpoints                                                      |
| `.github/workflows/ci.yml`     | On every push/PR: lint → format check → typecheck → unit tests → build → E2E tests                                                               |
| `.github/workflows/deploy.yml` | After CI passes: image tagged per commit (`sha-xxxxxxx`) → GHCR → SSH deploy to VPS → health check → rollback to the previous version on failure |
| `.env.example`                 | List of all environment variables                                                                                                                |

To roll back to any earlier version: GitHub Actions → Deploy → _Run workflow_ → enter the old tag in `image_tag`.

Step-by-step VPS setup is in `README.md`.

---

## 10. Testing

| Type      | File                      | What it checks                                                                 |
| --------- | ------------------------- | ------------------------------------------------------------------------------ |
| Unit      | `schemas.test.ts`         | Validation rules, header injection blocking                                    |
| Unit      | `email-templates.test.ts` | HTML escaping, subject sanitizing                                              |
| Unit      | `rate-limit.test.ts`      | Rate limiting and client IP detection                                          |
| Unit      | `handle-inquiry.test.ts`  | API: success, invalid input, honeypot, cross-origin, rate limit, email failure |
| Component | `contact-form.test.tsx`   | Form validation, submission, server error display                              |
| Unit      | `seo.test.ts`             | Sitemap, robots, metadata, JSON-LD safety                                      |
| Unit      | `route-slugs.test.ts`     | `proxy.ts` slug list matches the content                                       |
| E2E       | `pages.spec.ts`           | All pages load, metadata, product info, blog, 404, SEO files                   |
| E2E       | `navigation.spec.ts`      | Desktop mega menu, mobile menu, all internal links, hero CTAs                  |
| E2E       | `forms.spec.ts`           | Form validation, successful submit, quote preselect, API rejections            |

---

## 11. How to run

```bash
nvm install 22 && nvm use      # Node 22
corepack enable
pnpm install
cp .env.example .env.local
pnpm dev                       # http://localhost:3000
```

Other commands:

```bash
pnpm lint          # ESLint
pnpm typecheck     # TypeScript
pnpm format        # Format with Prettier
pnpm test          # Unit tests
pnpm build         # Production build
pnpm test:e2e      # E2E tests (first time: pnpm exec playwright install chromium)
```

---

## 12. How to change content

| What to change                     | File                                                                               |
| ---------------------------------- | ---------------------------------------------------------------------------------- |
| Company name, emails, social links | `src/config/site.ts`                                                               |
| Products                           | `src/config/products.ts`                                                           |
| Services                           | `src/content/services.ts`                                                          |
| Industries                         | `src/content/industries.ts`                                                        |
| Mission, values, FAQ, job openings | `src/content/company/index.ts`                                                     |
| Case studies                       | `src/content/case-studies/index.ts`                                                |
| Navigation menu                    | `src/config/navigation.ts`                                                         |
| New blog post                      | Create `src/content/blog/<slug>.mdx` + add an entry in `src/content/blog/index.ts` |

⚠️ When adding a new product, service, case study or blog post, also add its slug to **`src/config/route-slugs.ts`**, otherwise the page returns 404 (a unit test catches this).

---

## 13. Remaining before launch

**Content (in code):**

- [ ] Have the CEO approve the updated message wording (`ceoMessage` in `src/content/company/index.ts`)
- [ ] Confirm testimonial clients are happy to stay quoted, and that the team list is current
- [ ] Confirm the case-study figures and company stats taken from globix.tech; get client approval before naming anyone
- [ ] Career openings are placeholders — add real roles or empty the list
- [ ] Have the privacy, terms and cookie policies legally reviewed, then remove `LegalDraftNotice`
- [ ] Confirm the email addresses in `src/config/site.ts` and add social profiles

**Infrastructure (needs your accounts):**

- [ ] Create the GitHub repository and push the code
- [ ] GitHub secrets: `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, `VPS_HOST_FINGERPRINT`
- [ ] Contabo VPS: deploy user, `/opt/zylvexa/app`, `.env`, Nginx config, confirm port 3000 is free (possible clash with G_POS)
- [ ] Cloudflare: DNS, SSL "Full (strict)", Origin Certificate, rate-limiting rule
- [ ] Firewall: allow 80/443 only from Cloudflare IPs
- [ ] Resend: verify the domain, create an API key
- [ ] Google Search Console and Bing Webmaster Tools

---

## 14. Content reused from the old website (globix.tech)

**Taken over** (fits an international software company):

- **School Management** added as a fifth product (`/products/school-management`): admissions, attendance (mobile, biometric/RFID), exams and GPA, online fees, SMS, admin/teacher/guardian apps, curriculum FAQ
- **POS:** offline mode, multi-register and thermal printing, predictive reordering, SMS invoices, bKash/Nagad payments
- **ERP / E-commerce:** supply chain, VAT, multi-vendor marketplaces with seller analytics, bKash/Nagad
- **New services:** Mobile App Development, AI & Data Solutions; Cloud became **Cloud & Infrastructure** (server management, networking, security, penetration testing)
- **Education** industry; Healthcare now mentions hospital & pharmacy ERP
- **Case studies:** the three real deployments (replacing the placeholder examples), client names withheld
- **CEO message** from Syed Mominul Islam on the About page (`/about#leadership`), with "GlobixTech" changed to "Zylvexa" in the quote
- **Former name:** About page and Organization structured data (`alternateName`) say Zylvexa was formerly Globix Tech, so search engines and returning customers connect the two brands
- **Company:** stats (5+ years, 100+ projects, 80+ clients), Uttara, Dhaka address and phone (footer, contact page, Organization structured data), "transparent pricing", "on-time delivery" and "dedicated support", mission/vision wording, Python, Vue.js and AWS in the tech stack

**Not taken over:**

- **Testimonials** — the quotes name "GlobixTech"; rewording real people's quotes for a new brand isn't appropriate
- **BDT school pricing** — too market-specific for an international site; better handled in quotes
- **R&D Lab / academic publishing assistance** — off-focus for a software and SaaS brand
- **"Bangladesh-only" positioning** and the old `info@globix.tech` email

## 15. Media and content reused from the old source code (`globixtech_frontend`)

| What                                | Where it went                                                | Notes                                                                                                                     |
| ----------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| 11 video clips                      | Product and service page heroes; homepage "See it in action" | Re-encoded from ~100 MB to 13 MB total; lazy-loaded, play only while visible, pause button, reduced-motion aware          |
| Poster frames and 6 industry stills | `/industries`, case studies, blog covers                     | Taken from the clips; served as AVIF/WebP by Next.js                                                                      |
| CEO and founder photos              | About page                                                   | Founder message from Nasir Uddin added (lightly edited, brand updated)                                                    |
| 9 team members                      | About page "Our team"                                        | Names, roles and photos from the old team section                                                                         |
| 3 testimonials                      | Homepage                                                     | Quoted word for word (they mention GlobixTech, the former name)                                                           |
| 4 blog posts                        | `/blog`                                                      | IT consulting ROI, custom e-commerce vs SaaS, school management, inventory features — brand updated, internal links added |
| Count-up stats animation            | Homepage showcase, About band                                | Rebuilt with Motion; final value server-rendered                                                                          |

**Left out:** clips with the Globix logo or "Secure Locker" branding, a clip showing an Instagram screen, the R&D Lab footage (63 MB), 57 MB of AI-generated frames, the mobile-apps mockup (it has a fake checkerboard background baked in), Unsplash-hotlinked blog images, two blog posts that duplicate existing ones, school pricing in BDT, the admin/login pages, `.env` and `submissions.json` (customer submissions — not copied).

**Production fix found while testing:** the container's filesystem is read-only, so Next.js couldn't cache optimized images. The Dockerfile now creates `.next/cache` and `compose.yaml` mounts an `image-cache` volume there. `/media` files get a 7-day browser cache.

## 16. Official brand assets (from `Content/`)

| Source file                          | Used as                                                                                                                                                               |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `logo.png` (full lockup with slogan) | `public/images/brand/logo.png` (search-engine logo); cropped into `wordmark.png` (header) and `wordmark-white.png` (footer, navy letters turned white, blue "x" kept) |
| `icon.png` ("Z" mark)                | Header/footer mark, `favicon.ico`, `icon.png` (512px), `apple-icon.png` (180px, white background for iOS), social share image                                         |
| `CEO.webp`                           | CEO portrait on About (square crop that also removes a small AI-sparkle watermark)                                                                                    |
| `Founder and Managing Director.jpeg` | Founder portrait on About                                                                                                                                             |

The slogan **"Engineering Intelligent Business Solutions."** now appears in the footer and on the social share image (`siteConfig.slogan`). The hand-drawn placeholder SVG logo was removed.

**Cache gotcha found while testing:** overwriting a photo under the same filename kept showing the old one, because the image optimizer caches by URL. The new portraits use new names (`syed-mominul-islam.jpg`, `nasir-uddin.jpg`); the README now says to always use a new filename when replacing media.

## 17. Notable decisions and fixes

- **Next.js 16 Cache Components:** `dynamicParams` isn't allowed, and calling `notFound()` after streaming starts keeps a 200 status. Fix: `src/proxy.ts` catches unknown slugs before rendering and returns a 404.
- **OG image:** a page-level `openGraph` replaces the inherited image, so `buildMetadata()` adds the image explicitly.
- **Footer year:** Cache Components doesn't allow a bare `new Date()` during prerendering, so it uses `"use cache"`.
- **jsdom 26:** newer versions don't run on Node 20.
- **In-memory rate limiter:** fine for a single container; running multiple containers later would need Redis.
- **No Laravel backend:** as the plan decided, Next.js handles the website; the POS, ERP and Hotel apps stay separately deployable.
