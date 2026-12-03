# Guide plan: AI for small-business owners (Shopify, Sheets, Drive, email)

Goal: rank for how-to searches from the exact buyer of the $1,500 AI app sprint, and funnel them to `/ston/work-with-me/`.
No keyword-volume data was used. Validate each target in Search Console (Performance → Queries) and a keyword tool before writing.

## Rules for every guide
- Title = the searcher's phrase ("how to connect shopify to claude"), lowercase house style, one clear task, a working result in the first screen.
- Frontmatter: `title`, `date`, `description` (≤155 chars, includes the target phrase), `tags`. Run `node scripts/og.mjs` after adding a post to generate its share image.
- End with a short "want this built for you?" block linking to `/ston/work-with-me/`; link laterally to 2+ sibling guides.
- Screenshots as PNG/JPG, then `pnpm media`.

## Wave 1: tool-connection guides (highest intent, low competition from agencies)
| # | Working title | Target phrase | Links to |
|---|---|---|---|
| 1 | how to connect shopify to claude | connect shopify to claude | 2, 3 |
| 2 | how to use claude with google sheets to clean your product data | claude google sheets | 1, 4 |
| 3 | build a shopify orders-needing-attention dashboard with ai | shopify order dashboard custom | 1, 7 |
| 4 | how to connect google drive to claude | connect google drive to claude | 2, 5 |
| 5 | turn a google sheet into a client portal | google sheets client portal | 4, 7 |

## Wave 2: "build it yourself" guides (supports the sprint pitch)
| # | Working title | Target phrase | Links to |
|---|---|---|---|
| 6 | claude code for non-programmers: set up a mac in 20 minutes | claude code for beginners mac | 7 |
| 7 | deploy your first app to the web for free with cloudflare | deploy app cloudflare free | 6, 8 |
| 8 | replace copy-paste work with a small internal tool | automate repetitive business tasks ai | 3, 5 |
| 9 | can you build a real business app without knowing how to code | build business app with ai no code | 6 |
| 10 | what an ai app sprint costs vs hiring a developer | cost to build custom business app | work-with-me |

## Wave 3: proof and comparison
- A write-up per project in the work-with-me "apps built this way" section (cfw productions, import bonds, flash) once each owner approves the details.
- "claude vs chatgpt for running a small business" (comparison intent).
- A free email course (5 short daily emails, e.g. "five jobs you'll stop doing by hand") as the lead magnet; each email links to a guide.

## Measurement
- Search Console: impressions/clicks per guide, queries not yet targeted.
- PostHog already tracks `work_with_me_cta_clicked`; add the guide slug as a property to see which guides convert.
