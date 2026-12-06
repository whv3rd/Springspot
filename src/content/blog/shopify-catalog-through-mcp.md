---
title: 'Playbook: health-check your Shopify catalog via MCP'
description: Connect Claude to your store read-only, ask for a catalog health check, and get a ranked list of what to fix. One complete workflow for Checkpoint 3.
date: 2026-12-07
pillar: playbook
topic: platform-mcp
tags: [shopify, mcp, catalog, claude]
takeaways:
  - 'A platform MCP turns your catalog into something you can ask questions of, instead of something you export to a spreadsheet.'
  - 'Start read-only. Give the connection read scopes for products and inventory only, and add write access later, for one job at a time.'
  - 'The first useful job is a health check: products missing images, descriptions, SEO fields, SKUs or a collection, and anything active with no stock.'
  - 'Ask for the result as a ranked table with links, so you fix the things that cost you sales first.'
  - 'When you do let it write, work in small batches, preview every change and keep a log.'
faq:
  - question: 'What is a platform MCP?'
    answer: "A Model Context Protocol connection between an AI like Claude and your store platform's API. It lets Claude read and, if you allow it, change products, collections, inventory and orders by asking, instead of by clicking through the admin."
  - question: 'Does Shopify have an official MCP?'
    answer: "Shopify publishes an AI Toolkit with a Dev MCP server that gives agents its documentation, API schemas and validation, plus a Storefront MCP that shopping assistants use. For reading and changing your own store's data, you authenticate through the Shopify CLI or connect an Admin API MCP server with an access token from a custom app."
  - question: 'Is it safe to connect AI to my Shopify store?'
    answer: 'Start with read-only scopes, keep the access token out of shared files, and add write scopes only for a specific job. Have every bulk change previewed before it runs.'
  - question: 'What should I check in a catalog health check?'
    answer: 'Products missing images, alt text, descriptions or SEO titles; variants without SKUs or barcodes; products in no collection; active products with no stock; and drafts that should be live, or the other way round.'
---

Checkpoint 3 is your store platform and its full catalog connected to Claude. Most operators hear that and picture something big. It isn't. The first useful thing you'll do with it takes an afternoon to set up and about ten minutes to run.

## What "connected" means on Shopify today

There are a few pieces, and it's worth knowing which is which:

- **Shopify's [AI Toolkit](https://shopify.dev/docs/apps/build/ai-toolkit)** gives an agent like Claude Code Shopify's documentation, API schemas and validation. It's how Claude learns to work with Shopify correctly.
- **An Admin API connection** is how Claude reads and changes _your_ store: products, variants, collections, inventory. You either authenticate through the Shopify CLI, or connect an Admin API MCP server with an access token from a custom app in your store's admin.
- **The Storefront MCP** is for shoppers' AI assistants, not for you. You can ignore it for this.

<!-- WILL: Which connection do you use day to day (CLI, a specific Admin API MCP server, or something you built)? Naming it, with one sentence on why, would make this section concrete. A screenshot of a health-check result with product names blurred would be ideal. -->

## Set it up read-only

If you go the custom-app route, create the app in your Shopify admin and give it read scopes only: products and inventory are enough for this playbook. Copy the access token once and store it somewhere private, not in a shared doc or a repo.

Read-only is the point. A health check never needs to change anything, and starting here means the worst outcome of a mistake is a wrong answer, not a wrong catalog.

## The workflow: a catalog health check

Ask Claude for one thing at a time, and ask for evidence. A first prompt that works well:

> Using my Shopify store, list every active product and check it for: no images, images without alt text, an empty or very short description, a missing SEO title or description, variants without a SKU or barcode, not in any collection, and zero inventory across all locations. Give me a table with the product title, a link to it in the admin, and which checks it failed.

Then sharpen it:

> Rank that list by what's most likely to cost sales. Active and out of stock first, then missing images, then missing descriptions, then the rest. Group the fixes I could do in one sitting.

What comes back is a punch list instead of a spreadsheet. On a typical store you'll find a handful of things you'd never have spotted by scrolling: an old product still active with no stock, a variant with no SKU that breaks a feed, a collection-less product nobody can find.

## When you let it write

Once you trust the reading, add write access for one job, like filling in missing alt text. Then keep three rules:

1. **Small batches.** Ten products, not the catalog.
2. **Preview first.** Have Claude show you the before and after for each product, and approve the batch.
3. **Keep a log.** Ask it to write what it changed and when, so you can undo it.

Bulk changes without a preview are how a quick fix becomes a weekend. Shopify's API also has rate limits, so a large job will run in chunks anyway; that's fine.

## Limits worth knowing

- Claude sees what the API exposes. Some theme settings and app data live elsewhere.
- Counts across a large catalog take a while. Ask for a sample first, then the full run.
- It's a second pair of eyes, not the owner. Check the first few fixes in the admin yourself.

## Make it a habit

Run the health check every month, or after a big import. Save the prompt so it's the same every time; that's how a one-off trick becomes a process, which is Checkpoint 5.

The [Platform MCP track](/path/platform-mcp) covers the full setup, more workflows and the checklist for a 4 on this checkpoint. To see where your store stands today, take the [Score](/score).
