# Springspot — Site Blueprint

Source: `docs/SPRINGBOARD_HANDOFF.md` §2.

## Purpose

An education-first hub (blog + docs + paid library) that does three jobs, in order:

1. **Earn trust** — blog proving expertise in ecommerce + AI.
2. **Define the destination** — what Springspot is, and the Springspot Score.
3. **Sell the route** — the Path docs (paid), plus Build Partner (done with you).

**Paywall rule:** anything that explains **what** or **why** is free. Anything you could follow step by step to **build** it is paid.

## Sitemap

- **Home**
- **Blog** — Operator diaries, Teardowns, Free playbooks, The shift
- **Springspot** — What it is, The five checkpoints, Who it's for, Solo and team tiers
- **The Score** — Free self-assessment, Total score and level, Gap report (paid)
- **The Path** (paid core) — Start here (free), Track 1–5 (one per checkpoint)
- **Springspot Startup** — The entry package: assessment, stack plan, setup, process handoff
- **Pricing** — Free, Path, Path Team, Springspot Startup, Springspot Build Partner
- **About & Build Partner** — Background and proof, Case studies, Public build log, Start a conversation

## The Springspot Score

0–100. Each of the five checkpoints is rated 0–4; total × 5.

| Rating | Meaning                                  |
| ------ | ---------------------------------------- |
| 0      | Not started                              |
| 1      | Partial, ad hoc                          |
| 2      | In place, not connected to AI            |
| 3      | Connected, used sometimes                |
| 4      | Connected and part of how work gets done |

| Score  | Level        | Meaning                                        |
| ------ | ------------ | ---------------------------------------------- |
| 0–25   | Grounded     | Vendor-dependent; start with the design system |
| 26–50  | Loading      | Foundations exist but aren't connected         |
| 51–75  | Coiled       | Key systems connected; processes still manual  |
| 76–95  | Launch-ready | Mostly automated; a few gaps to close          |
| 96–100 | Springspot   | One operator or a small team can run it all    |

- **The seal:** a stack that reaches the Springspot level (96–100) is **Springspot-ready**. The seal is earned by what the stack can do, not issued by a vendor, and it applies to the business's own stack (see "The Springspot Stack" in `concept.md`).
- **Email gate:** the whole result (total, level and next step) shows only after the visitor gives an email, which goes to Klaviyo with the score properties. The Klaviyo public key and Email List ID are set in the willvinton.com deploy (repo variables `PUBLIC_KLAVIYO_SITE_KEY` / `PUBLIC_KLAVIYO_LIST_ID` override them).
- **Free result:** total, level, one next step.
- **Paid result:** full gap report per checkpoint, with links into matching Path modules.

## The Path (docs library)

One track per checkpoint. Every track uses the same six parts:

| #   | Part                                                                   | Access |
| --- | ---------------------------------------------------------------------- | ------ |
| 1   | Overview                                                               | free   |
| 2   | Requirements                                                           | free   |
| 3   | Build guide                                                            | paid   |
| 4   | Templates and assets — Figma files, prompts, MCP configs, process maps | paid   |
| 5   | Workflows — day-to-day recipes                                         | paid   |
| 6   | Checklist — what earns a 4                                             | free   |

Tracks:

1. Design system in Figma
2. Connect Claude to Figma
3. Platform MCP (Shopify first)
4. Marketing MCP (Klaviyo)
5. Process mapping and automation

A short **Start here** guide (free) sits above all tracks.

## Pricing tiers

| Tier                     | For                    | Unlocks                                                                                                                | Price  |
| ------------------------ | ---------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------ |
| Free                     | Anyone                 | Blog, Springspot pages, Score total + level, track overviews, requirements, checklists, newsletter                     | $0     |
| Path                     | Solo operators         | All build guides, templates, prompts, MCP configs, workflows, full gap report                                          | TBD    |
| Path Team                | Small teams            | Path for multiple seats, team Score tracking, quarterly live Q&A                                                       | TBD    |
| Springspot Startup       | Getting started        | Business and stack assessment, Springspot Stack chosen for the business, setup connected to AI, processes written down | Quoted |
| Springspot Build Partner | Ongoing, done with you | Readiness audit, hands-on build, optional ongoing operation                                                            | Quoted |

## Content pillars

- **Operator diaries**
- **Teardowns** — score a real store
- **Playbooks** — free single-workflow guides
- **The shift** — opinion

**Launch set:** Springspot manifesto post, the Score, one free playbook per track, two operator diaries.

## Conversion flow

Blog/playbook → take the Score (email required for results) → level + next step + Klaviyo nurture flow by level → paywall inside a track's build guide → join Path / Path Team or contact Will about Build Partner.
