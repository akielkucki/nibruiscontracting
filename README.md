# Nibruis Contracting: drywall, painting & flooring site

The lead-generation site for Nibruis Contracting (PA HIC #PA242055), a Bucks County, PA interior-finishing contractor. It's built with
Next.js 16 (App Router, Cache Components), Tailwind CSS v4 and Motion for React.

The visual system is built from the Nibruis logo (near-black, off-white and one construction-yellow accent),
a single typeface, pill buttons and rounded photo tiles, plus the company's own project photos. The design decisions,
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

All forms go through the Server Action in `app/actions.ts`, which validates the input, drops bots that tick a
hidden checkbox, and posts the lead to a Discord channel.

### Receiving leads

Set `DISCORD_WEBHOOK_URL` to the channel's webhook link:

- **On this computer:** in `.env.local` (not committed).
- **On the live site:** in the host's environment variables, then redeploy. The forms can't deliver without it.

Keep the link private, because anyone who has it can post to the channel. If it leaks, delete the webhook in
Discord (channel settings → Integrations → Webhooks), make a new one and update both places.

Each message is titled "New website lead" and lists every answer, plus which form was used and how the
visitor found the site. If a lead can't be delivered, the visitor sees an error with the phone number and
the lead is written to the server log.

## Customize

| What | Where |
|------|-------|
| Business name, phone, hours, license, rating, owner, stats | `lib/site.ts` |
| Service copy, FAQs, page H1s | `lib/services.ts` |
| Before/after projects, promises, process steps, FAQ | `lib/content.ts` |
| Project photos (files in `assets/projects/`) | `lib/images.ts` |
| Home hero video (`public/media/`) and poster (`assets/hero/`) | `components/sections/HeroVideo.tsx` |
| Logo (inline SVG) and favicon | `components/Logo.tsx`, `app/icon.svg` |
| Colors, type utilities (`headline`, `tone-dark`, `tone-light`) | `app/globals.css` (`@theme`) |
| Link preview image (1200×630) | `app/opengraph-image.jpg` |
| Privacy page | `app/privacy/page.tsx` |
| `NEXT_PUBLIC_SITE_URL` | Live address. Link previews, the sitemap and canonical links need it (picked up automatically on Vercel) |

> **Before launch:** the hours, founding year, warranty
> terms and the flooring, electrical and HVAC stock photos are still placeholders. The full checklist is in
> [docs/design-reference.md §6](docs/design-reference.md#6-launch-checklist-content-to-swap).
> Publish real reviews only.

## Structure

```
app/
  page.tsx                  Home: video hero + form, services, before & after, estimate
  services/{drywall,painting,flooring,electrical,hvac}/page.tsx
  estimate/page.tsx         Dedicated funnel page
  actions.ts                Sends form leads to Discord
  privacy/page.tsx          Privacy policy
  opengraph-image.jpg       Link preview image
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
  motion/                   MotionProvider
  ui/                       Icons, CTA buttons, service tiles, step numbers, section headings
lib/                        Site config, content, lead validation
```

## Notes

- Motion respects the visitor's OS "reduce motion" setting (`MotionConfig reducedMotion="user"`).
  Sections are never hidden or faded in on scroll.
- `LocalBusiness` JSON-LD is emitted on every page.
