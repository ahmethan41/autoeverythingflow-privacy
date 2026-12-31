---
title: Google Flow Bulk Image Generator: 100 Nano Banana Pictures From One List
description: How to send 100 image prompts to Nano Banana in Google Flow: the daily limits of each model, how to write the list, and how long it takes. We timed 45 pictures.
published: 2026-12-31
updated: 2026-12-31
checked: 2026-12-31
tag: How-to
image: /assets/img/news/google-flow-bulk-image-generator-100-nano-banana-pictures-cover.webp
image_alt: News cover with the words 1 list, 100 pictures, a sheet of glowing lines turning into a wall of photos
time: 11:20
related: how-long-do-100-images-take-google-flow, run-many-prompts-in-google-flow, nano-banana-3-prompts-tested-google-flow
---
Nano Banana in Google Flow is quick, and images cost 0 credits. Still, a hundred pictures can eat a whole afternoon, because the prompt box takes one prompt at a time. With a list, it takes about as long as a coffee break.

*Full disclosure: we make Auto Everything Flow, the Chrome extension that sends the list in this article. It is not a Google product.*

> **In short:** choose the model by its **daily limit**, write **one prompt per line**, set Flow once, and let a tool send the list. In our test 45 pictures took 9 minutes and 37 seconds. At that speed 100 need about 21 minutes.

:::cta
**Paste the list once.** Our free Chrome extension sends every line to Flow, one after another, with the pause you choose. Then it saves the pictures in one folder.
:::

## First the limit, then the list

Before you write a hundred prompts, check whether your model allows a hundred pictures. These are Google's numbers for one day, as of December 2026:

| Model in Flow | Without a plan | Plus and Pro | Ultra |
|---|---|---|---|
| Nano Banana 3 | 20 | 150 | 600 |
| Nano Banana 2.1 and 2 Lite, together | 400 | 1,000 | 1,000 |

So without a Google plan, take **Nano Banana 2.1** or **2 Lite** for a long list, and keep Nano Banana 3 for the few pictures that have to be perfect.

Two details from Google's help page that save trouble:

- The day does not start at midnight. The limit comes back **24 hours after your first picture** with that model.
- A picture that fails or is blocked **does not count**.

## Step 1: Write the list

One line is one picture. Everything Flow should know has to be in that line, because it does not remember the line before.

Your AI can write the list. This request gives you something you can paste without cleaning it up:

```prompt
Write 25 image prompts about a small island through the year.
One prompt per line, no empty lines, no headings.
Start each line with a number: 001, 002, 003.
End every line with the same words: soft morning light, wide shot, 35mm film look.
```

Start with 25, not with 100. If the style is wrong, you notice it early.

## Step 2: Set Flow once

Open the settings in the prompt box and choose **Image**, the model, the format (for example 16:9) and **x1**. With x2 or x4 every line makes two or four pictures, and your daily limit is gone twice or four times as fast.

## Step 3: Send it

- **By hand:** copy, paste, send, a hundred times. For ten pictures that is fine.
- **With our extension:** open **Generator** in the side panel, paste the list, choose the pause and press **Start Generating**.
- **With your AI:** once it is [connected](/ai-connection.html), say "Send these 100 prompts to Flow and tell me which ones failed". One job can hold up to 100.

## Step 4: Don't watch

| Your pause between prompts | 100 pictures take about |
|---|---|
| 10 seconds | 21 minutes |
| 20 seconds | 40 minutes |
| 45 seconds | 80 to 85 minutes |

We [timed this](/news/how-long-do-100-images-take-google-flow.html) with a real job. The model was not the slow part, the pause was. If Flow says you are asking too quickly, choose a longer one.

You can use other tabs in the meantime. Only Chrome and the Flow tab have to stay open.

## Step 5: Sort out the weak ones

Look at the whole grid once, not at each picture on its own. The odd ones jump out: wrong color, two moons, a different style. Write down their numbers and send only those lines again, with one thing changed.

If your AI is connected and may see the results, it can do that round for you: "Look at the pictures and redo the ones where the island looks different."

## Good uses for 100 pictures

- **Picture ideas for a video:** make many, keep twenty, animate those.
- **One product, many backgrounds:** the product photo goes along with every prompt.
- **A story:** one line per scene, with the same character in each.
- **Icons or cards in one style:** the same last words in every line hold them together.

## What it costs

The pictures cost 0 credits. Our free plan sends 10 prompts every 24 hours, enough to test your first lines. For 100 in one go you need Pro, $5.99 a month: [Auto Everything Flow in the Chrome Web Store](https://chromewebstore.google.com/detail/auto-everything-flow-auto/pklocmmjbncflpkopogbfoimombnkbae?utm_source=autoeverythingflow.com&utm_medium=site&utm_campaign=news-bulk-images).
