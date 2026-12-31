---
title: How to Run Many Prompts in Google Flow (Batch Prompts)
description: Google Flow takes one prompt at a time. Learn how to plan a batch, pick the right settings and credits, and send dozens of Veo or Nano Banana prompts.
category: Downloads and workflows
published: 2026-12-14
updated: 2026-12-15
verified: 2026-12-14
related: download-all-images-and-videos-from-google-flow, connect-chatgpt-claude-gemini-to-google-flow
image: /assets/img/guides/covers/run-many-prompts-in-google-flow.webp
---
Making a whole story, a product catalog or a month of Shorts in Google Flow means many prompts. Flow's prompt box takes one prompt at a time, so a big batch quickly turns into a lot of typing and clicking. This guide shows how to plan a batch so it goes smoothly, which settings to check first, and how to send a long list of prompts automatically.

> **Quick answer:** write all your prompts in a list first, set the model, aspect ratio and number of outputs once, then send them one by one. To send a whole list without clicking, use a batch tool such as a Chrome extension.

:::cta
**Rather paste the list once?** Our free Chrome extension sends every line to Flow, one after another, with the pause you choose.
:::

## Step 1: Write the whole list first

Don't write prompts one by one inside Flow. Write the full list in a document first:

- **One prompt per line.** A line break is the easiest way to keep prompts apart.
- **Number them.** `01`, `02`, `03`… keeps your shots in order and makes downloads sort correctly later.
- **Repeat the style on every line.** Flow treats each prompt on its own. If you want a consistent look, end every line with the same style words, for example *"soft morning light, 35mm film look"*.
- **Name the subject the same way every time.** Write "the red bicycle", not "the bike" in one line and "a red cycle" in the next.

```prompt
01 - A red bicycle leaning against an old stone wall, flower basket, soft morning light, 35mm film look
02 - The red bicycle parked by a café window, steam rising from a cup, soft morning light, 35mm film look
03 - Close-up of the red bicycle's flower basket full of tulips, soft morning light, 35mm film look
```

## Step 2: Set the settings once

Click the settings chip in the prompt box (it shows something like **Video · 720p · 4s**). Flow keeps these settings for every prompt you send, so set them before you start.

![Google Flow video settings: Frames or Ingredients, 16:9 or 9:16, model, resolution, length, number of outputs and credit cost](/assets/img/guides/flow-video-settings.webp "Video settings in Google Flow. The bottom line shows how many credits one send will use.")

For **videos** you choose:

- **Frames or Ingredients:** Frames animates from start and end images; Ingredients uses reference images inside the prompt.
- **Aspect ratio:** 16:9 for YouTube, 9:16 for Shorts, Reels and TikTok.
- **Model:** in our account, Omni 1.2 Flash and Veo 3.1 Lite. Your list depends on your Google AI plan.
- **Resolution and length.**
- **Outputs per prompt:** x1 to x4.

For **images** you choose the aspect ratio, the model (Nano Banana 2 Lite, Nano Banana 2.1 or Nano Banana 3 in our account) and x1 to x4 outputs.

![Google Flow image settings: aspect ratio, Nano Banana model and number of outputs](/assets/img/guides/flow-image-settings.webp "Image settings. In our account Nano Banana 2 Lite showed 0 credits per send.")

## Step 3: Check the credit cost before a big batch

The last line of the settings panel says how many credits one send will use. Multiply it by the number of prompts **and** by the number of outputs.

| Example batch | Credits per send (from the panel) | Total |
|---|---|---|
| 20 videos, x1 | 12 | 240 |
| 20 videos, x2 | 24 | 480 |
| 20 images, x4 | 0 (on our plan) | 0 |

Credit costs differ by model, length, resolution and plan, and Google changes them from time to time. Always read the number in your own panel. Our [guide to downloading everything](/guides/download-all-images-and-videos-from-google-flow.html) covers what to do once the batch is finished.

## Step 4: Send the prompts

By hand, the routine is simple:

1. Copy the next line from your list.
2. Paste it into **What do you want to create?**
3. Press the arrow (or Enter) to send.
4. Repeat.

By default, Flow clears the prompt box after each send, so you can paste the next line straight away.

**Tips that save time:**

- **Use x2 to x4 for important shots.** Several versions of the same prompt give you choices without rewriting anything.
- **Reuse a good prompt.** The **⋮** menu on a card has **Reuse prompt**, which puts that card's prompt back in the box so you can tweak it.
- **Watch for failed cards.** If a result fails, copy that prompt again later instead of re-running the whole list.
- **Keep characters consistent.** Save your main character under **Characters** in the bar at the top of the project and add it to each prompt with **@**, so the same person appears in every scene. Step-by-step: [keep the same character in every scene](/guides/keep-the-same-character-in-google-flow.html).

## Send a whole list automatically

Pasting 50 lines by hand takes a while, and it is easy to skip or repeat one. Flow has no built-in batch queue, so creators use a browser extension for this.

Our free extension, [Auto Everything Flow](https://chromewebstore.google.com/detail/auto-everything-flow-auto/pklocmmjbncflpkopogbfoimombnkbae), adds a **Generator** to a side panel next to Flow. Paste all your prompts at once, one per line, set the wait between them and press Start. It sends them to Flow one after another and can attach a saved character to every prompt.

![The Auto Everything Flow Generator panel next to a Google Flow project, with a list of prompts and a wait setting](/assets/img/batch-prompts.webp "The Generator in the Auto Everything Flow side panel.")

The free plan sends up to 10 prompts every 24 hours; Pro has no extension limit. Prompts still use your own Flow credits, exactly as if you had sent them by hand.

## Common questions

### Can I paste several prompts into Flow's box at once?

Whatever is in the box when you press send goes to Flow as a single prompt. To get separate results for separate ideas, send each prompt on its own.

### How long should I wait between prompts?

There is no single right number, and videos take longer to render than images. Leave Flow time between sends rather than firing prompts as fast as you can click; our extension also waits between prompts for this reason, and you can adjust the wait in its panel.

### Will a batch use my credits?

Yes. Every send uses Flow credits as shown in the settings panel, whether you send it by hand or with a tool.
