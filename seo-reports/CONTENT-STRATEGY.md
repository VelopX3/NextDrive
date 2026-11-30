# Content Strategy

## Principles

- **One search intent per URL** (see KEYWORD-RESEARCH.md); no near-duplicate pages.
- **Facts only.** Distances are stated as approximate and sourced (for example, the Assam Environment & Forest Department figure for Kohora). No invented prices, policies or rules. Prices come only from the business flyer.
- **Answer first.** Every guide opens with a one- or two-sentence "Short answer", which helps featured snippets and AI answer engines.
- Every guide links to at least 2 service pages and carries a WhatsApp booking call to action.

## Published (1 Dec 2026)

| URL | Brief item | Intent |
|---|---|---|
| `/guides/how-to-rent-a-car-in-guwahati/` | #8 How to Book a Rental Car in Guwahati | Informational → transactional |
| `/guides/self-drive-vs-car-with-driver-guwahati/` | #5 Self-Drive vs Chauffeur-Driven | Comparison |
| `/guides/guwahati-to-kaziranga-road-trip/` | #10 Guwahati to Kaziranga | Trip planning |
| `/guides/best-road-trips-from-guwahati/` | #2 and #6 (merged, since they target the same query) | Trip planning |
| `/guwahati-to-shillong-car-rental/` | #9 Guwahati to Shillong, as a transactional route page | Transactional |
| `/guwahati-airport-car-rental/` | #3 Airport guide, as a transactional page | Transactional |
| `/outstation-car-rental-guwahati/` | New service page | Transactional |

## Not yet published, with reasons

| Brief item | Status |
|---|---|
| #1 Complete Guide to Car Rental in Guwahati | **Skipped.** It would compete with the homepage for the same keyword. The homepage plus "How to rent" cover it |
| #4 Car Rental Prices in Guwahati | **Waiting on the owner:** needs real price rules (km limits, fuel options, deposit amounts, driver charges). Publish once confirmed; this is high value |
| #7 Bike Rental Guide for Exploring Guwahati | Next in the queue. Needs bike deposit and helmet policy from the owner |
| #9 Guwahati–Shillong road-trip guide (informational) | Next in the queue: itinerary, stops, Cherrapunji and Dawki, best season. Link it to the existing route page |

## Publishing roadmap (1 piece every 2 weeks)

| Week | Piece | Primary query |
|---|---|---|
| 2 | Shillong, Cherrapunji & Dawki 3-day road trip from Guwahati | Shillong road trip from Guwahati |
| 4 | Bike rental guide: riding in Guwahati and to Shillong | bike rental Guwahati guide |
| 6 | Car rental prices in Guwahati: what's included (after the owner confirms) | car rental price Guwahati |
| 8 | Guwahati to Tawang by car: route, ILP, best season | Guwahati to Tawang by car |
| 10 | Kamakhya Temple, Umananda & a Guwahati city day by car | Guwahati sightseeing by car |
| 12 | Guwahati airport to city: options compared | Guwahati airport to city |
| Ongoing | Refresh each guide every 6 months; update the `updated` date only when the content changes | — |

## Format checklist for each new guide

Add an entry in `src/lib/guides.ts` (slug, title of 60 characters or less, description of 160 or less, short-answer intro, H2 sections, 2–3 FAQs, a call to action). Pages, schema, sitemap, footer and cross-links are generated automatically.
