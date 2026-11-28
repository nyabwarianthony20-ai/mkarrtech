# MKARR TECH — Corporate Website

Production website for **MKARR TECH**, an ICT company providing reliable, innovative, and
affordable technology solutions. Built with Next.js (App Router), TypeScript, Tailwind CSS, and
shadcn/ui.

## Tech Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript** (strict mode)
- **Tailwind CSS v4**
- **shadcn/ui** (Radix primitives) + **Lucide React** icons
- **Framer Motion** for subtle animation
- **React Hook Form + Zod** for form handling and validation
- **Resend** for transactional contact-form email

## Project Structure

```
src/
  app/
    page.tsx              Home
    about/                About Us (mission, vision, values, leadership)
    services/              Services (all 11 service offerings)
    products/              Products & Solutions
    industries/            Industries We Serve
    contact/                Contact Us (form + contact details)
    api/contact/route.ts  Contact form submission handler (Resend)
    sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
    not-found.tsx          Custom 404
  components/
    brand/                 Logo, logo mark, social icons
    layout/                Site header (nav) and footer
    shared/                Reusable section/UI components (cards, CTA, forms, etc.)
    ui/                     shadcn/ui primitives
  lib/
    site-config.ts          Company info, contact details, nav links (single source of truth)
    services-data.ts        Services content
    products-data.ts        Products content
    industries-data.ts      Industries content
    contact-schema.ts       Zod schema shared by the form and the API route
public/
  brand/                   Standalone logo SVGs (light/dark, mark-only/full lockup)
  images/team/             Leadership photos
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.example` to `.env.local` and fill in values:

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | For contact form email | API key from [resend.com](https://resend.com) |
| `CONTACT_EMAIL_FROM` | For contact form email | A sending address verified in your Resend account, e.g. `MKARR TECH <noreply@mkarrtech.com>` |
| `CONTACT_EMAIL_TO` | Optional | Inbox that receives inquiries. Defaults to the email in `src/lib/site-config.ts` |

**Without these variables**, the contact form still validates and submits normally, but the API
route returns a clear, honest "not fully configured" message instead of pretending to send an
email — visitors are pointed to WhatsApp/phone/email instead. Nothing fails silently.

The contact API route also includes basic in-memory rate limiting (5 submissions per 10 minutes
per IP) and a honeypot field to deter spam. The rate limiter is per-instance and resets on
redeploy — fine for a single-instance deployment (e.g. Vercel's default), but if you scale to
multiple instances, replace it with a shared store (Upstash Redis, etc.) per the comment in
`src/app/api/contact/route.ts`.

## Scripts

```bash
npm run dev      # Start dev server (Turbopack)
npm run build    # Production build
npm run start    # Start production server (after build)
npm run lint     # ESLint
```

## Deployment

Designed for [Vercel](https://vercel.com) (zero-config), but works on any Node.js host that
supports Next.js. Steps:

1. Push to a Git repository.
2. Import the project into Vercel (or run `vercel`).
3. Add the environment variables above in your hosting provider's dashboard.
4. Deploy. `npm run build` is run automatically.

For other hosts: `npm run build && npm run start` (Node 20+ recommended).

## Stock Photography

`public/images/photos/` contains free-to-use photos from [Unsplash](https://unsplash.com),
licensed under the [Unsplash License](https://unsplash.com/license) (free for commercial use, no
attribution required). They're used as supporting imagery on the Home, About, Services, Products,
and Industries pages. Swap any of them out for real MKARR TECH photography (team at work,
installations, office) as it becomes available — just keep the same filenames or update the
references in the corresponding page files and `src/lib/industries-data.ts`.

## Brand Assets

The logo is implemented as a coded SVG/React component (`src/components/brand/logo.tsx` and
`logo-mark.tsx`) rather than a static image, so it stays crisp at any size and themes cleanly for
light/dark use. Standalone exported SVGs for business cards, social media, and documents live in
`public/brand/`:

- `logo-mark-dark.svg` / `logo-mark-light.svg` — monogram only, for small/square placements (app
  icons, social avatars)
- `logo-full-dark.svg` / `logo-full-light.svg` — full lockup with wordmark and tagline, for
  letterheads, presentations, and wide placements

The favicon (`src/app/icon.svg`) and the dynamic Open Graph share image
(`src/app/opengraph-image.tsx`) are both generated from the same mark, so the brand stays
consistent across browser tabs, search results, and social shares without maintaining separate
exported PNGs.

## SEO

- Per-page metadata (titles, descriptions, canonical URLs) via the Next.js Metadata API.
- `sitemap.xml` and `robots.txt` generated at `src/app/sitemap.ts` / `robots.ts`.
- Dynamic Open Graph image generated at `src/app/opengraph-image.tsx`.
- Organization structured data (JSON-LD) in `src/components/shared/json-ld.tsx`.
- Semantic HTML, descriptive `alt` text, and a logical heading hierarchy throughout.

**Not yet wired up (do before launch):** Google Search Console verification and an analytics
provider (e.g. Google Analytics, Plausible). Add the verification meta tag / analytics script to
`src/app/layout.tsx` once you've decided on a provider and addressed cookie-consent requirements
for your audience.

## Missing Business Information Required Before Launch

The following were not supplied and are currently **clearly marked placeholders** in
`src/lib/site-config.ts`. Replace them before going live — the comments in that file point to
each one:

- [x] **Official company email address** — `mkarrtech@gmail.com`
- [x] **Official phone numbers** — `+231 88 676 7416` and `+231 77 713 7435`
- [x] **Official WhatsApp number** — `+231 88 676 7416` (powers the floating WhatsApp button and
      the Contact page WhatsApp link)
- [ ] **Business address / location** (currently "Monrovia, Liberia" as a placeholder — confirm
      exact address, or confirm the city/country is even correct)
- [ ] **Operating hours** (currently a placeholder Mon–Fri schedule)
- [ ] **Social media profile URLs** (LinkedIn, Facebook, Twitter/X, Instagram) — footer social
      icons only render once a URL is present; leave blank to keep them hidden
- [ ] **Production domain** — update `siteConfig.url` in `src/lib/site-config.ts` to the real
      domain (used in metadata, sitemap, canonical URLs, and structured data)
- [ ] **Resend API key + verified sending domain** (see Environment Variables above) — required
      for the contact form to actually deliver email
- [ ] **Google Search Console / analytics** — not integrated; see SEO section above

Everything else — service descriptions, product categories, industries served, company mission
and values, and the leadership bios for Michael Karr and Eric Morris — reflects only the
information provided in the project brief. No employment history, years of experience, awards,
certifications, client names, or statistics were invented.
