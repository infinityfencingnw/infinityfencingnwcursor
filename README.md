# Infinity Fencing NW website

The marketing website for [Infinity Fencing NW](https://www.infinityfencingnw.com), a veteran-owned, licensed and insured fence contractor in Poulsbo, WA serving Kitsap, Clallam, Jefferson, Mason and Pierce Counties. *Nice fences. Nice people.*

The home page opens with an auto-playing cartoon of a fence being built in front of Mount Rainier and Puget Sound: an auger digs the post holes, the concrete truck rolls in, a flatbed delivers lifetime metal posts that get set in concrete, rails and cedar pickets go up, and a happy homeowner (and dog) celebrate the finished fence. It loops, pauses when off screen, has a pause button and step controls, and shows the finished fence for visitors who prefer reduced motion. Right below it is a quick instant-estimate strip.

## What's inside

| Page | Path |
| --- | --- |
| Animated home page, quick estimate, services, FAQs and contact form | `/` |
| Services overview and one page per service | `/services`, `/services/[slug]` |
| Instant fence cost estimator (same rates as the current site) | `/estimate` |
| Filterable project gallery with lightbox | `/gallery` |
| Service area pages for 8 Kitsap County communities | `/service-areas`, `/service-areas/[slug]` |
| Contact page and privacy policy | `/contact`, `/privacy-policy` |

Built with Next.js (App Router, TypeScript), Tailwind CSS and shadcn/ui. Every page is statically prerendered.

### SEO / Local SEO / AI search (AEO) features

- Unique title, meta description, canonical URL (no trailing slash), Open Graph and Twitter cards on every page
- Structured data (JSON-LD): `HomeAndConstructionBusiness`/`GeneralContractor` (legal name Infinity Fencing North West LLC, DBA, NAP, hours Mo–Su 08:00–18:00, areaServed, knowsAbout, sameAs, WA L&I id); `WebSite`; `Service`; `FAQPage`; `BreadcrumbList`; `HowTo`; `ImageGallery`
- Generated `sitemap.xml` with `<lastmod>`, `robots.txt` allowing major search + AI crawlers (blocks `/api/`), web manifest, favicons and branded OG image
- Service pages, Kitsap city/county pages (incl. Indianola, Keyport, Manchester, Olalla), `/pricing`, `/faq`, `/guides/fence-materials`, gallery captions
- Online Estimator preserved at `/estimate` with clear ballpark vs on-site quote copy
- Permanent redirects from old Squarespace URLs (`/online-estimator`, `/privacypolicy`, `/cart`)
- Descriptive image alts/captions, AVIF/WebP, priority/`fetchPriority` on key heroes, long-lived image caching
- FAQ answers remain in HTML when collapsed; `public/llms.txt` for AI assistants
- Semantic HTML, skip link, accessible navigation and reduced-motion support

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open the URL printed in the terminal (http://localhost:3000 by default).

Other scripts: `npm run build` (production build), `npm start` (serve the build), `npm run lint`.

## Configuration

All business details (phone, email, hours, address, social links) live in `src/lib/site.ts`. Services, service areas, gallery photos, FAQs and estimator rates live alongside it in `src/lib/`.

Project photos are in `public/images/projects/`. The two temporary-fence photos in `public/images/stock/` are Creative Commons images (credited on the page, with links to the source and license); swap them for your own job photos when you have some, and remove the `credit` field in `src/lib/gallery.ts`.

Environment variables (all optional):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL. Defaults to `https://www.infinityfencingnw.com`. |
| `RESEND_API_KEY` | Sends contact form submissions by email through [Resend](https://resend.com). Without it, the form opens the visitor's email app with the message pre-filled. |
| `CONTACT_TO_EMAIL` | Where form submissions go. Defaults to `build@infinityfencingnw.com`. |
| `CONTACT_FROM_EMAIL` | Sender address (must be on a domain verified in Resend), e.g. `Infinity Fencing NW <website@infinityfencingnw.com>`. |

## After launch checklist

1. Point the `infinityfencingnw.com` domain at the new host.
2. Add the site to [Google Search Console](https://search.google.com/search-console) and submit `https://www.infinityfencingnw.com/sitemap.xml`.
3. Make sure the name, phone number, hours and service area on your Google Business Profile match `src/lib/site.ts` exactly.
4. Link your Google Business Profile, Instagram, TikTok and YouTube back to the site.
