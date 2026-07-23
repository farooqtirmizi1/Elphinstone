# Elphinstone

Marketing website for **Elphinstone** (formerly **Flexible Benefits Systems, Inc. / FBSI**) — a third party administrator and recordkeeper for qualified retirement plans.

Built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS**, and exported as a fully static site that deploys to any static host.

## Design

The aesthetic is inspired by modern trust/fintech sites (clean, spacious, card-driven, a deep-navy + teal/aqua palette) with a heritage twist: **serif display headlines** (Fraunces) over a clean sans body (Inter), and a **muted-gold accent** to signal permanence and craft.

| Token | Value | Use |
| --- | --- | --- |
| Navy | `#0C2434` | Primary dark surfaces, headings |
| Teal | `#17A2AE` / `#3BBAC4` | Accents, links, icons |
| Gold | `#C6A15B` | Serif emphasis, primary CTAs |
| Paper | `#FAF7F1` | Warm page background |

## Pages

- **Home** (`/`) — hero, services overview, values, process, advisor partnership, CTA
- **Services** (`/services`) — detailed breakdown of the six service lines with in-page anchors
- **About** (`/about`) — firm story, FBSI → Elphinstone timeline, principles
- **Contact** (`/contact`) — contact details and an enquiry form (composes a pre-filled email; no backend required)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build    # static export to ./out
```

The site is configured with `output: "export"` in `next.config.mjs`, so `npm run build` produces a static `out/` directory. Serve it with any static file server, or deploy to GitHub Pages, Netlify, Vercel, S3/CloudFront, etc.

```bash
npx serve out    # quick local preview of the static build
```

## Project structure

```
app/
  layout.tsx        # fonts, metadata, header/footer shell
  page.tsx          # home
  services/page.tsx
  about/page.tsx
  contact/page.tsx
  sitemap.ts
  globals.css       # Tailwind layers + design tokens/utilities
components/          # Header, Footer, Logo, Icons, Reveal, CTA, PageHero, ContactForm
lib/site.ts         # centralized site content (nav, services, stats, values, contact)
public/             # favicon, robots.txt
```

Most editable copy (navigation, services, stats, contact info) lives in **`lib/site.ts`** so content changes don't require touching layout code.

## Notes

- Content is illustrative placeholder copy for the rebrand. Update contact details, addresses, and any figures in `lib/site.ts` before going live.
- The contact form is client-only (opens the visitor's email client with a pre-filled message). Wire it to a form endpoint or serverless function when a backend is available.
