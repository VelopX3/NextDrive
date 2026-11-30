# Technical SEO Report

## Stack

- **Framework:** Next.js 16.3.5 (App Router), React 19, Tailwind 4, built as a static export (`output: "export"`, `trailingSlash: true`).
- **Hosting:** Hostinger shared hosting (Apache) with the Hostinger CDN. Deployed as a zip archive through the Hostinger API.
- **Routes:** `/`, `/[slug]/` (6 service pages, from `src/lib/landing.ts`), `/guides/`, `/guides/[slug]/` (4 guides, from `src/lib/guides.ts`), `/contact/`, plus generated `robots.txt`, `sitemap.xml`, icons and OG image.
- **Rendering:** every page is pre-rendered to HTML at build time, so all content is in the initial HTML and crawlable without JavaScript.

## Crawlability and indexability

| Check | Status | Details |
|---|---|---|
| robots.txt | Pass | Allows everything except `/api/`; points to the sitemap |
| XML sitemap | Pass | 13 URLs, all return 200 and are internally linked. Submitted to Search Console on 30 Nov 2026; status pending, 0 errors |
| Canonicals | Pass | Self-referencing absolute canonical on every page (trailing-slash form) |
| HTTPS and host | Pass | `.htaccess` forces HTTPS and redirects www to the bare domain (single 301) |
| noindex | Pass | None |
| Status codes | Pass | 13/13 are 200; unknown URLs return the custom 404 page through `ErrorDocument` |
| Internal links | Pass | Nav, footer, service-card and guide cross-links. 0 broken links, 0 orphan pages |
| Duplicate content | Pass | Unique titles and descriptions; FAQPage data no longer repeated across pages |
| Crawler access via CDN | Pass with caveat | Googlebot user agent gets 200. Headless browsers get a Hostinger "checking your browser" page. Confirm with Search Console URL Inspection → "Test live URL" |
| Index status (Search Console, 30 Nov) | Pending | Homepage and with-driver: "URL is unknown to Google"; 4 service pages: "Discovered, currently not indexed". Normal for a new domain |

## Structured data (JSON-LD)

| Page type | Schema |
|---|---|
| All pages | `AutoRental` (a LocalBusiness subtype): legal name, alternateName, phone, email, city and region, Instagram `sameAs`, price range, offer catalog of 21 vehicles with real daily prices; plus `WebSite` |
| Homepage | `FAQPage` (17 Q&As) |
| Service pages | `Service` + `BreadcrumbList` + `FAQPage` |
| Guides | `BlogPosting` (author and publisher = the business) + `BreadcrumbList` + `FAQPage` |
| Contact | `ContactPage` + `BreadcrumbList` |

- **Not used, on purpose:** `AggregateRating` and `Review` (no verified reviews exist), opening hours (not confirmed) and street address (not provided).
- **Validation:** all blocks parse, and the required properties for each type were checked by script against Google's documentation; 0 issues. Re-check in Google's Rich Results Test after indexing. The Rich Results Test couldn't be run from the build environment.
- **FAQ snippets:** Google shows FAQ rich results only for well-known government and health sites now, so FAQPage won't produce rich snippets here. It is kept because it helps AI answer engines read the Q&As.

## Performance (Lighthouse 12, production build)

| Page | Before (30 Nov) | After |
|---|---|---|
| Home, mobile | Perf 87, A11y 89, BP 100, SEO 100. LCP 3.8 s, page weight 2.9 MB | **Perf 96, A11y 100, BP 96\*, SEO 100.** LCP 2.7 s, CLS 0, TBT 90–120 ms, page weight 527 KB |
| Home, desktop | Perf 100, LCP 0.7 s | Perf 100, LCP 0.7 s |
| Outstation page, mobile | (new) | Perf 96, A11y 100, SEO 100. LCP 2.6 s |
| Road-trips guide, mobile | (new) | Perf 95, A11y 100, SEO 100. LCP 2.8 s |
| Contact, mobile | (new) | Perf 95, A11y 100, SEO 100 |

\* Best Practices 96 comes from a single console error: Google Analytics is blocked inside the test sandbox. On the live site it loads normally.

LCP is 2.6–2.8 s under Lighthouse's throttled slow-4G simulation, just above the 2.5 s target. Real visitors are served from the CDN with compression. Track the real "Core Web Vitals" report in Search Console once there is traffic.

### Changes made

- Car photos: PNG/AVIF/JPG at up to 1600 px → 640 px WebP (about 80% smaller).
- Gallery: 600 px WebP thumbnails via `srcset`, with the 1200 px original for large screens; lazy-loaded.
- Logo: 1772 px PNG → 480 px WebP with width and height set.
- Hero: 18.6 MB video → 1.3 MB video. Phones now get a 26 KB WebP still with `fetchpriority="high"` and a preload, never lazy-loaded. Desktop keeps the video.
- Accessibility: brand red darkened slightly to pass WCAG AA contrast, form fields labelled, small text contrast raised.
- Caching: `.htaccess` sets 30-day cache on images and video and 1-year cache on CSS/JS (build files have hashed names).
