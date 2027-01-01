---
title: 'Your backlog is the bottleneck, not your developers'
description: "Once a store has a small team, development usually isn't the problem. Priorities are. How to find the work that matters in a messy ticket list."
date: 2027-01-13
pillar: shift
topic: processes
tags: [jira, agile, small-team, claude]
series:
  name: teams
  part: 1
takeaways:
  - 'A small team usually has enough developers. What it lacks is one agreed list of what comes next.'
  - 'Most of a messy backlog is duplicates, finished work and ideas written up as tasks.'
  - 'AI can read every ticket and group them. A person still decides what matters.'
  - 'Keep ideas, decisions and work in separate places.'
faq:
  - question: 'Why does a small ecommerce team need a backlog?'
    answer: 'So requests from different people end up in one ordered list, instead of whoever asked last going first.'
  - question: 'Can AI clean up a Jira backlog?'
    answer: 'It can read every ticket, group related ones and find likely duplicates or finished work. A person should confirm before anything is closed.'
  - question: 'Jira or Linear?'
    answer: 'Either can work. What matters is that requests, priorities and code changes connect in one place the whole team uses.'
---

When you run a store alone, the backlog is in your head. That works, because the person who knows what's next is the person doing it.

Then you get a team. Now there are developers, maybe in-house, maybe outside, and many of them are already good with AI. Building isn't what slows you down anymore. Deciding is.

## Why it gets stuck

At this size there's usually a business team with strong opinions. Marketing wants one thing, sales wants another, and customer service has a list of its own. Each request makes sense by itself. Together they conflict with each other, and with what you already planned.

Without one shared list, the work goes to whoever asked last or loudest.

That's why a tool like Jira or Linear belongs in the setup. It gives you one place to:

- collect requests from everyone
- put them in order
- let several developers work on different things at once
- connect the work to the code that changed
- show what was done, and when, without building a new report each time

But a tool full of tickets isn't the same as a plan.

## 400 tickets, about 15 that mattered

On one program I worked on, around 400 tickets mentioned the topic, spread across two boards. Nobody could say how much work was really left.

I had Claude read all of them. About 15 were still open. It grouped those into four themes, and it found originals that were still open after a copy of the same work had already shipped.

That changes the conversation. Nobody can set priorities across 400 tickets. Anyone can have a useful argument about four themes.

Months later, the team did a second cleanup. About 60 roadmap tickets were archived in one go. Ideas with no date moved out of the ticket system, related ideas were merged, and open decisions got their own log.

## Three lists, not one

Most messy backlogs mix three different things:

| What it is    | The question it answers    | Where it goes                          |
| ------------- | -------------------------- | -------------------------------------- |
| **Ideas**     | Should we do this someday? | An ideas list, reviewed now and then   |
| **Decisions** | What do we have to settle? | A short log with an owner for each one |
| **Work**      | What are we doing next?    | The backlog, in order                  |

An idea written up as a ticket looks like a promise. Someone will ask when it's shipping.

## How to clean yours up

1. **Pick one topic**, not the whole backlog. Choose the one people argue about most.
2. **Have AI read every ticket about it**, open and closed. Ask for the open ones grouped by theme, likely duplicates, and anything that looks finished.
3. **Check its list before you close anything.** It can tell you two tickets look alike. Your team knows if they really are.
4. **Move the ideas and decisions out.**
5. **Put what's left in order, and share it.** If someone wants to move their request up, they can say what should move down.

That last step is the job. AI can do the reading. Choosing what doesn't get done is still yours.
