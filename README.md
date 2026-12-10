# Infinity Fencing NW website

The marketing website for [Infinity Fencing NW](https://www.infinityfencingnw.com), a veteran-owned, licensed and insured fence contractor in Poulsbo, WA serving greater Kitsap County. *Nice fences. Nice people.*

The home page tells the story of a fence being built as you scroll: an auger digs the post holes, the concrete truck rolls in, a flatbed delivers lifetime metal posts that get set in concrete, rails and cedar pickets go up, and a happy homeowner (and dog) celebrate the finished fence.

## What's inside

| Page | Path |
| --- | --- |
| Scroll-animated home page, services, FAQs and contact form | `/` |
| Services overview and one page per service | `/services`, `/services/[slug]` |
| Instant fence cost estimator (same rates as the current site) | `/estimate` |
| Filterable project gallery with lightbox | `/gallery` |
| Service area pages for 8 Kitsap County communities | `/service-areas`, `/service-areas/[slug]` |
| Contact page and privacy policy | `/contact`, `/privacy-policy` |

Built with Next.js (App Router, TypeScript), Tailwind CSS and shadcn/ui. Every page is statically prerendered.

### SEO features

- Unique title, meta description, canonical URL, Open Graph and Twitter tags on every page
- Structured data (JSON-LD): `HomeAndConstructionBusiness`/`GeneralContractor` with address, geo, hours, service area, services and social profiles; `WebSite`; `Service`; `FAQPage`; `BreadcrumbList`; `ImageGallery`
- Generated `sitemap.xml` (with image entries), `robots.txt`, web manifest, favicons and a branded social share image
- Local landing pages for each service and each city, cross-linked for internal link equity
- Permanent redirects from the old Squarespace URLs (`/online-estimator`, `/privacypolicy`, `/cart`) so existing Google rankings and links carry over
- Descriptive image file names and alt text, AVIF/WebP image optimization, long-lived image caching
- FAQ answers are in the HTML even when collapsed so search engines can read them
- `public/llms.txt` summary for AI search assistants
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
