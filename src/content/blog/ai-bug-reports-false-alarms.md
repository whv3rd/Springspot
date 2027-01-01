---
title: "Half the bugs our AI found weren't bugs"
description: 'AI is good at spotting a strange shopping session and bad at knowing why it happened. What about 50 tickets taught us about AI and QA.'
date: 2027-01-18
pillar: diary
topic: build-qa
tags: [ai-agents, jira, claude, regression-testing]
takeaways:
  - 'AI reviewed recorded shopping sessions and the findings became about 50 tickets. Roughly half turned out not to be bugs.'
  - 'AI can see that something odd happened. It often cannot see why.'
  - 'Telling developers to expect false alarms helps, but it does not reduce them.'
  - 'Treat what AI finds as leads to check, not as a list of defects.'
faq:
  - question: 'Can AI find bugs from session recordings?'
    answer: 'Yes, it can find sessions that look wrong much faster than a person watching them. Someone still has to check whether each one is a real defect.'
  - question: 'Why does AI report bugs that are not real?'
    answer: 'A confused shopper and a broken page can look the same in a recording. Mistyping a password looks like a login failure.'
  - question: 'How do I cut down on false bug reports from AI?'
    answer: 'Ask for evidence of an error, require steps to reproduce it, and have one person check findings before they become tickets.'
---

We had AI review recorded shopping sessions and tell us what was broken. Claude turned the findings into about 50 tickets, neatly written, with a description and a place to start.

Then the developers checked them. By my own rough count, about half weren't bugs, or couldn't be reproduced.

## What they turned out to be

Some were real, and they got fixed. We may not have found those for a long time otherwise.

The others were people being people:

- a shopper mistyping a password
- a shopper putting a coupon code in the wrong box
- a shopper skipping part of the address, then wondering why the form wouldn't continue

In a recording, each of those looks like a failure. Someone clicks, nothing happens, they click again and they leave. AI could see that something went wrong. It couldn't tell that the site had done what it was supposed to.

## The warning didn't fix it

With the next batch, we added a note telling developers to expect false alarms.

It was fair to the people doing the checking. It didn't lower the rate, at least in the one small batch that followed. Nothing about how the findings were made had changed. We'd only warned people.

## What I'd do differently

**Call them leads, not bugs.** A ticket says "fix this." Most of these should have said "look at this."

**Ask for the error, not the behavior.** "The shopper clicked three times" is behavior. A failed request, an error message or a wrong price is evidence. Findings with evidence go first.

**Check before filing.** One person spending an hour on the list costs less than several developers each chasing a few that go nowhere.

**Keep the near misses.** A shopper putting a coupon in the wrong box isn't a defect. If it keeps happening, it's a design problem. Send those to whoever owns the page.

## Was it worth it?

I think so. Nobody on a small team has time to watch hundreds of recordings, and real problems came out of it.

But the writing was never the hard part. AI made 50 tickets that all looked equally certain, and only half of them were. If you count tickets filed, that looks like a great week. Count the ones that led to a fix instead.
