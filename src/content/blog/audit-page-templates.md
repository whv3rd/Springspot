---
title: 'Playbook: audit your page templates before Figma'
description: 'Before you build a design system, find out what your site is made of. Claude can inventory every template and component in an afternoon.'
date: 2026-12-16
pillar: playbook
topic: design-system
tags: [design-system, page-templates, figma, claude]
takeaways:
  - 'A design system built from a guess at your site misses the pages that matter. Inventory first, design second.'
  - 'Your sitemap is the starting list. Claude can group every URL by template and count them.'
  - 'For each template, list the sections it uses. Sections that repeat across templates are your component library.'
  - 'One-offs are a signal. Most should become a variant of an existing component, not a new one.'
  - 'Rank templates by traffic and revenue, and build those in Figma first.'
faq:
  - question: 'What is a page template audit?'
    answer: 'A list of every kind of page on your site, such as home, collection, product, cart, blog post and landing page, with how many of each exist, which sections each one uses, and how much traffic and revenue it gets.'
  - question: 'Why audit templates before building a design system?'
    answer: 'So the system covers what your store actually needs. Without an audit you design the home page beautifully and forget the account pages, the policy pages and the third product layout.'
  - question: 'Can AI audit my website templates?'
    answer: 'Yes. Claude can read your sitemap, open a sample of each URL pattern, group pages by template and list the sections on each, through a web fetch or a browser agent. You check the grouping and add business context like revenue.'
  - question: 'How many components does a small store need?'
    answer: 'Fewer than most expect. Most small stores repeat the same few dozen sections. The audit shows which ones, and which one-offs can be folded into them.'
---

Checkpoint 1 is a design system, a component library and every page template in Figma. The word that matters is "every". Most design systems start with the home page and a product page, and then quietly stop. Six months later the AI is making pages that don't match, because half the site was never in the system.

So before you open Figma, find out what your site is actually made of.

## Step 1: list every page

Start with your sitemap. Every Shopify store has one at `/sitemap.xml`, and most other platforms do too. Ask Claude:

> Read my sitemap at [your store]/sitemap.xml and all the sitemaps it links to. Group every URL by pattern, like /products/, /collections/, /pages/ and /blogs/, and count each group.

That's your first view: how many product pages, collections, content pages and blog posts you really have.

## Step 2: find the templates

URL patterns aren't templates. Two product pages can use different layouts; a "page" can be a landing page or a policy. So go one level deeper:

> Open three examples from each group and tell me which ones share a layout. For each distinct layout, give it a name, list the sections on it from top to bottom, and count how many URLs use it.

Claude can do this with a web fetch, or with a browser agent if your pages need JavaScript to render. Check its grouping against what you know. You'll know that the "bundle" product page is different even if it looks similar.

## Step 3: turn sections into components

Now ask for the overlap:

> Across all the templates, list every section type, which templates use it, and how many variants of it exist. Mark the ones that appear on only one page.

The sections that repeat across templates are your component library. The one-offs are worth a hard look: most should become a variant of something you already have, not a new component. Every one-off you keep is one more thing the AI has to be told about.

<!-- WILL: Have you run this on one of the brands? A real count, like "18 templates, 34 section types, 9 one-offs, folded into 26 components", would make this. -->

## Step 4: rank by what matters

Not every template deserves the same care. Bring in your analytics:

> Using last quarter's data, rank these templates by sessions and by revenue.

Build the top of that list in Figma first, properly, with real tokens and components. The long tail can follow from the same parts.

## What you end up with

A single table: template, how many pages use it, sections in order, traffic, revenue, priority. That table is the brief for your design system.

## Then build the system

With the audit done, the design work is focused: a theme flexible enough for those templates, a component library that covers those sections, and a system the AI can follow. I wrote about that next step in [start with a theme, build the system, then just talk](/blog/theme-design-system-figma).

The [Design system track](/path/design-system) covers the full build, the templates and the checklist for a 4. See where you stand with the [Score](/score).
