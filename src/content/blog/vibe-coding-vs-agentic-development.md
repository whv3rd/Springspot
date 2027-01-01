---
title: 'Vibe coding vs. agentic development'
description: 'Both start with an idea and an AI. The difference is whether someone understands the steps, checks the work and limits what the AI can do.'
date: 2027-01-11
pillar: shift
topic: build-qa
tags: [ai-development, ai-agents, access-control, claude-code]
takeaways:
  - 'Vibe coding is handing an idea to AI and accepting what comes back without understanding it.'
  - 'In agentic development AI still does much of the work, but a person knows the steps and checks that the result is right, secure and able to grow.'
  - 'AI can do a good job on the wrong plan if it does not know how your business works.'
  - 'Give AI permission the way you give people access: only what the job needs.'
faq:
  - question: 'What is vibe coding?'
    answer: 'Having an idea, asking AI to build it, and accepting the result without checking or understanding how it works.'
  - question: 'What is agentic development?'
    answer: 'AI agents do much of the work, while a person who understands the goal and the steps sets the limits and checks the result.'
  - question: 'How much permission should I give an AI agent?'
    answer: 'Only what the job needs. Let it run routine jobs you have set up and tested, and have it ask before it publishes anything or changes a live feature.'
  - question: 'Why do AI reports come out wrong?'
    answer: 'Often because nobody checked the inputs. AI can do the math correctly on the wrong data, and the report still looks finished.'
---

Two people have the same idea. Both open the same AI tool. A few hours later, both have something that works.

One of them can tell you why it works. That's the difference.

## What vibe coding is

Vibe coding is when you have an idea but no clear picture of how to get from zero to a finished product. So you let AI recommend the approach, build it and tell you it's done, and you never really check or understand what happened along the way.

Agentic development uses the same tools. AI may do just as much of the typing. But someone knows where they are now, where they're headed and which steps have to happen in between. They can check that what AI did is correct and secure, that it meets the rules, and that it will still hold up when the business grows.

It isn't about how much AI does. It's about whether anyone is paying attention.

## Where it goes wrong first: the data

The place I see this most is reporting. I can't tell you how many bad reports I've seen go out because someone trusted AI to calculate something and didn't check the inputs.

The math can be fine. The report looks finished, so nobody questions it. But it's pulling from the wrong place, and now people are making decisions with it.

Checking harder each time isn't the fix. Agree on the inputs and definitions once, and have AI use the same ones every time. Then spot-check the result against a number you already trust.

## Where it goes wrong quietly: the strategy

The harder mistakes look like good work.

I've worked on a store where shoppers don't start with a category. They start with what the product has to fit. More than once, AI has designed an experience around the category structure, because that's what the site's navigation suggested mattered most.

It was a sensible plan for a different store. If we'd relied on AI alone, we could have shipped the wrong strategy.

AI didn't know what it was missing, so it couldn't flag it. Someone who understood the business had to catch it. That's why every design and UX decision made with AI should be checked by a person who knows how those customers shop.

## What permission looks like day to day

You can let AI do almost everything now, including approve its own work. Whether you should is a different question.

I think about it the way I think about [security](/security). You don't give a new hire admin access to everything. You give people what their job needs. AI should work the same way.

For me, that comes out as three levels:

| Level                  | What AI does                                              | Example                                |
| ---------------------- | --------------------------------------------------------- | -------------------------------------- |
| Runs on its own        | Repeats a job I've set up carefully, and nothing else     | A scheduled check                      |
| Acts, and says it's AI | Posts for me without asking, clearly marked as from a bot | Comments on Jira tickets               |
| Asks first             | Prepares the work, then waits for my yes                  | Posting to my site, changing a feature |

The label on the second one matters. If a comment comes from my bot, people should know that, and they should know they can come to me when the bot can't help.

Where you draw these lines is partly comfort. Start with more asking, and loosen it as a job proves itself.

Then back it up with real limits. Telling an AI not to touch something helps. Not giving it access is better. The same goes for the people using it: a connection shouldn't let anyone do more through AI than they could do themselves.

## Keep the history

Keep the work in a repository such as GitHub or Bitbucket. You get a record of every change, who or what made it, and a way back when something breaks. With code pasted from a chat, you have the latest version and not much else.

## Which one are you doing?

Ask yourself three things about the last thing you built with AI:

1. Could you explain how it works to someone else?
2. Do you know where its data comes from?
3. What could it change without asking you?

If you can't answer, that doesn't mean throw it away. It means you have some reading to do before you rely on it.

This is the work I had in mind when I wrote about [builders and directors](/blog/builders-and-directors). AI can do more of the building every month. Someone still has to know whether it built the right thing.
