---
title: 'One evening, five tools: Claude set up my analytics'
description: 'Search Console, GA4, Bing, Clarity and Tag Manager, set up by Claude in my browser: what it did, where it asked, what it found.'
date: 2026-12-04
pillar: diary
topic: marketing-mcp
tags: [search-console, ga4, bing-webmaster, microsoft-clarity, google-tag-manager, claude-in-chrome]
takeaways:
  - 'Write the job down first. A one-page brief with the steps, the stop rules and what not to touch did more for the result than any single prompt.'
  - "Where a tool has no MCP that can change settings, Claude can do the work in your browser, the same clicks you'd make."
  - 'The agent stopped at every consent screen, terms page and final Submit. That is the setup you want, not a slowdown.'
  - "The biggest win wasn't the setup. It was finding that my custom GA4 events had never been wired up in Tag Manager."
  - 'Check the work. One of 22 GA4 definitions came out wrong, and it was caught only because the final list was compared against the spec.'
faq:
  - question: 'Can Claude set up Google Search Console and GA4 for me?'
    answer: 'Yes, with a browser agent like Claude in Chrome working in your own signed-in browser. It can submit sitemaps, inspect URLs, link GA4 to Search Console and register custom dimensions. You approve consent screens and anything irreversible.'
  - question: 'Why not use an MCP for Google Analytics?'
    answer: "Google's official Analytics MCP server reads reports and settings but doesn't change configuration, so setup work like linking products or registering dimensions still happens in the admin screens. That's where a browser agent fits."
  - question: 'How do I add Microsoft Clarity to every page of a site?'
    answer: 'If Google Tag Manager already loads on every page, add Clarity as a tag in GTM that fires on All Pages and publish the container. No code change or redeploy needed.'
  - question: 'Is it safe to let an AI agent click around my Google account?'
    answer: 'It can be, with rules: work in new tabs, stop before anything you are unsure of, never enter passwords or payment details, and get explicit approval for consent screens, terms and publishing. Watch the first few runs.'
---

I'd been putting this off for weeks. Search Console, GA4, Bing, a heatmap tool, the tag manager that ties them together. None of it is hard. All of it is fiddly, and every screen wants a decision.

So I handed it to Claude, working in my own Chrome through [Claude in Chrome](https://claude.com/chrome), and watched. This is what happened on one evening's work on willvinton.com, which is also where Springspot lives for now.

## I wrote the job down first

Before anything ran, I wrote a one-page brief. It listed the steps in order, the URLs that mattered most, which pages are noindex on purpose so they wouldn't be "fixed", and three rules:

- Work in new tabs.
- Stop and ask before anything you're unsure of.
- If a page or button doesn't respond after two tries, tell me instead of retrying.

That brief did more for the result than any clever prompt. It's the same lesson as the rest of Springspot: set up the foundation and the rules, then just talk.

## Search Console and Bing

The property was a Domain property and already verified. Claude submitted the sitemap index, which first came back as "Couldn't fetch". Instead of panicking or resubmitting, it checked the file itself loaded and was valid, then looked again a few minutes later: Success.

Then URL Inspection, one priority page at a time. Every one of the ten was already on Google, so none of the daily indexing requests got spent. On the first three it ran a live test to check structured data. Two were clean. The Springspot landing page showed no rich-result structured data at all, which is now on my list.

It added a separate property for the Springspot section, which verified itself through the existing DNS record, and submitted that section's sitemap.

For Bing, it used Bing's "Import from Google Search Console". Here it stopped twice: once before signing in with my Google account, and again at Google's permission screen, where it spelled out the scope (view-only Search Console data) before I said yes.

## GA4, Clarity and the thing I'd missed

Linking GA4 to Search Console took a minute, and it showed me the review screen before the final Submit, as I'd asked.

Then I asked for [Microsoft Clarity](https://clarity.microsoft.com/) on every page. Claude read the site's repo first and noticed that Google Tag Manager already loads on every page, including the Springspot pages added at deploy time. So instead of editing code, it added Clarity as a tag in Tag Manager. Clarity's one-click Tag Manager setup failed, because my access to the container comes through an organization rather than directly. It said so plainly and added the tag by hand.

Before publishing, it checked the workspace had no other unpublished changes, so the publish would carry only Clarity. Tag Manager then asked me to accept its terms for custom code, and it stopped for that too.

While it was in there, it compared the live container with the tracking docs in my repo and found the real problem: the tag that forwards my custom events to GA4 had never been imported. Calls to action, form starts, leads, Score steps: none of it had ever reached GA4. Only page views had.

So it imported that tag (merging, not overwriting, so Clarity survived), switched off the GA4 features that would now double-count, and registered the 21 custom dimensions and one metric my docs listed.

## Where it slipped, and why it didn't matter

One of those 22 definitions came out wrong: leftover text in a form produced a garbled name and parameter. It was caught because the last step was comparing the final list against the spec, line by line. Claude archived the bad one, recreated it correctly, and told me what happened.

That's the part I'd underline for any operator. The agent will make the occasional mistake, exactly like a person would. Build the check into the job.

## What an MCP did and didn't do

Most of this was browser work because the tools don't offer MCPs that change settings. [Google's Analytics MCP server](https://developers.google.com/analytics/devguides/MCP) is built for reading reports and configuration, not editing them. Clarity's [MCP server](https://github.com/microsoft/clarity-mcp-server) reads your analytics through its data export API. Both are perfect for the next step: asking questions of the data. Neither sets anything up.

That's the split I've landed on. MCPs for working with your data every day. A browser agent for the setup screens that only exist as screens. I wrote more about that in [when there's no MCP](/blog/no-mcp-use-the-browser).

## What it cost

One evening, a written brief, and about a dozen approvals from me. No agency, no ticket, no waiting.

<!-- WILL: Want to add a line on how long this would have taken you by hand, or what you'd have paid someone? A real comparison makes this land. -->

If your measurement is in the same half-finished state mine was, take the [Score](/score). Marketing and measurement is Checkpoint 4.
