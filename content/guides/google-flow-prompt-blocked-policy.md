---
title: Google Flow Says Your Prompt "Might Violate Our Policies"? What to Change
description: Why Google Flow blocks a prompt, what it never allows, how to rewrite a blocked prompt in a minute, what happens to your credits, and what to do if the block looks wrong.
category: Fix a problem
published: 2026-12-28
updated: 2026-12-28
verified: 2026-12-28
verified_in: against Google's help pages
related: google-flow-not-working-fixes, google-flow-unusual-activity-error, keep-the-same-character-in-google-flow
image: /assets/img/guides/covers/google-flow-prompt-blocked-policy.webp
---
You send a prompt and the card comes back red with a line like **"This prompt might violate our policies about generating prominent people. Please try a different prompt or send feedback."** Nothing is broken. A safety filter read your prompt (or your reference image) and decided not to make it. The good news: most blocked prompts go through after a small rewrite, and the credits come back.

> **Quick answer:** remove any real person's name, a "looks like" comparison and any uploaded photo of a real person. Describe an invented character in your own words instead, then press **Reuse prompt** and send it again. Google says credits for a blocked generation come back **within an hour**.

## Is it a policy block or something else?

Flow shows several kinds of red cards, and they need different fixes. Read the words on the card first:

| The card says | What it is | Where to go |
|---|---|---|
| "might violate our policies", "policy", "prominent people" | A safety filter. This guide. | Keep reading |
| "We noticed some unusual activity" | Flow is unsure about your browser or network | [Unusual activity guide](/guides/google-flow-unusual-activity-error.html) |
| "You're requesting generations too quickly" | You sent too fast | [Too quickly guide](/guides/google-flow-requesting-generations-too-quickly.html) |
| "Audio Generation Failed" | The sound didn't pass a quality check | [Not working guide](/guides/google-flow-not-working-fixes.html) |
| Just "Failed" or "Something went wrong" | Often a temporary fault | Wait a minute and resend once |

If you can't see a message on the card, check the **notifications** at the top right of Flow. Google says that's where a failed or pending generation explains itself.

## What Google Flow never makes

According to Google, these are not supported in any region, whatever the wording:

- **Videos of prominent people**, such as celebrities and politicians.
- **Edits of uploaded videos that show identifiable minors.**
- **Changes to what people say in uploaded videos.**

No rewrite will get these through, and you shouldn't try. If your idea needs a real famous person, change the idea: a fictional actor, a lookalike-free character, or a scene without the person.

## Why ordinary prompts get blocked too

The filter doesn't only read names. These are the usual suspects when an ordinary prompt is refused:

- **A real person's name**, even in passing: "in the style of a photo of [famous name]".
- **"Looks like" comparisons**: "a singer who looks like…", "a young version of…".
- **Uploaded photos of real people** used as a start frame or a reference.
- **Famous characters** from films, games or cartoons.
- **Words that read worse out of context** than you meant, such as violence or weapons in a harmless scene.

Since the summer of 2026, people on Google's own developer forum have also reported the "prominent people" message on **invented** characters, on their own avatar, and on historical figures. Some said the same prompt worked on another day. So a block is not always your fault. It is still the filter's decision, and the fix is the same: change the prompt, not the filter.

## Rewrite a blocked prompt in five steps

1. **Open the card's ⋮ menu and choose Reuse prompt.** Your prompt goes back into the box, so you don't retype it.
2. **Take out names.** Replace every real or famous name with a plain description: age range, hair, clothes, setting.
3. **Describe, don't compare.** "A woman in her thirties with short silver hair and a green raincoat" works better than "someone like…".
4. **Remove the reference image** if it shows a real person, and try with text only. If the text version works, the picture was the problem.
5. **Send once.** If it passes, keep that wording for the rest of the series.

Here's a rewrite that went from a typical block to a safe version:

```prompt
Before: A red-carpet photo of [famous actor] waving to fans in Cannes.
After: A red-carpet photo of an invented actor in his forties, dark curly hair, navy tuxedo, waving to fans at a seaside film festival at night, flash photography, 16:9.
```

## Keep a character without getting blocked

If you need the same person across many scenes, build them as a **Character** in Flow instead of describing a real face each time. Create them once, then call them into a prompt with **@**. Our [character guide](/guides/keep-the-same-character-in-google-flow.html) shows every step. A character you invented and named yourself is also easier to keep consistent than a long description.

If a character you made yourself starts getting the "prominent people" message, users on Google's forum report that sending the same scene again later, or with a different video model, sometimes works. That's their experience, not something Google promises.

## What happens to your credits

Credits are taken when a generation starts. Google says that if a generation **fails or hits a safety filter, the credits are returned within one hour**. Failed image generations don't count toward your daily image limit either. If the credits haven't come back after an hour, use **Send app feedback** in Flow and say which card it was. Our [credits guide](/guides/google-flow-credits-explained.html) explains the rest.

## When the block looks wrong

If you're sure the prompt is harmless, tell Google from inside Flow: open the **⋮** menu at the top right of the project and choose **Send app feedback**. Paste the prompt and the exact message, and attach a screenshot. Leave out anyone's private information.

Then carry on with a rewritten version, so your project doesn't wait for an answer.

## Many prompts, a few blocked: retry only those

In a batch of 30 scenes, it's normal for two or three to be blocked. Finding them by hand means scrolling through the whole project.

If you use Claude or another AI app with our [AI connection](/ai-connection.html), you can ask for exactly this:

```prompt
Which prompts failed in my open Flow project? Show me the reason for each, rewrite only those without real names or lookalike comparisons, and send them again.
```

The extension reads Flow's own list of finished and failed items and tells your AI which ones failed. Your AI rewrites them and resends only those. It does not get around Flow's filters: a prompt that breaks Google's rules stays blocked, whoever sends it.

:::cta
**Fix the few, keep the rest.** With Auto Everything Flow, your AI finds the failed prompts in a big batch, rewrites them and sends them again, while the finished ones stay as they are.
:::

## Common questions

### Does a blocked prompt hurt my account?

Google doesn't say that a single blocked prompt has any effect on your account. Repeatedly sending the same blocked prompt is pointless, though: change it first.

### Why does the same prompt work one day and not the next?

Google adjusts its filters, and results vary from run to run. Users report blocks that came and went. If a prompt fails once, a small rewrite is usually faster than waiting.

### Can I upload a photo of myself?

Flow has its own **avatar** feature for your own likeness. An ordinary uploaded photo of a real person is more likely to trip the filter than an invented character.

### Will a different model avoid the block?

Sometimes users report that one video model accepts a scene that another refused. The rules Google lists above apply to every model, so don't count on it.
