# SEO Implementation Report

**Implementation period:** 30 Nov – 1 Dec 2026. **Branch:** `claude/dreamy-mccarthy-d6g65q`. **Restore point before this round:** git tag `pre-seo-master`.

**Deployed:** https://axomcarrental.com (Hostinger), CDN cache cleared, live crawl passed.

## Tools used

- **Skills:** `marketing:seo-audit` (audit framework), `marketing:content-creation` (guide structure and on-page checklist).
- **Hostinger connector:** deploys and cache purges.
- **Composio** (Google Search Console + GA4): sitemap submission, URL inspection, analytics checks.
- **Lighthouse 12 and Playwright:** performance, accessibility and mobile checks.
- **Web search:** competitor research and fact-checking.
- **Not available:** keyword-volume tools (no Ahrefs/Semrush connection) and Google Business Profile (no profile exists yet).

## Changes, why, and how each was validated

| # | What changed | Why / SEO problem solved | Validated by |
|---|---|---|---|
| 1 | Removed the template testimonial section (9 made-up named reviews); deleted `Reviews.tsx` | Fake reviews break Google spam and review policies and are a trust risk | Homepage crawl: no review content; build passes |
| 2 | New `/outstation-car-rental-guwahati/` (landing data in `src/lib/landing.ts`) | Targets "outstation car rental Guwahati", which had no page | Live 200, unique title and description, Service + FAQ schema |
| 3 | Taxi wording in the titles and copy of the with-driver and airport pages | Captures "taxi service Guwahati" and "airport taxi" without new competing pages | Crawl: unique titles, 56–57 characters |
| 4 | New `/contact/` with WhatsApp, call, email, Instagram, service area and 25 delivery localities; ContactPage schema | NAP page, local relevance, conversion | Live 200; links checked |
| 5 | New `/guides/` and 4 guides (`src/lib/guides.ts`, `src/app/guides/`) with BlogPosting, Breadcrumb and FAQ schema | Informational and AI-answer coverage; internal links to service pages | Facts sourced (Assam Forest Department distance, Arunachal eILP); schema property check passed |
| 6 | Shared `PageHero` (breadcrumbs, calls to action) and `RichText` (inline links) components | Consistent hero, contextual internal links from body text | Visual check on mobile |
| 7 | "Helpful guides" and "More rental services" link blocks on service pages; guides and contact in footer and nav | Internal linking, no orphan pages | Crawler found all 13 pages by following links |
| 8 | Homepage: "Check availability" now opens WhatsApp with location and dates, tracked as GA4 `contact` (source `availability_form`) | The old "Search" button only scrolled, so the enquiry was lost | Browser test of link format |
| 9 | Homepage sections: "Doorstep Delivery Across Guwahati" and guides teaser | Local relevance for locality searches without doorway pages; topical depth | Crawl, screenshots |
| 10 | Homepage title changed to "Car Rental in Guwahati \| Self Drive Cars & Bikes \| Axom" | Leads with the primary keyword | 55 characters, unique |
| 11 | Schema: legal name "Axom Car and Bike Rental" + alternateName, `knowsAbout`; homepage FAQPage moved out of the shared layout | Entity consistency for GBP and AI engines; removes duplicate FAQPage on inner pages | Schema check: 0 issues |
| 12 | og:image and Twitter image on every page (`ogImage` in `src/lib/site.ts`) | Inner pages shared without a preview | Crawl: og:image present on 13/13 |
| 13 | Mobile hero: 26 KB WebP still with high fetch priority and preload; video only on screens ≥768 px without reduced motion | LCP 3.8 s → about 2.7 s; mobile page weight 2.9 MB → 527 KB | Lighthouse mobile: Perf 96 |
| 14 | Gallery: 600 px WebP `srcset`, width and height, lazy-load, descriptive alt per photo | Image SEO and speed | Lighthouse, crawl (0 missing alt) |
| 15 | Sitemap now has 13 URLs (service pages, contact, guides) with `lastModified` | Discovery | Live sitemap 200; resubmitted to Search Console |
| 16 | `seo-reports/` (9 documents) | Deliverables | — |

The first two rounds (30 Nov) already delivered: rebrand, robots.txt and sitemap, AutoRental schema with offer catalogue, 5 service pages, a WebP fleet, accessibility at 100, GA4 with booking and contact events, Search Console verification and sitemap submission. These are described in TECHNICAL-SEO-REPORT.md.

## Validation summary (live site, 1 Dec 2026)

- 13/13 pages return 200; unknown URL returns 404; www → bare domain is a single 301.
- 1 H1 per page, self-canonical, no noindex, no duplicate titles or descriptions.
- 74 assets checked, 0 broken; 0 images missing alt.
- Structured data on every page parses with the required properties.
- Mobile (iPhone 13): no horizontal scroll, menu works, 0 console errors (excluding analytics blocked in the sandbox).
- All WhatsApp, call and email links use the correct number and address.
- Lighthouse mobile: home Perf 96 / A11y 100 / SEO 100; inner pages Perf 95–96. Desktop Perf 100.
- Search Console: homepage **"Submitted and indexed"**; new pages discovered and pending; sitemap resubmitted with 0 errors.

## Files added or modified this round

- **Added:** `src/app/contact/page.tsx`, `src/app/guides/page.tsx`, `src/app/guides/[slug]/page.tsx`, `src/components/PageHero.tsx`, `src/components/RichText.tsx`, `src/lib/guides.ts`, `src/lib/areas.ts`, `public/hero-poster.webp`, `public/hero-poster-sm.webp`, `public/gallery/sm/*.webp`, `seo-reports/*`
- **Modified:** `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/[slug]/page.tsx`, `src/app/sitemap.ts`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/Gallery.tsx`, `src/lib/landing.ts`, `src/lib/schema.ts`, `src/lib/site.ts`
- **Deleted:** `src/components/Reviews.tsx`

## Remaining blockers (need the owner)

1. Street address or pickup point, and opening hours (for GBP, address schema and a map embed).
2. Confirm or remove the 6 cars not on the flyer, and the "20% off" banner.
3. Price rules (deposit, km limits, driver charges) for the "car rental prices" guide and a monthly-rental page.
4. Real bike photos (current ones are cropped from the flyer).
5. Request indexing in Search Console for the 12 non-indexed URLs; this can't be done through the API.
6. Google Business Profile creation and verification.
7. Bing Webmaster Tools: import from Search Console. Microsoft Clarity: send me the project ID if you want heatmaps.
