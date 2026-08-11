# Image drop-in guide

This folder is where a client clone's real photography goes. Nothing in the
components needs to change — just add a file here and point the matching
`image` / `photo` field in `/data` or `/config/business.ts` at its path.

- `hero/` — one editorial, high-res shot for the homepage hero (portrait or
  landscape both work; the hero crops to fill). Referenced from
  `app/page.tsx` via the `heroImage` prop on `<Hero />`.
- `staff/` — one photo per barber, roughly square or 4:5. Referenced from
  each staff member's `photo` field in `data/staff.ts`.
- `gallery/` — recent-work shots, square crops read best. Referenced from
  each item's `image` field in `data/gallery.ts`.
- `services/` — optional per-service thumbnails, referenced from `image` in
  `data/services.ts`.

Until a real photo is added, every one of these slots renders tasteful
placeholder art instead of a broken image — so the site looks intentional
at every stage of a clone.
