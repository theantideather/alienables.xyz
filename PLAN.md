# PLAN

## Where we are (2026-10-15)
Phase 0 in progress. CV and handles received and logged (46 claims in facts/claims.md). Phase 1 approved. Phase 2 site built and tested locally (Lighthouse 100 x4), waiting on domain purchase and Cloudflare setup (DEPLOY.md). Decided: dromgurram.com, all work public, validation claims held. Open: registration status, Forbes video link, remaining numbers, photos.

## Side project: Imtiaz OS (2026-11-27)
Separate from the search presence work. Rebuild of the Majlis workplace booking product as "Imtiaz OS" in `imtiaz-os/` (FastAPI + SQLite + plain JS, Apple-style UI, Oman army and royal palette, Beacon holographic door unit concept from the ResQ desk unit). 9 tests pass, 4 demo videos recorded.
- [x] Showcase page published (private claude.ai page): https://claude.ai/artifact/A3qpWppXPPiJ541szF9emZ
- [ ] Om: add a Netlify token in the environment's network secrets, then deploy `imtiaz-os/dist`
- [ ] Om: review the app and videos, pick which "Planned" items come next (OIDC sign-in first)
- [ ] Decide whether Imtiaz OS moves to its own repository

## Phase 0: Interview
- [x] Create CLAUDE.md, PLAN.md, facts/profile.md, facts/claims.md
- [x] Identity: graduation year (BDS 2026), name spelling
- [ ] Registration status (Maharashtra State Dental Council?) and use of "Dr."
- [x] Decide how much Web3/NFT history appears on the site (all of it)
- [x] Domain choice: dromgurram.com
- [ ] Buy dromgurram.com
- [ ] Handle check: is "dromgurram" free on X, Instagram, LinkedIn, YouTube, GitHub, Medium?
- [x] Main profile URLs (LinkedIn, X, Instagram, GitHub, Medium, Linktree)
- [ ] Remaining: YouTube, ORCID, Scholar, Crunchbase, Wellfound
- [ ] Press contact email
- [ ] 3 to 5 real photos
- [ ] OroCare: dataset figure, co-founders, validation proofs, 2,600+ proof
- [ ] ResQ: patent filing status, LLP details
- [ ] CastleBlock: what, when, events, members, cities, photos
- [ ] Jio World Centre and World Health Conference details and proof
- [x] PathPulse.ai: role ended 2026
- [ ] Current advisory companies and Tatya Capital details
- [ ] At least 3 proof links confirmed in facts/claims.md (gate for Phase 2)

## Phase 1: Identity kit
- [x] identity/bios.md (one line, 50, 150, 300), approved 2026-10-15
- [x] identity/headlines.md, LinkedIn headline approved 2026-10-15
- [x] identity/keywords.md
- [x] identity/photo-guide.md

## Phase 2: Website
- [x] DESIGN.md (Newsreader + Source Sans 3, burnt sienna accent)
- [x] Stack decision written down (plain HTML from site/build.py, zero JS)
- [x] Pages: /, /about, /work, /community, /speaking, /writing (noindex until first article), /press, /contact
- [ ] About page rewritten from Om's own voice notes (current text is facts only)
- [x] Titles start with "Dr. Om Gurram" (enforced by site/check.py)
- [x] Person JSON-LD on every page
- [ ] Person image (needs real headshot)
- [x] Organization JSON-LD (OroCare AI, ResQ, CastleBlock with founder link)
- [ ] Event JSON-LD (needs CastleBlock event dates)
- [ ] Article JSON-LD (with first article)
- [x] sitemap.xml, robots.txt (AI crawlers allowed), canonicals
- [x] Per page OG and X card images (site/og.py)
- [x] /llms.txt
- [x] IndexNow key file and deploy ping (.github/workflows/deploy.yml)
- [x] DNS and deploy checklist (DEPLOY.md, Cloudflare Pages)
- [ ] Om: buy dromgurram.com, create Pages project, add GitHub secrets
- [ ] Merge this branch into main (deploys run from main)
- [ ] Om: set up hello@dromgurram.com forwarding
- [ ] Rich Results Test and schema.org validator results pasted here (after deploy)
- [x] Lighthouse 95+ on all four scores (local: 100/100/100/100 on /, /about, /work)

## Phase 3: Profiles
- [ ] linkedin, x, instagram, youtube, github, medium/substack, crunchbase (Om and OroCare), wellfound, orcid, google-scholar, portfolio, startup-india

## Phase 4: Search engines
- [ ] Google Search Console (DNS verify, sitemap, request indexing)
- [ ] Bing Webmaster Tools (import, sitemap)
- [ ] IndexNow wired into deploy
- [ ] Knowledge panel claim steps (when it appears)
- [ ] Weekly query review routine

## Phase 5: Content
- [ ] content/calendar.md
- [ ] Topic approval from Om
- [ ] First two articles drafted from Om's notes

## Phase 6: Earned media
- [ ] press/targets.md
- [ ] Pitches in outbox/
- [ ] Organiser speaker page requests in outbox/
- [ ] Podcast and panel targets
- [ ] Awards list with deadlines (below)

## Phase 7: Knowledge graph
- [ ] Wikidata readiness check (needs 2 independent sources)
- [ ] Company profile consistency (OroCare AI, CastleBlock)

## Phase 8: CastleBlock online
- [ ] Luma event template
- [ ] Recap page per past event
- [ ] Recap post templates
- [ ] Solapur chapter page

## Phase 9: Monitoring
- [ ] monitor/queries.md
- [ ] Monthly checklist and monitor/log.md
- [ ] Google Alerts steps

## Award deadlines
(none yet)

## Validation results
(none yet)
