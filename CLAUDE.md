# Springspot

Education-first site (blog + docs) for **Springspot**: the threshold where a small/mid-sized ecommerce business has design, platform and marketing systems connected to AI through MCPs, so one operator or a small team can run it. Brand: **Springspot AI**, domain springspot.ai (renamed from Springboard, then briefly Springsboard; the domain is available but not yet registered). Tagline: "Your jumping-off point to run leaner, launch more and scale without adding headcount." Owner: Will Vinton.

Detail lives in `docs/`:

- `docs/concept.md` — the concept, audience, voice, the five checkpoints
- `docs/site-blueprint.md` — sitemap, Score rubric, Path structure, pricing, conversion flow
- `docs/SPRINGBOARD_HANDOFF.md` — original planning record (source of truth; don't edit)

## Stack

- **Astro + TypeScript**, static output. Content is Markdown/MDX in Astro content collections.
- **Cloudflare Pages** — auto-deploy from `main`, preview deploys on PRs.
- **Styling:** plain CSS with custom properties as design tokens (`src/styles/tokens.css`), mirroring the future Figma design system. No CSS framework.
- **Email:** Klaviyo free tier via the client subscribe endpoint; public site key in env.
- **No offerings:** Springspot sells no services, tiers or packages (see `docs/concept.md`). Will's advisory work lives at willvinton.com/advisory.
- **Areas:** `/security` and `/seo` explain, they don't sell. SEO claims always link to a source; never promise a ranking (see README, "Areas").

## Conventions

- **Path parts:** explains _what_ or _why_ → open. Step-by-step _how to build_ → shown as "Not out yet". Marked with `access: free | paid` frontmatter.
- **Path content:** 5 tracks × the same 6 parts (overview, requirements, build-guide, templates, workflows, checklist). Overview, requirements, checklist are open; the rest aren't out yet.
- **Blog structure:** every post has one `topic` (its group: colour, glyph, badge, topic page), one to six `tags` from a fixed vocabulary, and optionally a `series`. All three live in `src/lib/topics.ts`; see `docs/blog-roadmap.md`. Future-dated posts are scheduled and go live on their date.
- **Score:** 5 checkpoints × 0–4, total × 5 → 0–100. Levels: Grounded, Loading, Coiled, Launch-ready, Springspot (see blueprint).
- **Branded terms:** Springspot Score, Stack, Path, Standard and Springspot-ready are brands: bold and colour-coded in body copy (automatic in Markdown; `<BrandText>` in Astro copy). See `docs/concept.md`.
- **Public copy never lists Springspot Stack products or prices** — only roughly what it costs and the jobs it covers.
- **Voice:** practitioner, not pundit. Real workflows, real numbers. No hype.
- **Analytics:** GA4 through GTM, via the shared helper `/analytics.js` (lives in whv3rd/willvinton.com; see its `TRACKING.md`). `<Button href>` is a `cta_click` by default; tag anything else with `data-track="event"` + `data-track-<param>`, and send form/Score outcomes with `track()` from `src/lib/analytics.ts`. Never send what someone typed.
- **Dependencies:** minimal. Ask before adding anything beyond Astro and dev tooling, and before any paid service.
- **Workflow:** small commits on a branch, one PR per milestone (M0–M5, see handoff §4).
- **Search:** metadata, JSON-LD, social cards, sitemap and feed come from `BaseLayout` and `src/lib/schema.ts` (see README, "Search and sharing"). New pages pass `breadcrumbs`; new posts need a social card (`scripts/social-cards.mjs`). Only `PRODUCTION_HOSTS` builds are indexable.
- The site should itself meet the Springspot Standard — fast, on-system, accessible (Lighthouse 95+).

## Open decisions

- Register springspot.ai and move the site onto it (served at willvinton.com/springspot for now)
- Final Score questions and weighting
- What can be shown publicly from Mishimoto and Brecks Brothers
- Which portfolio brand becomes the public build log
