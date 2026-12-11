# Nibruis Contracting: drywall, painting & flooring site

The lead-generation site for Nibruis Contracting (PA HIC #PA242055), a Bucks County, PA interior-finishing contractor. It's built with
Next.js 16 (App Router, Cache Components), Tailwind CSS v4 and Motion for React.

The visual system is built from the Nibruis logo (off-white, near-black and construction yellow; a wide
headline face that echoes the wordmark) and the company's own before/after photos. The design decisions,
funnel and research behind them are in
**[docs/design-reference.md](docs/design-reference.md)**.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # every route prerenders as static HTML
```

## The funnel

Every page offers the same two actions and nothing that competes with them:

- **Call:** a tap-to-call number in the header, hero, estimate section, footer and the sticky mobile bar
- **Request an Estimate:** a short form (service, name, phone, ZIP) in the hero, a fuller form
  in the closing estimate section, and the dedicated `/estimate` page

All forms post to one Server Action, `app/actions.ts`, which validates input, rejects spam with a
honeypot field and delivers the lead.

### Receiving leads

Set `LEAD_WEBHOOK_URL` (in `.env.local` or your host's env settings) to any endpoint that accepts
a JSON POST: Zapier, Make, n8n, a CRM webhook, or an email service's inbound hook. Each lead
looks like this:

```json
{
  "services": ["flooring", "painting"],
  "name": "Jane Smith",
  "phone": "2155550123",
  "zip": "18940",
  "email": "jane@example.com",
  "timeline": "Within a month",
  "details": "Basement: drywall + LVP",
  "source": "service-flooring-hero",
  "receivedAt": "2026-12-10T14:31:45.537Z"
}
```

Without the variable, leads are printed to the server console so you can test locally.
`source` tells you which form on which page produced the lead.

## Customize

| What | Where |
|------|-------|
| Business name, phone, hours, license, rating, owner, stats | `lib/site.ts` |
| Service copy, FAQs, page H1s | `lib/services.ts` |
| Before/after projects, promises, process steps, FAQ | `lib/content.ts` |
| Project photos (files in `assets/projects/`) | `lib/images.ts` |
| Home hero video (`public/media/`) and poster (`assets/hero/`) | `components/sections/HeroVideo.tsx` |
| Logo (inline SVG) and favicon | `components/Logo.tsx`, `app/icon.svg` |
| Colors, type utilities (`headline`, `label-caps`) | `app/globals.css` (`@theme`) |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and JSON-LD |

> **Before launch:** the phone number (a fictional 555 number), email, base town, hours, warranty
> terms and the flooring page's stock photo are still placeholders. The full checklist is in
> [docs/design-reference.md §6](docs/design-reference.md#6-launch-checklist-content-to-swap).
> Publish real reviews only.

## Structure

```
app/
  page.tsx                  Home: video hero + form, services, before & after, estimate
  services/{drywall,painting,flooring}/page.tsx
  estimate/page.tsx         Dedicated funnel page
  actions.ts                Lead Server Action
  sitemap.ts, robots.ts, icon.svg, not-found.tsx
assets/projects/            Before/after photos (identical crops per pair)
assets/hero/                Poster frame for the home hero video
public/media/               Home hero video loop (1080p and 720p)
components/
  Logo.tsx                  Traced horizontal lockup (inline SVG)
  layout/                   Header, Footer, MobileCtaBar
  sections/                 HomeHero (+ HeroVideo), Hero (service pages), ServicesGrid, BeforeAfter, Process, Faq, EstimateSection
  pages/ServicePage.tsx     Shared service-page template
  forms/EstimateForm.tsx    Compact and full estimate forms
  motion/                   MotionProvider, Reveal, FadeIn
  ui/                       Icons, CTA buttons, section headings
lib/                        Site config, content, lead validation
```

## Notes

- Motion respects the visitor's OS "reduce motion" setting (`MotionConfig reducedMotion="user"`).
  A `<noscript>` rule keeps scroll-reveal content visible without JavaScript.
- `LocalBusiness` JSON-LD is emitted on every page.
