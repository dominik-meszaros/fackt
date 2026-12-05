---
title: "Read your cancellation reasons before you redesign anything"
seoTitle: "SaaS churn analysis: how to read cancellation reasons"
description: "Most churn surveys end up in a spreadsheet nobody opens. How we tag every reason, why most of them pointed at design, and how they turn into a redesign brief."
category: Retention
cover: /uploads/blog/cover-24.webp
date: 2026-12-04
draft: false
related: firecut
faq:
  - q: "How do you analyze SaaS cancellation reasons?"
    a: "Read every response yourself, give each one a single main tag (can't find it, can't figure it out, too much work, not worth the price, don't need it anymore), keep the user's exact words next to the tag, then count. The biggest tag is your next project."
  - q: "How many cancellation responses do you need?"
    a: "Fifty is enough to see a pattern. We read 100 for FireCut, and the split was clear long before the end: 68 of them came down to design problems."
  - q: "What if we do not collect cancellation reasons yet?"
    a: "Add one free text question to your cancel flow today: what made you cancel? Keep it optional and do not offer a list of answers, because a list tells you what you already thought, not what users actually felt."
---

Churn is creeping up, and the team is split. Sales says the price is too high. Product says a competitor shipped a feature you do not have. Meanwhile, in a CSV export nobody has opened, there are a hundred people who already told you exactly why they left.

**In the cancellations we read, most people did not leave because the product could not do the job. They left because they could not get it to do the job.** That is a design problem, and it is cheaper to fix than a missing feature or a lower price.

## Why the obvious fixes miss

When churn rises, teams reach for the levers they control: a discount, a new feature, a win-back email. All three assume people left for the reason the team already believed.

Cancellation reasons are messier and more useful than that. "Too expensive" often means "I only used one thing it does". "Missing features" often means "I never found the feature you already have". You only see that when you read the words, not when you count a dropdown.

## The churn tag map

Give every response exactly one main tag. Five are enough:

1. **Can't find it.** The product does what they wanted, but they never found where. (Discoverability)
2. **Can't figure it out.** They signed up, looked around and did not know where to start. (Onboarding)
3. **Too much work.** They used it, but the steps, settings or defaults made every task slower than it should be. (Workflow friction)
4. **Not worth the price.** They understood it, used it and decided it costs too much for what they get.
5. **Don't need it anymore.** The project ended, the team changed, life moved on.

The first three are design problems. They are fixable without changing your price or your roadmap, and they are usually the biggest group.

## What 100 cancellation reasons showed us

FireCut is an AI editing plugin for Premiere Pro with 12 tools, from removing silences to generating captions. Before we drew a single screen, we read 100 of its cancellation responses and tagged them one by one.

68 of the 100 came down to design problems:

- **35: too much work.** Settings were rigid and hidden, so every edit took more steps than it should.
- **29: can't figure it out.** People opened the panel, saw a flat grid of 12 buttons and did not know where to begin.
- **4: can't find it.** They wanted a tool FireCut already had.

One response summed it up: "please don't complicate the interface of removing silence".

Every tag became a design decision. Presets first and saved workflows answered the friction. A home that tells you where to start, plus a guided first run, answered the confusion. Search and four simple tool groups answered discoverability. You can see the full process in the [FireCut case study](/work/firecut).

## Before and after: the brief changes

The tagging does not just tell you what is wrong. It rewrites the brief.

- **Before:** "Users say it's too complicated. Let's add tooltips."
- **After:** "29 of 100 people who left did not know where to start. The home screen needs one clear starting point and a guided first run."

- **Before:** "People think we're expensive. Let's test a cheaper plan."
- **After:** "Read the 'too expensive' answers again. If most of them mention using only one feature, the rest are hard to find: people pay for 12 tools and see one."

The second version of each brief is something a designer can act on tomorrow, and something you can measure after launch.

## Do this today: tag 50 reasons in 45 minutes

1. Export your last 50 cancellation reasons from wherever they live: your billing tool, your cancel flow survey, or support tickets that mention cancelling.
2. Open a sheet with three columns: the exact words, one tag from the map above, and the screen or step it points to (if any).
3. Read each one and tag it. Do not discuss, do not skip the rude ones. One tag each.
4. Count the tags. Look at the biggest design tag and read its quotes again, one after another.

Want to skip the counting? Paste them into our free [churn reason tagger](/tools/churn-reason-tagger): it tags each reason with this map and shows how many point at design, right in your browser.

If you have no cancellation reasons at all, add one optional free text question to your cancel flow: "What made you cancel?" In a month you will have your first 50.

## Why this is hard to see from the inside

Your team reads cancellation reasons through the roadmap. If the next big project is a new feature, every "missing X" looks like proof. If the next project is pricing, every "expensive" does too. It takes someone without a stake in the answer to tag them honestly.

That is the first thing we do in an audit: read what your users said on the way out, find the screens behind it, and rank the fixes by how many people they would have kept. If churn is the number keeping you up, send us your product for a [free audit](/audit), or book a call and bring your cancellation export with you.
