---
title: 'Playbook: build a Klaviyo segment from a prompt'
description: 'Connect Claude to Klaviyo through its own MCP server, describe the customers you want, and get a segment and a draft campaign back.'
date: 2026-12-09
pillar: playbook
topic: marketing-mcp
tags: [klaviyo, mcp, segmentation, email-marketing, claude]
takeaways:
  - "Klaviyo runs its own MCP server, and it's a listed connector in Claude, so connecting takes minutes and no code."
  - 'Start by asking Claude what data you have: which metrics exist and what they are called. Segments built on guesses are wrong.'
  - 'Describe the customers in plain words, have Claude turn that into a definition, and check the definition before you create anything.'
  - 'Let Claude create segments and draft campaigns. Keep the send button for yourself.'
  - 'Read-only mode exists. Use it while you learn.'
faq:
  - question: 'Does Klaviyo have an MCP server?'
    answer: 'Yes. Klaviyo hosts a remote MCP server and recommends it over running one locally. In Claude you can add it from the connectors directory and sign in to Klaviyo with OAuth.'
  - question: 'What can Claude do in Klaviyo through the MCP?'
    answer: 'Read account data, metrics and reports, and, if you allow it, create and update segments, lists, templates, campaigns and flows. What you allow is up to you, including a read-only mode.'
  - question: 'Who can connect Klaviyo to Claude?'
    answer: "Klaviyo's documentation says the remote server is available to users with an Owner, Admin or Manager role."
  - question: 'Should AI send my email campaigns?'
    answer: 'No. Have it build the segment and draft the campaign, then review and send it yourself. It saves the work without handing over the decision.'
---

Checkpoint 4 is your marketing platform connected to Claude, so campaigns, flows and segments are a conversation instead of a morning in the builder. For most Springspot stores that platform is Klaviyo, and Klaviyo has made this easy.

## Connect it

Klaviyo runs a [remote MCP server](https://developers.klaviyo.com/en/docs/connect_to_the_klaviyo_mcp_server) and recommends it over the local one. In Claude, go to Settings, then Connectors, browse for Klaviyo, and sign in. That's it.

Two things from Klaviyo's docs worth knowing:

- You need an **Owner, Admin or Manager** role in Klaviyo to connect.
- There's a **read-only** option. To use it you add Klaviyo as a custom connector with `?read-only=true` on the server URL. If you're nervous, start there.

## The workflow: a win-back segment

The example: customers who bought from you more than once, but not recently. They know you, they liked you, and they've drifted.

**1. Ask what you have.** Before defining anything:

> Using Klaviyo, list the metrics in my account and tell me which one records a placed order. How many profiles have placed an order at all?

This sounds basic. It's the step that stops you building a segment on a metric name you guessed.

**2. Describe the customers in plain words.**

> I want a segment of customers who have placed an order at least twice, ever, but not in the last 120 days, and who can receive email marketing. Show me the segment definition you'd create, and estimate how many people are in it, before you create anything.

**3. Check the definition.** Read the conditions it proposes. Is the window right for your buying cycle? Should it exclude anyone who has a refund, or who unsubscribed from a specific list? Change it by saying so.

**4. Create it.**

> Create that segment and call it "Win-back: repeat buyers, 120 days lapsed".

**5. Draft, don't send.**

> Draft an email campaign to that segment, using my most recent campaign as the template. Leave it as a draft.

Then you open Klaviyo, read it, change what's off, and send it yourself.

<!-- WILL: Got a real segment you've built this way (no customer data)? The definition, roughly how long it took versus the builder, and a screenshot of the draft would make this post. -->

## Why this changes the job

The segment builder isn't hard. It's slow, and the slowness means good ideas don't get tried. When a segment is a sentence, you try more of them: lapsed VIPs, first-time buyers of one category, subscribers who never bought. The cost of an idea drops to a minute.

The same connection does reporting:

> How did my last five campaigns do on revenue per recipient, and what did the best one have in common?

## Guardrails

- **Keep the send for yourself.** Drafts only.
- **Name things clearly.** Segments and drafts Claude creates should say what they are, so you can find and clean them up.
- **Don't paste customer lists into chat.** The MCP works inside Klaviyo; the data doesn't need to leave it.

## What's next

Email is half of Checkpoint 4. The other half is knowing what's working: search, analytics and behaviour. I [set that up with Claude in one evening](/blog/analytics-setup-with-claude).

The [Marketing MCP track](/path/marketing-mcp) has the full setup, more workflows and the checklist for a 4. The [Score](/score) will tell you where you stand.
