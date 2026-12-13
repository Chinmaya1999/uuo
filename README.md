# UUO Innovation — corporate website

Next.js (App Router) · TypeScript · Tailwind v4 · Framer Motion (light, purposeful motion; respects reduced-motion). No scroll-jacking libraries — mobile-first.

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL and CONTACT_WEBHOOK_URL
npm run dev                  # http://localhost:3000
npm run build && npm start
```

## Edit content (no fake data is rendered)
| File | What |
|---|---|
| `src/data/site.ts` | email / phone / address / socials / impact figures — empty values are hidden |
| `src/data/ventures.ts` | napEazy, BulkBuyers, Adihuman. Add approved photography with `image: "/images/x.jpg"` |
| `src/data/services.ts` | the six solutions and their detail pages. The detail copy is a draft to confirm before launch |
| `src/data/posts.ts` | Insights articles (empty = honest empty state) |

## Before launch checklist
- [ ] Confirm the solutions and their technology lists in `services.ts`
- [ ] Add contact details + socials in `site.ts`; add only verified impact figures
- [ ] Set `CONTACT_WEBHOOK_URL` and test a real submission
- [ ] Replace Privacy / Terms placeholders with counsel-reviewed text
- [ ] Add approved product / manufacturing photography
- [ ] Rate limiting in `api/contact` is per-instance; use a shared store (Redis/Upstash) at scale

## Logo
`public/logos/uuo-logo.png` is the original. `uuo-logo-480.png` is a proportional copy used in the UI.

## Photography
Images in `public/images/` were taken from the ventures' own public websites (napeazy.com product/lifestyle photos,
adihuman.com banner crop, bulkbuyers.in). Confirm you hold the rights, and replace as better photography becomes available.
- `bulkbuyers-*.jpg` look AI-generated (Gemini watermark on a sibling image) — replace with real sourcing/factory photos.
- The BulkBuyers site's "team" image shows invented people; it was deliberately **not** used.
- No videos exist on the three sites. The hero uses a slow cross-fading photo reel (`HeroReel.tsx`) instead; drop a real
  video into `public/videos/` and swap it in when you have one.
- Next's image cache is linked to `~/.cache/uuo-next-cache` (`scripts/link-cache.mjs`) because FAT/exFAT drives break it.
