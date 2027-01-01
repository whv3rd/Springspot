---
title: 'Twelve failed checks, one real release bug'
description: 'A failed test is a question, not an answer. How we sorted 12 red results after a large release and avoided a rollback we did not need.'
date: 2027-01-20
pillar: diary
topic: build-qa
tags: [regression-testing, playwright, ai-development]
takeaways:
  - 'After a large release, 12 automated checks failed. Only one failure came from the release.'
  - 'Most of the rest traced back to four older bugs, and one test was out of date.'
  - 'Sort failures by cause before you decide whether to roll back.'
  - 'Passing tests do not prove that everything in the release notes works. Check the notes against the live site too.'
faq:
  - question: 'Should I roll back a release when tests fail?'
    answer: 'Not until you know why they failed. Check whether each failure is new, was there before the release, or comes from the test itself. Roll back sooner if orders or payments are at risk.'
  - question: 'Why do automated tests fail when nothing is broken?'
    answer: 'The site may have changed on purpose while the test stayed the same, or the test may depend on timing or data that moved.'
  - question: 'What should I check after an ecommerce release?'
    answer: 'Run the tests that cover search, product pages, cart and checkout, then go through the release notes and confirm each item on the live site.'
---

A few hours after a large release, we ran our automated checks. Twelve came back red.

If you stop there, it looks like a bad release, and the next conversation is about rolling it back.

We didn't need to. Only one of the 12 was caused by the release.

## Where the other 11 came from

Most of them traced back to four bugs that were already there. The release didn't cause them. It was just the day we looked.

One wasn't a site problem at all. The test was out of date: the site had changed on purpose, and nobody had told the test.

So 12 failures came down to one release bug to fix, four older bugs to schedule and one test to update. That's a normal day, not an emergency.

## Sort before you react

Every failure gets one of four labels:

| Label            | What it means                        | What to do                  |
| ---------------- | ------------------------------------ | --------------------------- |
| **New**          | The release broke it                 | Fix now, or roll back       |
| **Old**          | It was broken before                 | Schedule it with other work |
| **Test**         | The site is right, the test is wrong | Update the test             |
| **Not sure yet** | You can't tell                       | Find out before you decide  |

The quickest way to tell new from old is to have run the same checks just before the release. If you didn't, look for the same problem in your [bug history](/blog/bug-history-test-plan).

Group them too. Several red results can have one cause, and fixing that clears all of them.

The exception is money. If people can't pay, don't spend an hour on labels. Roll back, then sort.

## The part the tests missed

We also went through the release notes line by line and checked each item on the live site.

Some of them were only partly working. No test failed, because no test covered them yet. They were new.

Automated tests tell you whether the things you already knew about still work. They can't tell you whether the new thing does what you said it would. A person, or an AI with the release notes and a browser, has to go and look.

## Try this on your next release

1. Run your checks before the release, so you know what's already red.
2. Run them again right after.
3. Label every failure before anyone suggests a rollback.
4. Read the release notes and confirm each item on the live site.
5. Write a test for anything new that matters.

A red result is a question. The useful work is answering it.
