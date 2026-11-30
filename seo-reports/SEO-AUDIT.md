# SEO Audit: axomcarrental.com

Audit date: 1 December 2026. The site is a Next.js 16 static export hosted on Hostinger (Apache) behind the Hostinger CDN.

## Method

- Read the full codebase: routes, metadata, structured data, components and assets.
- Crawled every page of the production build from the sitemap and from internal links, recording status code, title, description, H1 count, canonical, Open Graph and Twitter tags, structured data, image alt text, word count and broken links or assets.
- Ran Lighthouse (mobile and desktop) on the production build.
- Read Google Search Console (index status and sitemaps) and GA4 (realtime) through the Composio connection.
- Researched competitors and the search landscape with web search.

Hostinger's CDN blocks headless test browsers on the live domain. Lighthouse was therefore run on the identical build served locally. A request with Googlebot's user agent to the live domain returns HTTP 200.

## Findings before this round of work

The first two audit rounds (30 Nov 2026) had already fixed the basics: robots.txt, sitemap, LocalBusiness schema, keyword H1, 5 landing pages and GA4. This audit covers what remained.

| # | Issue | Severity | Status |
|---|---|---|---|
| 1 | Homepage showed 9 invented customer testimonials (names, ratings and quotes left over from the template), which breaks Google's spam and review policies | Critical | **Fixed.** Section removed |
| 2 | No pages had been indexed yet: homepage and "with driver" were "URL is unknown to Google"; the other pages were "Discovered, currently not indexed" | Critical | Sitemap submitted; indexing requests need the owner in Search Console |
| 3 | No contact page; contact details only in the footer, with no on-page list of delivery areas | High | **Fixed.** `/contact/` added |
| 4 | No informational content for People Also Ask or AI-answer queries (documents, self-drive vs driver, road trips) | High | **Fixed.** 4 guides plus a guides index |
| 5 | No page targeting "outstation car rental Guwahati" | High | **Fixed.** New landing page |
| 6 | "Taxi service Guwahati" and "airport taxi" not targeted anywhere | High | **Fixed.** Titles and copy on the with-driver and airport pages |
| 7 | Homepage FAQ structured data was output on every page, so inner pages carried two FAQPage blocks | Medium | **Fixed.** Now on the homepage only |
| 8 | Inner pages had no og:image or Twitter image, so they shared without a preview | Medium | **Fixed** |
| 9 | Homepage title led with the brand, not the keyword | Medium | **Fixed.** "Car Rental in Guwahati \| Self Drive Cars & Bikes \| Axom" |
| 10 | Mobile LCP of about 3.8 s: a 1.3 MB hero video loaded on phones | Medium | **Fixed.** Phones get a 26 KB still image; desktop keeps the video. LCP is about 2.7 s on throttled mobile |
| 11 | Gallery served 1200 px JPEGs into ~300 px tiles | Medium | **Fixed.** 600 px WebP with srcset |
| 12 | Gallery alt text was generic ("customer photo 3") | Low | **Fixed.** Descriptive alt per photo |
| 13 | The homepage "Search" button only scrolled the page, so the enquiry went nowhere | Medium (conversion) | **Fixed.** "Check availability" opens WhatsApp prefilled with location and dates, and is tracked in GA4 |
| 14 | No Guides link in the navigation, and "Contacts" pointed to a footer anchor | Low | **Fixed** |
| 15 | Business name inconsistent: logo says "Axom Car and Bike Rental", site says "Axom Car Rental" | Medium (local) | Schema uses legal name "Axom Car and Bike Rental" with alternateName "Axom Car Rental". Use the legal name on Google Business Profile |
| 16 | No street address, so LocalBusiness schema has city and region only and no map embed | High (local) | **Blocked.** Needs the owner (see LOCAL-SEO-STRATEGY.md) |
| 17 | Unverified claims: "20% off first booking" banner, and 6 cars not on the price flyer (Scorpio, Scorpio-N, Thar, Seltos, Creta, Fortuner) | Medium (trust) | Flagged to the owner; left in place until confirmed |
| 18 | Two lint errors in existing code (setState inside an effect; an unused `text-scroll-animation.tsx` component using `any`) | Low | Not SEO-relevant; left |

## Crawl results after the fixes (13 pages)

- 13 of 13 pages return 200. Every page is in the sitemap and every sitemap URL is linked internally, so there are no orphan pages.
- Exactly 1 H1 per page. Canonical matches the URL on every page. No noindex anywhere.
- No duplicate titles or descriptions. Titles are 45–61 characters and descriptions 135–158.
- 0 images without alt text. 74 linked assets checked, 0 broken.
- Every page has og:image and twitter:card.
- Structured data on every page parses and has the required properties for its type (checked against Google's documented requirements).

See TECHNICAL-SEO-REPORT.md for Lighthouse figures.
