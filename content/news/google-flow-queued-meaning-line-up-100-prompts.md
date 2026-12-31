---
title: Google Flow Queue: What "Queued" Means and How to Line Up 100 Prompts
description: Your Google Flow video says Queued and nothing moves? What the word tells you, how long to wait, how to clear it, and how to build your own queue of 100 prompts.
published: 2026-12-29
updated: 2026-12-29
checked: 2026-12-29
tag: Fixes
image: /assets/img/news/google-flow-queued-meaning-line-up-100-prompts-cover.webp
image_alt: News cover with the words Stuck in the queue, a long line of glowing frames waiting in front of a small ticket window
time: 13:10
related: google-flow-video-stuck-at-99, run-many-prompts-in-google-flow, google-flow-requesting-generations-too-quickly
---
People search for "Google Flow queue" for two opposite reasons. Some are **stuck in one**. Others **want one**, because they have a hundred prompts and Flow takes them one at a time. Here is the answer to both.

:::cta
**Want a real queue?** Paste your list into our free Chrome extension. It sends the next prompt by itself, so you don't have to sit there.
:::

## Part 1: Your card says "Queued"

**Queued means: Google has your request, but has not started it.** It is waiting for a free place on Google's computers. Your internet, your browser and your prompt have nothing to do with it at this point.

Google's help pages do not explain the word, and they do not say how long it can take. What they do say is that a Pending or error card that stays needs your attention: look at the notifications at the top right of Flow, because it may need a manual retry or deletion.

### When it is normal

- **You sent several videos at once.** Some run, the others wait.
- **It is the busy time of day.** Google names roughly 2 PM to 5 PM UTC. That is the morning in New York, the afternoon in London and the evening in Istanbul and Delhi. In those hours you may not be able to make videos at all without a subscription.
- **You use the "Lower Priority" option of Veo 3.1 Lite.** It costs 0 credits and exists only for some Ultra plans. The name says it: others go first.

### When it is stuck

In July 2026 people in Google's forum described cards that stayed on Queued for good, even after a reload. Some had failed long before, and the page just showed the wrong word.

Do this:

1. **Wait 15 minutes** and send nothing new.
2. **Reload the page once.** The video is made at Google, so a reload does not stop it.
3. **Check your credits** under your profile picture. Google says credits of failed generations come back within an hour.
4. **Send one small image prompt.** Images use another model. If the image works, only the video side is busy.
5. **Remove the old card** with **⋮ › Move to trash** and send the prompt once more with **Reuse prompt**.
6. **Still nothing after a few hours?** Use **⋮ › Send app feedback** in the project, with a screenshot and the time.

What does not help: sending the same prompt five more times. Every new one also goes into the queue, and each has its own price.

## Part 2: You want a queue for 100 prompts

Flow has no list where you can put in a hundred prompts and walk away. The prompt box takes one, and everything in the box counts as **one** prompt, even with line breaks. So you build the queue yourself, outside Flow.

### Step 1: One prompt per line, with a number

```prompt
001 A lighthouse on a cliff at sunrise, light fog, wide shot, warm film look
002 The same lighthouse at noon, seagulls, wide shot, warm film look
003 The same lighthouse in a storm at night, waves, wide shot, warm film look
```

Use three digits. Then 100 comes after 099 and not between 10 and 11 when your computer sorts the files.

### Step 2: Cut the list into blocks

| Block | Prompts | What you do after it |
|---|---|---|
| Test | 5 | Check style, format and price |
| Block 1 | 25 | Look for mistakes that repeat |
| Block 2 | 35 | Short look |
| Block 3 | 35 | Note the missing numbers |

If your style words are wrong, you notice it after five pictures and not after a hundred.

### Step 3: Calculate before you start

- **100 images:** 0 credits, but Nano Banana 3 has a daily limit of 20 without a plan and 150 with Plus or Pro.
- **100 videos with Veo 3.1 Lite:** 1,000 credits at 10 each. That is the whole monthly amount of a Pro plan.

For most people that means: make 100 images, choose the best 20, and turn only those into videos.

### Step 4: Leave a pause

Flow also limits how fast you send. Our extension waits 45 seconds between prompts unless you change it. In a test this week, [45 image prompts with a 10-second pause](/news/how-long-do-100-images-take-google-flow.html) went through without a problem in under ten minutes. For a long list, choose more.

### Step 5: Find the gaps

After a long run, do not ask "is it finished?". Ask "which number is missing?". Send only those again.

## Doing it without sitting there

A queue is boring work, and boring work is what programs are for. There are two ways with our extension:

- **In the side panel:** paste the list into the **Generator**, set the pause, press Start. It sends the prompts one after another. You can use other tabs in the meantime.
- **With your AI app:** through the [AI connection](/ai-connection.html) you write "Send these 60 prompts and tell me which ones failed". One job can hold up to 100 prompts.

*Full disclosure: we make this extension. It is not a Google product.* It builds a queue **in front of** Flow. It cannot move you forward in **Google's** queue, and nobody else can sell you that either.

The free plan sends 10 prompts every 24 hours, so you can test it with your first block: [Auto Everything Flow in the Chrome Web Store](https://chromewebstore.google.com/detail/pklocmmjbncflpkopogbfoimombnkbae?utm_source=autoeverythingflow.com&utm_medium=site&utm_campaign=news-queue).

## Short answers

### How many videos can run at the same time?

Google does not publish a number. If you read a fixed one somewhere, it is a guess or an old observation.

### Can I close the tab while a card is queued?

The video itself is made on Google's side. But a tool that is still **sending** your list needs the Flow tab to stay open.

### Does a paid plan skip the queue?

Google does not promise that in general. It does say that people without a subscription can be blocked from video in the busy hours.
