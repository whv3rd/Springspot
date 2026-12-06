---
title: 'Your bug history is a test plan you already paid for'
description: 'I turned years of bug tickets into a regression suite, with Claude doing the reading and no QA team. The five-phase method and what surprised me.'
date: 2026-12-04
pillar: diary
topic: build-qa
tags: [regression-testing, playwright, jira, claude]
takeaways:
  - 'Every bug you have ever fixed is a test case you already paid for. Mine the whole history, not a sample.'
  - 'Group by behavior, not by ticket. One test per behavior, with the variations as scenarios, keeps the suite small enough to maintain.'
  - "Write each test as a shopper's journey. Bugs live in the handoffs between pages, so that's where tests have to look."
  - 'Run it read-only against production, with orders, payments and emails hard-blocked, and give every failure a verdict before moving on.'
  - "A small store doesn't need Jira for this. Its bug history is the support inbox, refund notes, team chat and the theme's change history."
faq:
  - question: 'What is a regression test suite?'
    answer: 'A set of automated checks that confirm things that used to work still work after a change. For a store that means the revenue paths: search, product pages, cart, discounts and checkout.'
  - question: 'Can AI build a regression suite from old bug tickets?'
    answer: 'Yes. Reading thousands of tickets is tedious for a person and fast for an AI. Claude read every ticket, mapped each one to the behavior it broke, and grouped them into tests. A person still makes the calls on priority and on what counts as a real failure.'
  - question: 'Is it safe to run automated tests against a live store?'
    answer: 'Only if the tests are read-only. Placing orders, taking payments and sending emails should be off by default and hard-blocked on production, so nobody can switch them on by accident.'
  - question: 'What counts as a release on Shopify?'
    answer: 'More than a code deploy. Publishing a theme, installing or updating an app, and editing discounts, shipping rules or automations can all break a revenue path. Each one is a reason to run the smoke tests.'
---

<!-- WILL: The counts below are rounded and the defect count is left out, because your LinkedIn ties you to the company. If you get sign-off, swap in the exact numbers (2,362 tickets, 1,846 mapped, 122 tests, 495 scenarios, four defects found on the first runs). -->

Most ecommerce teams have a bug that will not die. You fix it, it ships, and two launches later a customer finds it again. Ours was a bundle discount that showed correctly on the product page and then disappeared somewhere between the cart and checkout. It had been fixed many times.

So I stopped fixing it and did something different. I took the entire bug history of a multi-store enterprise storefront I run and turned it into a regression suite. Claude did the reading and the writing. I made the calls. There was no QA team involved.

## What came out of it

- More than 2,300 tickets read, every one of them. About three in four mapped to a test; the rest weren't regressions.
- Those collapsed into about 120 tests covering roughly 500 scenarios.
- The 25 highest-value tests are automated in [Playwright](https://playwright.dev/) and run per store, on desktop and mobile.
- The first runs against production found real defects, including the discount bug that started all of this.

That last line is the one that matters. The suite paid for itself before it was finished.

## How it works

Five phases. The output of each one is the input to the next.

**1. Mine.** Read every ticket, not a sample. This is tedious for a person and trivial for an AI. It also matters more than it sounds: many of the real regressions were filed as tasks or clones, not bugs. Filter by issue type and you miss them.

**2. Group by behavior, not by ticket.** A test per ticket gives you thousands of brittle tests. A test per behavior, with the variations as scenarios, gave us about 120 we can maintain. Every old ticket still points to the test that now guards it.

**3. Rewrite each test as a journey.** The bug says "add-on shows full price in cart." The journey says "shopper picks an add-on, sees a total, adds to cart, and the same total holds in the cart and at checkout." Bugs live in the handoffs between pages, so that's where the tests have to look. Each journey gets a priority, and the top tier, the ones that touch every revenue path, becomes the smoke set.

**4. Explore before you automate.** We ran throwaway scripts against the live site to learn how it really behaves. Selectors and timing guessed from documentation would have failed on day one.

**5. Automate in a tight loop.** Write a test, run it, read the failure, and decide: is this a test problem, an environment problem or a site problem? Every failure gets a verdict before you move on.

## What I didn't expect

**A flaky test turned out to be a real bug.** One test kept losing the bundle add-on. The cause was clicking Add to Cart before the page had finished loading its interactive parts. That looked like a test timing issue. Then it clicked: a fast shopper can do exactly the same thing. It's a plausible root cause for the bug that kept coming back.

**A suite that's usually red gets ignored within a month.** We found one error that fired on every page and failed every test. It got its own dedicated test, so each failure now points to one cause. A suspected regression that turned out to be our own timing wasn't reported at all.

**Safety is a feature.** Orders, payments and emails are off by default and hard-blocked on production, even if someone flips the switch. That's the only reason it's safe to run against a live store.

**Wait for states, not timers.** Every reliable wait was a specific signal: a request finishing, a list holding steady, a URL changing. Never "sleep five seconds."

## Why this matters more for a small team

A large company can staff QA. A lean team can't, and a lean team is exactly who gets hurt when checkout quietly breaks on a Friday.

This is the piece I'd been missing from the Springspot foundation. The five checkpoints help a small team build and run faster: a design system, Claude connected to Figma, the platform and email on MCPs, and processes written down. None of them tells you whether what you just shipped broke the store. This does.

You don't need Jira for it. Your bug history is wherever your customers and your team complained: the support inbox, refund and order notes, team chat, the change history of your theme. And on a platform like Shopify, a "release" is wider than a code deploy. Publishing a theme, updating an app, and editing a discount or a shipping rule can each break a revenue path. Each one is a reason to run the smoke tests: on the preview before you publish, right after, and once a day on a schedule.

## Where to start this week

1. Collect every place a bug has ever been reported and have Claude read all of it. Ask for one line per issue: what broke, and where.
2. Group those lines by behavior and mark anything that has come back more than once. Recurrence is the strongest signal you have.
3. Write the top five as shopper journeys, start to finish. Automate those first, read-only.

You already paid for this test plan, one bug at a time. It's sitting in your ticket history.

<!-- WILL: Is "Regression Guard" still the working name for the paid playbook and the Regression Audit offer? If so, we can name it here and link it once it exists. -->

The full playbook, with the prompts, the catalog template and a starter test project, is coming to the Path. Until then, the [Score](/score) is the fastest way to see which of your systems need guarding first.
