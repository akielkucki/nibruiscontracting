# Design Reference Guide: Nibruis Contracting (Drywall, Painting, Flooring, Electrical & HVAC)

This guide pulls together what the best-performing home-service contractor sites do and turns it into
rules for this site. The site is built against these rules, so check here before changing a section.

## 1. What the research says

Sources: contractor and painting showcase roundups (Freshy Sites, WebFX, Hook Agency, ServiceTitan,
Webcitz, Servgrow, MarketKeep) and conversion guides (Hook Agency contact-page study, ServiceDirect).
Most of these are agency or vendor write-ups, so their stats are directional. The patterns below appear
in three or more of them.

| # | Pattern | Seen on (examples) | How we apply it |
|---|---------|--------------------|-----------------|
| 1 | **Service + city in the H1**, with the service area right under it, no slogans | Hook "first-screen rules", Petrine, Stonewood, PaintGreen ("…In San Diego, CA") | Home H1 names the work ("Walls, ceilings & floors, finished right."); the intro names Bucks County. Service-page H1s name service + area. |
| 2 | **One primary CTA in a high-contrast color**, worded for the action; the phone number is the secondary option | Five Star Painting (red on white), Tyler Mitchell (orange), Precision Painting Plus | One yellow "Request an Estimate" button per view: on the home hero it is the left-hand CTA (the hero form's submit is near-black); elsewhere it is the form submit. Header CTA is near-black (outlined off-white over the home hero); the phone is a text link. |
| 3 | **Tap-to-call in the header**, plus a sticky phone button on mobile | L.E. Burgess, MasterCraft (number above nav), Hook checklist #1 | Phone number in the header (xl+). A mobile bottom bar with Call and Request an Estimate appears after the hero and hides while a form is on screen. |
| 4 | **Short form, about five fields**. No budget, address or dates on the first touch | Hook (name, phone, email, service, ZIP), AM Painting (4 fields), Prime Painting | Hero form: service, name, phone, ZIP, plus an optional "How did you hear about us?". Full form adds email, timeline and notes (optional). |
| 5 | **Trust next to the form**: reviews, license, response-time promise | Fox Painting (persistent 4.9★ bar), Capstone (awards next to form), Hook "We reply within 15 minutes" | "Call-back within 1 business hour" under every submit. HIC number, insurance, written quotes and warranty sit in a credentials row in the footer. |
| 6 | **Real project photos**, grouped by trade; before and after | Color Wave ("Project Transformation"), DuraPro slider, Outdoor Dreams, ServiceDirect A/B test | Real Nibruis before/after pairs, side by side on desktop and stacked (before above after) on phones. Service-page heroes use a real finished photo; the home hero uses stock footage of a finished room until Nibruis has its own. |
| 7 | **Credibility badges**: license, insurance, years, project count, warranty | PaintGreen (9-yr warranty), Peralta (100% guarantee), Prime (9-yr labor and materials), Yorke | Credentials row in the footer on every page: PA HIC number, insurance, written quotes, warranty. |
| 8 | **A dedicated page per service** | Freshy, ServiceTitan, Hook, Badgerland rebuild | `/services/drywall`, `/painting`, `/flooring`, `/electrical`, `/hvac`, each with its own H1, scope list, FAQ and estimate section. |
| 9 | **Visible process, step by step** | Square Footage (5 steps), Ladies on Ladders, Freshy "How We Work" | Four steps: Request → On-site estimate → Written quote → Walkthrough. |
| 10 | **Owner or crew face** | House of Bohn (owner note), Northface (guarantee + owner photo), Wow 1 Day (smiling staff) | Not shown yet. Add a real owner or crew photo when one is available. |
| 11 | **Named service area**: towns, ZIPs | Hook (nearby cities + recent jobs), Arizona Painting (map footer) | Service area in the estimate section and footer (towns listed in the footer). |
| 12 | **Restrained palette, 3–4 colors, lots of white space** | WebFX (Groesbeck blue/yellow, Collard green), Acclaim (monochrome + photos) | Three colors from the logo: off-white, near-black, construction yellow. No secondary accents. |
| 13 | **FAQ that handles objections** | Five Star, Super Painting, Paintworks | Pricing, timing, licensing, dust and cleanup, furniture, payment. |
| 14 | **Fast and mobile-first** | WebFX (load in under 3 s), ACCLAIM, Eden | Static prerender, next/image, self-hosted fonts, motion only on transform and opacity. |

Anti-patterns the roundups called out:

- Too many competing CTAs (Hook).
- Text-heavy pages (MasterCraft).
- Headlines that hide content behind effects (Diesel).
- Inconsistent margins and photo sizes (Wow 1 Day, Ashford).
- A generic "Submit" button.

## 2. Conversion funnel

There are two doors to the same room. Every screen offers both, and nothing else competes with them.

```
            ┌──────────── CALL (tap-to-call) ─────────────────┐
Visitor ──▶ │  header • hero • mobile bar • estimate section   │ ──▶ Booked on-site estimate
            └──────── REQUEST AN ESTIMATE (form) ─────────────┘
                       hero form (4 fields) → estimate section / /estimate (full form)
```

- **Above the fold:** the H1, a real finished-project photo and the quote form with its yellow submit.
- **Home flow:** hero + form → Services (One Crew, Every Trade) → Before & After → Request an Estimate.
- **Mobile:** a sticky two-button bar (Call | Request an Estimate) appears after the hero, and hides whenever a form is already on screen.
- **After submit:** an inline confirmation says what happens next and repeats the phone number. The page doesn't reload.

## 3. Visual direction

**Feel:** an established, well-capitalized contracting firm. The logo leads: flat surfaces, crisp corners,
hairline dividers, generous space, and the completed work doing the persuading.

### Color

All three colors are sampled from the supplied logo artwork. Tokens live in `app/globals.css` (`@theme`).

| Token | Hex | Use |
|-------|-----|-----|
| `paper` | `#EBEAE5` | Logo off-white. Background for nearly every section |
| `paper-deep` | `#E2E0D9` | Photo placeholders while loading |
| `surface` | `#F7F6F3` | Form panels (flat, 1px border) |
| `ink` | `#101010` | Logo near-black. All headings and body type, the footer, section-top rules |
| `ink-soft` / `ink-muted` | `#3B3A36` / `#5F5D58` | Secondary copy (≈9:1) and captions (≈5:1) on paper |
| `rule` / `rule-strong` | `#C9C6BD` / `#8F8C84` | Hairline dividers / input borders |
| `signal` | `#F5BC00` | Logo construction yellow. **Only** the primary estimate button and occasional thin rules (top edge of form panels) |

Rules: one yellow button per view; the header estimate button is near-black. No gradients, glows,
shadows or decorative circles.

### Typography

- **Headlines:** *Archivo* at width 125 and weight 800 (`headline` utility). Wide and heavy, echoing the NIBRUIS wordmark.
- **Body and UI:** *Inter*. Neutral and readable, 15 to 20 px.
- **Functional labels:** the `label-caps` utility (wide, 11 px, +0.26em, uppercase), from CONTRACTING. Use it only for short labels: Before, After, Step 01, footer column titles.
- **Headings:** one per section, title case, no eyebrow labels above them.

### Shape, space and surface

- One 12-column grid (`container-page`, 1320 px max). Headings, copy and photos share its edges; section intros sit in columns 9 to 12.
- Square corners everywhere. Flat surfaces; structure comes from 1px hairlines, with a near-black rule at the top of each list or gallery.
- Sections run 80 px (mobile) to 112 px (desktop) top and bottom, separated by a hairline. Related items sit 8 to 24 px apart.
- No cards for content lists: services, steps, FAQs and scope items are rows and columns divided by rules.

### Logo

`components/Logo.tsx` holds the horizontal lockup as inline SVG, traced from the supplied artwork. Letterforms use
`currentColor` (near-black on paper, off-white in the footer); the diagonal and the rule stay yellow. The
favicon (`app/icon.svg`) is the yellow monogram tile from the brand sheet. Replace both with the designer's
original vector files if they become available.

### Imagery

- Project photos live in `assets/projects/` and are listed in `lib/content.ts` (`projects`).
- Each pair was cropped from the supplied composites with identical boxes, so before and after keep the same
  framing. The baked-in BEFORE/AFTER tags and branded footer bar were trimmed off; the site draws its own labels.
- Pairs sit side by side from 640 px up, and stack (before directly above after) below that.
- The flooring, electrical and HVAC pages still use stock placeholder photos until real work is photographed.
- Home hero footage: Pexels video 19227399 ("A room with blue walls and white trim", free license), re-encoded as a seamless 15 s loop in `public/media/hero-1080.mp4` and `hero-720.mp4` (phones), with its first frame as the poster in `assets/hero/hero-poster.jpg`. Replace all three with footage of a Nibruis job when available.

## 4. Motion principles (Motion for React)

Motion is quiet: content fades and lifts into place once, and nothing loops.

| Where | What | Spec |
|-------|------|------|
| Hero | Copy and form fade in; home footage fades in over its poster once playing (no autoplay under reduced motion) | y 12→0, opacity, 0.7 s, staggered 0.1 s |
| Sections | Reveal on scroll, once | y 20→0, opacity, 0.7 s, ease [0.22, 1, 0.36, 1] |
| Service chips | Check mark slides in when selected | width 0→16, 0.25 s |
| FAQ | Accordion height auto | `AnimatePresence`, 0.35 s |
| Mobile CTA bar | Slides up after the hero | spring, y 110%→0 |
| Form success | Check mark draws, then text appears | `pathLength` 0→1 |

Rules: animate only transform and opacity; `MotionConfig reducedMotion="user"`; content stays visible without JS.

## 5. Page map

- `/`: Home. Full-screen video hero (headline, two CTAs, quote form) under a transparent header, Services, Before & After, Request an Estimate.
- `/services/[drywall|painting|flooring|electrical|hvac]`: Service hero + form, What's Included, Before & After (projects tagged with that service; hidden when there are none), How It Works, FAQ, Other Services, Request an Estimate.
- `/estimate`: The dedicated funnel page: full form, call block, what happens next, credentials.
- Utility: `sitemap.xml`, `robots.txt`, LocalBusiness JSON-LD on every page.

## 6. Launch checklist (content to swap)

All business details live in [`lib/site.ts`](../lib/site.ts):

- [x] Phone (267) 456-8134 and email nibruiscontracting@gmail.com
- [ ] Base town, postal code and hours
- [ ] Legal entity name, years in business, warranty terms, certifications, call-back promise
- [x] PA Home Improvement Contractor number (PA HIC #PA242055, from the supplied photos)
- [ ] Confirm the two project titles and descriptions in `lib/content.ts` match the actual work
- [ ] Add more before/after pairs, especially flooring, and replace the flooring, electrical and HVAC stock photos
- [ ] Confirm the electrical and HVAC scope and FAQs in `lib/services.ts`, and add any electrical license or EPA 608 certification to `site.certifications`
- [ ] Original vector logo files from the designer, if available
- [ ] `LEAD_WEBHOOK_URL` env var to route form leads (Zapier, Make, CRM, or an email service)

## 7. Lead attribution

Every lead carries `heardAbout` (self-reported), `channel` (a readable summary such as "Google Ads" or
"Instagram (organic)") and `attribution` (UTM parameters, `gclid`/`gbraid`/`wbraid`, `fbclid`, landing page,
referrer, first-seen time). See [`lib/attribution.ts`](../lib/attribution.ts). The values are saved in the browser on
landing for 90 days, and a newer tagged click replaces older ones.

Link tagging:

- **Google Ads:** turn on auto-tagging (adds `gclid`) and set the account's final URL suffix to
  `utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}&utm_content={creative}`.
- **Instagram / Meta ads:** URL parameters `utm_source=instagram&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`.
- **Instagram bio / stories:** `?utm_source=instagram&utm_medium=social&utm_campaign=bio`.
- **Google Business Profile website link:** `?utm_source=google&utm_medium=organic&utm_campaign=gbp`.
- Untagged Google organic visits are recognized from the referrer.
