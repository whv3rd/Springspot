---
title: 'Playbook: AI watchers for a small stack'
description: "A solo operator can't watch every patch, key and login. Four scheduled AI watchers can, and flag only what needs you."
date: 2027-01-04
pillar: playbook
topic: security
tags: [monitoring, ai-agents, access-control, vendor-risk]
takeaways:
  - 'The four habits that keep a small stack safe all fail the same way: nobody remembers to do them. Watchers remember.'
  - 'Start from an inventory: every system, every key, every admin account and who owns it. The watchers work from that list.'
  - 'Four watchers cover most of it: patches and advisories, key rotation, access review and unusual activity.'
  - 'Watchers read and report. They never fix, rotate or delete on their own; you do.'
  - "Don't give a watcher more access than it needs to look. A watcher with every key is a new risk, not a defence."
faq:
  - question: 'What is an AI watcher?'
    answer: 'A scheduled AI task that checks something on a regular basis, like new security advisories for your tools, keys due for rotation or new admin accounts, and tells you only when something needs attention.'
  - question: 'Can AI monitor security for a small business?'
    answer: "It can do the watching: reading vendor advisories, comparing access lists, checking dates and scanning activity for anything unusual. It's not a replacement for a monitoring service, and the decisions and fixes stay with a person."
  - question: 'How often should security watchers run?'
    answer: 'Patches and advisories weekly, or daily for anything public-facing; key rotation monthly; access reviews monthly; activity checks as often as your tools allow.'
  - question: 'Should an AI agent rotate API keys automatically?'
    answer: 'Not to start. Have it tell you which keys are due and walk you through rotating them. Automating rotation safely depends on each tool, and a mistake can take a store offline.'
---

In [security without a DevOps team](/blog/security-without-a-devops-team) I laid out four habits: patch everything you run, rotate keys, give every key the least access it needs, and allowlist who can reach your systems. I ended by saying a solo operator can't watch all of that by hand.

This is the follow-up: how AI can do the watching.

## Start with an inventory

Watchers need something to watch. Before anything else, write one list, and keep it somewhere permanent:

- **Systems:** every tool and service you run, with its admin URL and where its security advisories are published.
- **Keys:** every API key and token, what it can access, which system uses it, and when it was last rotated. Not the key itself; never the key itself.
- **Admins:** every person or service with admin access to each system.

It's tedious once. Claude can help draft it from your accounts and connections, and you check it. It's also the single most useful security document a small business can have.

## Four watchers

Each one is a scheduled task: a written prompt that runs on a schedule, reads, compares, and reports back.

**1. Patches and advisories.** Weekly, or daily for anything public-facing.

> For each system in my inventory, check its security advisories and changelog since the last run. Tell me about anything rated high or critical that affects something I run, with a link and what to do.

**2. Key rotation.** Monthly.

> From my inventory, list every key last rotated more than 90 days ago, and any key with broader access than its job in the inventory needs. Rank them.

**3. Access review.** Monthly.

> Compare the admin users in each system I can reach with my inventory. Flag anyone not on the list, anyone who has left, and anyone without MFA where the system shows it.

**4. Unusual activity.** As often as your tools let you read activity.

> Look at the staff and API activity logs I can access since the last run. Flag logins from new places, new apps or integrations, permission changes and large exports.

<!-- WILL: Do you run any of these yourself today, at the brands or at work? Which one caught something first? One real example would make this playbook. -->

## Rules for watchers

- **Read and report, nothing else.** A watcher never rotates a key, removes a user or changes a setting. It tells you; you act.
- **Least access, again.** Give each watcher read-only access to what it needs to look at. A watcher holding every key is a new single point of failure.
- **Quiet when nothing's wrong.** A report every week saying "all fine" in three paragraphs gets ignored. Ask for one line when there's nothing, and detail only when there's something.
- **Keep the inventory current.** When you add a tool or a key, the inventory changes first. The watchers are only as good as the list.

## Where to run them

Anywhere you can schedule an AI task: a scheduled task in Claude, a scheduled job in your own tools, or a small script that calls the model. The prompt and the inventory matter more than the scheduler.

Start with one, the patches watcher, and add the rest as you trust them.

If you'd rather have someone review the whole stack once and set this up with you, that's what [Springspot Security](/blog/springspot-security) is for.
