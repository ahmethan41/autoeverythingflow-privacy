---
title: Google Flow "We Noticed Some Unusual Activity": What to Try
description: Google Flow fails with "We noticed some unusual activity"? The two fixes Google names, a 5-minute check for VPNs and extensions, and where to report it.
category: Fix a problem
published: 2026-12-25
updated: 2026-12-25
verified: 2026-12-25
verified_in: against Google's help pages
related: google-flow-requesting-generations-too-quickly, google-flow-not-working-fixes, google-flow-credits-explained
image: /assets/img/guides/covers/google-flow-unusual-activity-error.webp
---
A card in Flow turns red: **"Failed. We noticed some unusual activity. Please visit the Help Centre for more information."** It sounds like an accusation, and it doesn't say what you did. Here is what Google says, what else is worth checking, and what to do when nothing helps.

> **Quick answer:** Google names two fixes: **try again after a couple of minutes** and **turn off your VPN or proxy**. If that doesn't help, check your browser extensions, send one prompt at a time, and then report it from inside Flow.

:::cta
**Do you send many prompts in a row?** Our free Chrome extension waits between them for as long as you set. No extension, ours included, can switch this message off.
:::

## What the message means

Google's [help page](https://support.google.com/flow/answer/16353333) does not explain what counts as "unusual". It only gives the two fixes above. On its page about images, Google adds that it may set extra limits on [suspicious activity or very rapid generations](https://support.google.com/flow/answer/16729550).

So nobody outside Google can tell you the exact reason. What you can do is remove the likely ones, one at a time.

It is usually not about your prompt. When a prompt breaks a rule, Flow talks about its policies instead.

## The 5-minute check

Try **one** simple prompt after each step. That way you know which step helped.

1. **Wait two or three minutes.** Don't press send again and again.
2. **Turn off your VPN or proxy,** then reload Flow. Remember the ones that hide: a VPN built into your browser or antivirus, a company network, or a "privacy relay" setting.
3. **Turn off browser extensions,** including ours. Open `chrome://extensions`, switch them off, reload Flow and send one prompt. If it works, turn them back on one by one.
4. **Close other Flow tabs and devices,** and pause anything that sends prompts for you.
5. **Update Chrome and restart it.** Google recommends a Chromium browser such as Chrome or Edge on a computer.
6. **Try another network,** for example your phone's hotspot. If it works there, your normal network is the cause.

## If you send many prompts

Fast sending is the part you control. After this message:

- stop the list and send nothing for a while
- continue with a longer pause, one prompt at a time, at x1
- don't run a batch in one tab while you work in another

A separate message, ["You're requesting generations too quickly"](/guides/google-flow-requesting-generations-too-quickly.html), is about speed only and has its own guide.

## When it keeps coming back

You are not alone: users write about it in Google's developer forum, [including people who pay for a plan](https://discuss.ai.google.dev/t/google-flow-account-flagged-for-unusual-activity-pro-subscriber-lockout/198249). The answer there is that the forum is for the Gemini API and AI Studio and can't help with Flow accounts. These are the places that can:

- **Flow itself:** open the **⋮** menu and choose **Send app feedback**. Write when it started, whether a VPN was on, which model you used, and add a screenshot.
- **Google One support,** if you have a Google AI plan and credits are missing.

Don't buy a "fix", and don't give your Google login to anyone who promises to unlock Flow.

## Common questions

### Did I lose my credits?

Google says credits are returned within an hour when a generation fails. Look at your balance under your profile picture after that hour.

### Is my account banned?

The message doesn't say so. Google's advice is to try again after a couple of minutes, which points to a temporary block. If nothing works for days, report it as described above.

### Does clearing cookies help?

Google doesn't list it. It signs you out and can fix a page that is stuck, but people in the forum report that it did not remove this kind of block.
