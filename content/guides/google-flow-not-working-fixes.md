---
title: Google Flow Not Working? Fixes for the Most Common Errors
description: Unusual activity, generating too quickly, stuck Pending cards, audio failures, missing credits. What each Google Flow error means and how to fix it.
category: Fix a problem
published: 2026-12-16
updated: 2026-12-25
verified: 2026-12-25
verified_in: against Google's help pages
related: google-flow-requesting-generations-too-quickly, google-flow-unusual-activity-error, google-flow-credits-explained
image: /assets/img/guides/covers/google-flow-not-working-fixes.webp
---
Google Flow is usually smooth, but when something goes wrong the messages can be vague. This guide lists the errors people run into most, what Google's own help pages say they mean, and the fixes worth trying, in order from quickest to slowest.

> **Quick answer:** wait a minute and try again, turn off any VPN or proxy, check the notifications at the top right of Flow, and make sure your prompt doesn't involve real famous people. Credits for failed generations come back within an hour, according to Google.

:::cta
**A few prompts failed in a long list?** Connect your AI to our free Chrome extension. It finds the failed ones, changes the words and sends only those again.
:::

## First, a 60-second checklist

Before anything else, check these:

1. **Are you signed in with the right Google account?** Credits and projects belong to one account. Click your profile picture to see which one, and how many credits it has.
2. **Do you have credits left?** The same panel shows your balance and the reset date. Images in our account cost 0 credits but have a daily limit; videos cost credits.
3. **Are you in a supported country, without a VPN?** Google says a VPN does not make Flow available in unsupported regions.
4. **Are you using Chrome or Edge?** Google's help asks for a Chromium-based browser on a computer.
5. **Reload the page.** It sounds obvious, but it clears many stuck states.

## "We noticed some unusual activity"

Google lists two fixes:

- **Retry after a couple of minutes.**
- **Disable VPNs or proxies.**

What else helps, from our experience:

- Don't send many prompts in a very short time from several tabs or devices at once.
- If you use browser extensions that change pages, try one generation with them switched off (that includes ours) to rule them out.

Still there? Our [unusual activity guide](/guides/google-flow-unusual-activity-error.html) has a step-by-step check and says where to report it.

## "You're requesting generations too quickly"

This is a rate limit. Google says it applies especially to **zero-credit models** (such as the image models), and that after a large number of generations in a day you can make fewer of them per minute.

- Wait a few minutes, then send one prompt.
- When sending a long list of prompts, leave a pause between each one instead of sending as fast as you can click. Our [batch guide](/guides/run-many-prompts-in-google-flow.html) explains how to pace a batch.
- If it lasts for hours, see [what to do about "requesting generations too quickly"](/guides/google-flow-requesting-generations-too-quickly.html).

## A card stays on "Pending" or shows an error

Google's advice: if a Pending or error card stays, **check the system notifications at the top right** of Flow. A generation that failed because of a policy or credit limit may need a **manual retry or deletion**.

- To retry, open the card's **⋮** menu and choose **Reuse prompt**, check the prompt, and send it again.
- To clear it, open the **⋮** menu and choose **Move to trash**.

## "Audio Generation Failed"

Veo sometimes produces audio that does not pass its quality checks. In that case Google says the video is not generated and the **credits are refunded**. Your options:

- Try again, or try a slightly different prompt.
- Turn on **Return silent videos** in the project's **Settings** (the gear at the top right). Videos then come back without sound and are charged as usual.

![Google Flow project settings: Grid or Batch view, grid size, Sound on hover, Return silent videos, Show tile details, Clear prompt on submit and Detect objects](/assets/img/guides/flow-project-settings.webp "Project settings. Return silent videos is the switch for audio failures.")

## The prompt is blocked by a policy

Messages that mention policies mean a safety filter stopped the request, not a technical fault. According to Google, these are not supported in any region:

- **Generating videos of prominent people** (celebrities, politicians and so on).
- **Editing uploaded videos of identifiable minors.**
- **Changing what people say in uploaded videos.**

Rewrite the prompt without the real person, or describe an invented character instead. A safety block returns the credits within an hour, Google says.

## Credits went down but nothing was generated

Credits are taken when a generation starts. If it fails or hits a safety filter, Google says they are **returned within one hour**. Check your balance again after an hour. If they are still missing, report it (see the last section).

## Video is not available right now (free users)

Google says users without a subscription can be blocked from making videos at peak times, roughly **2 PM to 5 PM UTC**. Images and the Flow Agent still work. Try again later, or plan your video work outside those hours.

## A feature is missing for you

Some features depend on your country or your plan:

- **Avatars** and **editing uploaded videos** are not available in the EEA, the UK and Switzerland.
- **Longer Omni videos (up to 15 seconds), extending clips and buying extra credits** need a Google AI Plus, Pro or Ultra plan.
- **4K upscaling** is an Ultra feature. **Nano Banana Pro**, also Ultra only, was due to be retired on December 22, 2026.
- **AI credits** are not available in Japan.

If a menu looks different from a guide, Flow may simply have changed. Flow's **⋮** menu (top right of a project) has **View all changelogs**, a list of recent updates with dates.

## The character changes between shots

Not an error, but the most common frustration. Save the person as a **Character** and add them with **@** in every prompt. Step-by-step: [keep the same character in every scene](/guides/keep-the-same-character-in-google-flow.html).

## How to report a problem to Google

- **General problems:** in a project, open the **⋮** menu at the top right and choose **Send app feedback**. You can attach a screenshot.
- **A bad result:** hover over the card, open its **⋮** menu and choose **Flag output**, pick the problem, and submit.
- **Legal issues:** **⋮** menu, **Report legal issue**.
- **Billing and subscription:** Google points you to Google One support.

## Common questions

### Does clearing my cache fix Flow?

It can fix display problems and stuck pages, so it's worth a try. It will not fix account-level issues such as rate limits or region restrictions.

### Is Flow down for everyone?

Flow's changelog has listed service disruptions in the past. If many generations fail at once and nothing on this page helps, wait and try again later.

### Can a browser extension break Flow?

Any extension that changes web pages can, in theory, interfere. If something breaks, test once with extensions switched off. If the problem goes away, turn them back on one at a time to find the cause.
