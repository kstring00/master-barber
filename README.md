# Master Appointment-Business Website Template

A production-quality, mobile-first website template for local appointment-based
businesses — built and demoed as a premium barbershop, architected to be
cloned and customized for a **specific** business in under an hour.

This repository is the **master**. It is never deployed as-is for a real
client. Every real client gets their own clone and their own Vercel project:

```
master-appointment-business
       │
       ├── clone → kings-cuts        (own repo, own Vercel project)
       ├── clone → fade-house        (own repo, own Vercel project)
       └── clone → elite-barbers     (own repo, own Vercel project)
```

Changes to one client's clone never affect another client's site, and
changes to the master never retroactively touch a client clone (you'd pull
updates deliberately if you want them).

The site is a **customer-facing showroom**, not a scheduling system. Every
"Book" button hands the customer off to whatever appointment platform the
business already uses (Booksy, Square, Vagaro, Fresha, Calendly, or any
other booking URL) — see [Booking architecture](#booking-architecture).

---

## Tech stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first config, no `tailwind.config.js` needed)
- **next/font** for optimized, self-hosted Google Fonts (no layout shift)
- **next/image** for responsive, lazy-loaded photography
- **next/og** (`ImageResponse`) to auto-generate the favicon, apple-icon, and
  Open Graph share image directly from the business config — no design
  files to export per client
- Zero backend, zero database. It's a static-friendly marketing site that
  deploys cleanly to Vercel's free tier.

---

## Architecture: content is not in the components

The entire premise of this template is that **cloning it should mean editing
data files, not components.** Nothing barbershop-specific should ever need
to change inside `/components`.

```
config/
  business.ts        ← the one file every clone touches first
data/
  services.ts         ← price list
  staff.ts             ← team / barbers
  gallery.ts           ← recent-work photos
  reviews.ts           ← testimonials
  promotions.ts        ← current offers
lib/
  booking.ts           ← the booking-URL fallback engine (see below)
  structuredData.ts     ← builds LocalBusiness JSON-LD from config
  nav.ts / utils.ts      ← shared helpers (formatting, hours, etc.)
types/
  index.ts             ← the content model — generic, not barber-specific
components/
  Header/ Hero/ TrustBar/ Services/ Team/ Gallery/ Promotions/
  Reviews/ HowItWorks/ Location/ BookingCTA/ Footer/ ui/
  → all pure, presentational, driven entirely by props
app/
  layout.tsx, page.tsx, icon.tsx, apple-icon.tsx, opengraph-image.tsx,
  robots.ts, sitemap.ts
```

If you find yourself editing a file under `/components` to rebrand a clone,
that's a bug in the master — file it and fix it by moving that value into
`/config` or `/data` instead.

The content model (`types/index.ts`) is intentionally generic: `Service`,
`StaffMember`, `GalleryItem`, `Review`, `Promotion` — not `Haircut` or
`Barber`. The demo copy is barbershop-flavored, but the shapes underneath
would work just as well for a nail salon, lash studio, or hair salon. See
[Beyond barbershops](#beyond-barbershops).

### Graceful degradation

Every optional field in `BusinessConfig` is designed to disappear cleanly
when omitted — no empty boxes, no "undefined" text, no broken images:

- No `logo`? The header renders a text wordmark instead.
- No `googleRating`? The rating chip in the hero, trust bar, and reviews
  section all just don't render.
- No `parkingNotes`? The parking line in Location and the trust-bar chip
  both disappear.
- No staff `photo` / no gallery `image` / no hero `heroImage`? Each one
  falls back to tasteful placeholder art (a tone-on-tone gradient with a
  monogram) instead of a broken `<img>` — so a clone still looks finished
  before real photography is dropped in.

---

## Booking architecture

The site never hard-codes a Booksy/Square/Vagaro/Fresha URL inside a
component. Every "Book" button calls one helper:

```ts
import { getBookingUrl } from "@/lib/booking";

const url = getBookingUrl({ business, service, staff });
```

Fallback priority (first match wins):

1. **Exact staff + service URL** — `staff.serviceBookingUrls[service.id]`
2. **Service-specific URL** — `service.bookingUrl`
3. **Staff-specific URL** — `staff.bookingUrl`
4. **Main business booking URL** — `business.bookingUrl` (always required,
   the guaranteed fallback)

This means you can launch a clone with just one URL (`business.bookingUrl`)
and every button already works. As the client's booking platform exposes
more specific links (e.g. Booksy lets you deep-link to one barber, or one
service), add them to `data/staff.ts` / `data/services.ts` and those buttons
automatically get more specific — no component changes.

To switch providers entirely, change two fields in `config/business.ts`:

```ts
bookingProvider: "square", // "booksy" | "square" | "vagaro" | "fresha" | "calendly" | "acuity" | "other"
bookingUrl: "https://book.squareup.com/appointments/...",
```

---

## How to create a new client site

1. **Clone the master repository** into a new repo for the client (e.g.
   `kings-cuts`). Don't fork-and-PR back — this is a one-way clone.
2. **Rename the project** — update `name` in `package.json` and the repo
   name itself.
3. **Update the business configuration** — fill in every field in
   `config/business.ts`: name, tagline, contact info, address, hours, brand
   colors, Google rating, socials, and the booking provider + URL.
4. **Replace logo/branding** — drop a logo file in `/public` (e.g.
   `/logo.svg`) and set `business.logo` to that path. If the client has no
   logo yet, leave it unset — the header's text wordmark looks intentional
   on its own.
5. **Add services** — edit `data/services.ts` with the client's real menu
   and pricing.
6. **Add staff** — edit `data/staff.ts` with real barbers/stylists, bios,
   specialties, and (if available) per-person booking links.
7. **Replace gallery images** — drop photos in `public/images/gallery/` and
   point each `data/gallery.ts` item's `image` field at the new path (see
   `public/images/README.md` for the full convention).
8. **Insert booking URLs** — at minimum `business.bookingUrl`; add
   service/staff-specific URLs as they become available.
9. **Add real reviews and business info** — edit `data/reviews.ts`,
   `data/promotions.ts`, and the `googleRating` / `googleReviewCount` /
   `googleMapsUrl` fields.
10. **Test mobile** — run `npm run dev` and check the site at ~375px width.
    Confirm the sticky mobile booking bar, tap targets, and no horizontal
    scroll.
11. **Turn off preview mode when approved** — flip `previewMode: false` in
    `config/business.ts` once the client signs off (see below).
12. **Deploy to a separate Vercel project** — connect the client's repo to
    its own Vercel project. Never deploy a client clone from a branch of the
    master.

### Where everything customizable lives

| What | File |
| --- | --- |
| Business identity, contact, hours, brand colors, booking provider | `config/business.ts` |
| Price list | `data/services.ts` |
| Team / barbers | `data/staff.ts` |
| Recent-work photos | `data/gallery.ts` |
| Testimonials | `data/reviews.ts` |
| Offers / promotions | `data/promotions.ts` |
| Header/footer nav links | `lib/nav.ts` |
| Booking fallback logic | `lib/booking.ts` |
| Photos | `public/images/...` (see `public/images/README.md`) |

---

## Prospect preview mode

Before a business agrees to use their site, set:

```ts
// config/business.ts
previewMode: true,
```

This:

- Adds `noindex, nofollow` (via `app/robots.ts` and page metadata) so the
  preview never gets indexed by search engines.
- Shows a small, subtle line in the footer noting it's a concept preview.
- Leaves everything else fully realistic — this is meant to look 80–90%
  finished when you show it to the owner.

Flip it to `false` once they approve and you're ready to go live.

---

## SEO & performance

- `LocalBusiness`/`HairSalon` JSON-LD structured data generated from
  `config/business.ts` (`lib/structuredData.ts`), including address,
  opening hours, and aggregate rating when available.
- Per-page metadata + Open Graph/Twitter cards, with a canonical URL from
  `business.siteUrl`.
- Favicon, apple-icon, and OG share image are all generated at build time
  from the live brand colors and business name (`app/icon.tsx`,
  `app/apple-icon.tsx`, `app/opengraph-image.tsx`) — no manual export step.
- Semantic landmarks (`header`, `main`, `nav`, `footer`), skip-friendly
  heading order, and `aria-label`s on icon-only controls.
- Visible focus states everywhere (`:focus-visible`), reduced-motion
  support, and tap targets sized for mobile (44px minimum).
- Fonts loaded via `next/font` (self-hosted, no render-blocking requests).

---

## Beyond barbershops

The data model doesn't know what a "haircut" is. `Service`, `StaffMember`,
`GalleryItem`, `Review`, and `Promotion` are generic enough to repurpose this
same master for a nail salon, lash studio, brow studio, or hair salon —
swap the demo copy in `/data`, adjust `lib/structuredData.ts`'s schema.org
`@type` (e.g. `NailSalon`, `BeautySalon`), and the components need no
changes.

---

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint    # ESLint
npm run build   # production build + type check
```

## Deployment

This is a standard Next.js App Router project — connect the repo to a new
Vercel project and deploy. No environment variables or database are
required. Set `business.siteUrl` in `config/business.ts` to the client's
production domain before going live so metadata, canonical URLs, and
structured data resolve correctly.
