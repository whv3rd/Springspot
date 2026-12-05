---
title: 'Playbook: your first on-system page with Claude + Figma'
description: 'Connect Claude to Figma, give it your design system as rules, and have it build a real page from your own components. Checkpoint 2.'
date: 2026-12-18
pillar: playbook
topic: ai-design
tags: [figma, mcp, claude, design-system]
takeaways:
  - "Figma's remote MCP server lets Claude read your files and write native Figma content: frames, components and auto layout."
  - "On-system means built from your library's components and variables, not from shapes that look like them."
  - 'Write the rules down before you ask for a page: which library, which tokens, what not to do.'
  - 'Start with one simple page and review it against a short checklist, then iterate by talking.'
  - 'Writing to the canvas is in beta and needs a Full seat outside your drafts. Check the current terms before you plan around it.'
faq:
  - question: 'Can Claude design pages in Figma?'
    answer: "Yes. Through Figma's remote MCP server, Claude can create and edit native Figma content in a design file, using your components and variables. Figma calls this writing to the canvas."
  - question: 'What does on-system mean?'
    answer: 'A page built entirely from your design system: library components, design tokens for colour, type and spacing, and auto layout. Nothing drawn by hand that should have been a component.'
  - question: 'What do I need to connect Claude to Figma?'
    answer: "A Figma account, the remote Figma MCP server added to Claude, and a design system in Figma for it to follow. Figma's help center lists which clients support writing to the canvas and the seat it needs."
  - question: 'How do I stop AI designs drifting off-brand?'
    answer: 'Give it your design system as rules, ask it to read your library and variables before building, and review each page against a checklist: only library components, only tokens, auto layout throughout.'
---

Checkpoint 2 is Claude connected to Figma and making on-system pages and assets. It's the checkpoint people get most excited about and get wrong most often, because "AI made a page" and "AI made a page from my design system" look the same in a screenshot and are completely different in practice.

This playbook is the second one. Your first on-system page.

## What you need first

- **A design system in Figma.** Checkpoint 1. Components, variables for colour, type and spacing, and at least the templates you'll use. If you don't have this yet, [start with the template audit](/blog/audit-page-templates).
- **Figma's remote MCP server connected to Claude.** Figma recommends the [remote server](https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server) at `mcp.figma.com/mcp` over the desktop one; it's the one that can write to the canvas.
- **The right seat.** Per Figma's help center, writing outside your drafts needs a Full seat, and writing to the canvas is free during its beta and will become a usage-based paid feature. Check the current terms.

## Write the rules down

This is the step that decides whether the page is on-system. Before you ask for anything, give Claude a short rules note:

- **The library:** the name of your component library file and that every element must be an instance from it.
- **The tokens:** use variables for colour, type and spacing; never raw values.
- **Layout:** auto layout everywhere; mobile and desktop frames.
- **Don'ts:** no detached instances, no new components without asking, no stock imagery unless told.

It's the same idea as the rest of Springspot: the system is the source of truth, not the AI's taste.

## The workflow

**1. Make it read first.**

> In my Figma file [link], read the component library and the variables. List the components you'd use for a collection landing page, and the colour and spacing variables. Don't create anything yet.

If it can't find something, fix that now. It's much cheaper than fixing a page.

**2. Brief one simple page.** A landing page for one collection is a good first one: a hero, a short intro, a product grid, a call to action.

> Build a desktop and a mobile frame for a landing page for our winter collection, using only instances from the library and our variables. Hero with headline and image, intro text, a product grid of eight, and a newsletter block. Name every layer.

**3. Review against a checklist.**

- Every element is a library instance, none detached.
- Colours, type and spacing are variables, not raw values.
- Auto layout throughout; it resizes cleanly.
- Mobile isn't just the desktop squeezed.

**4. Iterate by talking.**

> The hero's too tall on mobile. Use the compact hero variant. Swap the grid to the four-column product card with quick add.

Each change is a sentence, and each change stays on-system because the rules haven't changed.

<!-- WILL: A before/after from one of your own files (even a simple landing page) and roughly how long it took would make this real. Note anything that tripped Claude up, like a component it couldn't find. -->

## What to expect

The first page takes longer than you'd like, mostly because you'll find gaps in your system: a variant that doesn't exist, a token that was never set. That's useful. Every gap you fill makes every later page faster.

By the third or fourth page, you're doing what I described in [start with a theme, build the system, then just talk](/blog/theme-design-system-figma): working like a designer by describing what you want.

The [AI and design track](/path/ai-design) covers the full setup, the rules template and the checklist for a 4. Take the [Score](/score) to see where you stand.
