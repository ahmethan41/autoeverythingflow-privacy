---
title: "You're Requesting Generations Too Quickly" in Google Flow: What to Do
description: Google Flow says you're asking too fast? What Google says about this limit, how long to wait, what doesn't help, and how to send many prompts without hitting it.
category: Fix a problem
published: 2026-12-25
updated: 2026-12-25
verified: 2026-12-25
verified_in: against Google's help pages
related: google-flow-unusual-activity-error, google-flow-not-working-fixes, run-many-prompts-in-google-flow
image: /assets/img/guides/covers/google-flow-requesting-generations-too-quickly.webp
---
You press send and Flow answers: **"You're requesting generations too quickly. Please wait a moment and try again."** Some people see other words for the same thing, such as "You are asking too fast. Please slow down". Your prompt is fine. Flow is limiting how often you can send.

> **Quick answer:** stop sending, wait a few minutes, then send **one** prompt. If it works, continue with a longer pause between prompts. If you have already made a lot today, expect a slower pace for the rest of the day.

## What Google says about it

Google's help page explains three things:

- **It is a rate limit.** Google limits generations to share its computers fairly between all users and to prevent abuse. It applies especially to **zero-credit models**, and that includes the image models in Flow.
- **It gets stricter as the day goes on.** After a large number of generations in one day, the number you can make within a minute goes down.
- **There is no fixed number.** Google says it is constantly tuning these limits, so any "X prompts per minute" you read somewhere is a guess.

Source: [Google Flow Help, "Why do I see 'You're requesting generations too quickly'?"](https://support.google.com/flow/answer/16353333)

## Fix it in this order

1. **Stop and wait a few minutes.** Don't keep pressing send.
2. **Close other Flow tabs and devices.** If a second tab, a phone or a tool is also sending, pause it. It is the same account.
3. **Reload the page.** Google says generations that don't show up at first can appear after a refresh, so check what is already there before you send again.
4. **Send one prompt at x1.** x4 asks for four results at once.
5. **Continue slowly.** Wait for a result to finish before you send the next one.
6. **Still blocked? Leave it for the day** and try again tomorrow.

## This is not your daily limit

Two different limits are easy to mix up:

| | Rate limit (this message) | Daily image limit |
|---|---|---|
| What it counts | How fast you send | How many images you make per model |
| How big | Not published | For example 20 a day with Nano Banana 3 without a plan, 150 with Plus or Pro |
| When it ends | When you slow down; slower after a busy day | 24 hours after your first image with that model |

If one model has reached its daily limit, another one may still work: Nano Banana 3 has its own limit, and Nano Banana 2.1 and 2 Lite share one. All numbers are in our [credits and limits guide](/guides/google-flow-credits-explained.html). Switching models does not lift the rate limit.

## When it doesn't go away for hours

In Google's developer forum, users describe being stuck for [several hours](https://discuss.ai.google.dev/t/account-locked-requesting-generations-too-quickly-persisting-5-hours-error-253-manual-reset-request/169207), and one for [more than a week](https://discuss.ai.google.dev/t/generation-error-during-the-week-youre-requesting-generations-too-quickly-please-wait-a-moment-and-try-again/169524). Some call it "error 253". What they had already tried without success:

- clearing the cache and cookies
- an incognito window
- a new project

That makes sense if the limit is tied to your account and not to your browser.

Posting in that forum won't unlock it either. The answer there is that the forum is for the Gemini API and AI Studio, and that Flow problems go through **Flow's own feedback**: open the **⋮** menu in Flow, choose **Send app feedback**, and write down when it started and which model you used. If you pay for a Google AI plan and were charged by mistake, contact Google One support.

## How to send a long list without hitting the limit

- **Leave a real pause.** Flow needs time to finish a result. Our extension waits 45 seconds between prompts unless you change it, and a longer wait is safer for a long list.
- **Split big lists.** Two lists of 25, a few hours apart, are easier on the limit than 50 in one go.
- **Use x1.** Ask for more versions only of the shots you like.
- **One place at a time.** Don't run a batch in one tab and work by hand in another.

:::cta
**Set the pause once.** Auto Everything Flow sends your list one prompt at a time and waits in between. It can't lift Google's limit. If you see this message, stop the list, raise the wait and continue later.
:::

## Common questions

### Do I lose credits when this message appears?

Google says credits are taken when a generation begins, and come back within an hour if it fails. Check your balance under your profile picture. If something is still missing after that, contact Google One support.

### Will a paid plan remove the limit?

It raises the daily image limits. Google does not promise that it removes the rate limit, and paying users report this message too.

### Should I use a VPN or a second account to get around it?

No. A VPN can trigger a different block, the ["unusual activity" message](/guides/google-flow-unusual-activity-error.html), and Google says these limits exist to prevent abuse. Slowing down is the fix.
