# Springspot — Site Blueprint

Source: `docs/SPRINGBOARD_HANDOFF.md` §2.

## Purpose

An education-first hub (blog + docs + paid library) that does three jobs, in order:

1. **Earn trust** — blog proving expertise in ecommerce + AI.
2. **Define the destination** — what Springspot is, and the Springspot Score.
3. **Show the route** — the Path. Springspot has no offerings; see `concept.md`.

**What's open:** anything that explains **what** or **why**. The step-by-step **build** parts are marked "Not out yet" (`access: paid` in frontmatter).

## Sitemap

- **Home**
- **Blog** — Operator diaries, Teardowns, Free playbooks, The shift
- **Springspot** — What it is, The five checkpoints, Who it's for, Solo or small team
- **The Score** — Free self-assessment, Total score and level, link to the Path checklists
- **The Path** — Start here, Track 1–5 (one per checkpoint)
- **Areas** — Springspot Security, Springspot SEO: what AI changes, what to be wary of
- **About** — Background and proof, Case studies, Public build log, link to Will's advisory work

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

## Content pillars

- **Operator diaries**
- **Teardowns** — score a real store
- **Playbooks** — free single-workflow guides
- **The shift** — opinion

**Launch set:** Springspot manifesto post, the Score, one free playbook per track, two operator diaries.

## Conversion flow

Blog/playbook → take the Score (email required for results) → level + next step + Klaviyo nurture flow by level → the matching Path track → newsletter. People who want advice go to willvinton.com/advisory.
