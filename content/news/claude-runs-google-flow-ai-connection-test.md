---
title: We Let Claude Run Google Flow for Us. We Didn't Touch the Page Once
description: One request to Claude, four finished Google Flow images in about four minutes, 0 credits. How the AI connection works, what your AI can do in Flow, and who can use it.
published: 2026-12-21
updated: 2026-12-21
tested: 2026-12-21
tag: Hands-on
image: /assets/img/news/ai-runs-google-flow-cover.webp
image_alt: Cover with the words Your AI runs Google Flow, and a laptop chat linked to four photo tiles
cover_note: Cover illustration made with Gemini. The real results of our test are further down.
time: 11:30
related: google-flow-agent-turn-off-60-second-videos, connect-chatgpt-claude-gemini-to-google-flow, run-many-prompts-in-google-flow
---
Making a set of images in Google Flow usually means a lot of small clicks: pick the model, set the aspect ratio, paste a prompt, wait, paste the next one. This morning we tried something else. We asked **Claude** for a short four-picture story about a corner bakery and let it do all the clicking in Flow. Nobody touched the Flow page. About four minutes later, the four images were in the project.

*Full disclosure: the AI connection is part of Auto Everything Flow, the Chrome extension we make. This is a real test of our own product, with the numbers as they came out.*

> **In short:** the AI connection links your AI app (Claude, ChatGPT or Gemini) to Google Flow in your own Chrome. You ask in plain words; the AI writes the prompts, picks Flow's settings and sends the job; the extension does the clicking. It uses your own Flow account and credits. Setup is one link, no code. Free accounts get **3 AI jobs** to try it.

## What happened, step by step

We asked Claude for four 16:9 images that tell the story of a small corner bakery, from the first croissants in the morning to the shop glowing on a rainy evening. Here is what Claude did through the connection:

1. **Checked that everything was ready:** the extension online, a Flow project open, the plan.
2. **Read Flow's live settings:** the image models on offer (Nano Banana 2 Lite, 2.1 and 3), 14 aspect ratios, and the cost of one generation. Flow showed **0 credits** for an image on our plan.
3. **Wrote four prompts** and sent them as one job, with Nano Banana 3, 16:9 and one image per prompt.
4. **Waited and checked:** three images were done after about three minutes, the fourth a little later. Claude confirmed all four in Flow's own list of results.

The job started at 10:44 and the last image was finished before 10:49. Most of that time was a pause between prompts that we set in the extension, to go easy on Flow.

![A Google Flow project with four new 16:9 images: a Paris-style bakery on a rainy evening, a woman in a red coat taking a bag of pastries, a wooden sign reading FRESH AT 7 with croissants, and a baker taking croissants out of a brick oven](/assets/img/news/claude-flow-bakery-grid.webp "The four images in our Flow project, exactly as they came out. Nobody clicked anything in Flow.")

These are the prompts Claude wrote and sent:

```prompt
Early morning in a small corner bakery, a baker in a flour-dusted apron pulls a tray of golden croissants from a brick oven, warm window light, steam rising, cinematic 35mm photo

Close-up of a hand-painted wooden sign in a bakery window that reads FRESH AT 7, croissants stacked behind the glass, soft morning sun, shallow depth of field

A young woman in a red coat smiles as she receives a paper bag of pastries over a bakery counter, cozy interior with chalkboard menu, natural light, candid photo

Wide shot of the same corner bakery from across a rainy street at dusk, glowing windows, people with umbrellas walking past, reflections on wet cobblestones, cinematic
```

Two details we liked: the sign really says **FRESH AT 7**, spelled right, and the evening shot even put a "Boulangerie Pâtisserie" sign over the door on its own.

## How it works

There are three pieces, and you already have two of them:

- **Your AI app.** Claude, ChatGPT or Gemini, where you type what you want.
- **Google Flow** in your own Chrome, signed in to your own Google account.
- **The Auto Everything Flow extension** in that Chrome, with the AI connection switched on.

You add the connection to your AI app once, with one link, and approve it. After that, when you ask for something, the AI sends a job to the extension, and the extension does the clicks in your Flow tab: it switches between Image and Video mode, sets the model and aspect ratio, sends the prompts one by one and reports back. The side panel can stay closed while it works.

## What your AI can do in Flow

- **Make images and videos** from a list of prompts, up to 100 per job, with the model, aspect ratio, number of outputs, resolution and length you ask for.
- **Read Flow's settings live,** including the credit cost Flow shows, so it knows what is on offer today.
- **Check results** and retry the prompts that failed, with a changed prompt.
- **Turn images into videos:** scan the project's gallery, then animate one image, combine several, or use a start and an end frame.
- **Download everything** from a project at once.
- **Open a project by name** or create a new one, and refresh Flow when it needs it.

What it can't do: it can't see your images and videos, your password or payment details, or any page outside Flow. It gets back counts, prompts and status, not the pictures. So if you want an opinion on a result, look at it yourself.

## Which AI apps can connect

Each AI company decides which of its plans may add a custom connection like this one. As of December 2026:

| AI app | Who can connect |
|---|---|
| Claude (recommended) | Every plan, including free (one custom connector on free) |
| ChatGPT | Business, Enterprise and Edu workspaces; an admin or owner adds it |
| Gemini | Personal Google accounts in the US, in English, 18+; Gemini asks you to confirm each action |

## What it costs

- **The connection:** free accounts get **3 AI jobs** to try it. If a free job ends without sending or downloading anything, you get it back. **Pro is $5.99 a month** and has no extension limits on AI jobs.
- **Flow:** everything runs in your own Flow account, so Flow's own credits and limits apply. On our plan an image cost 0 credits; a video showed 12 credits with our settings. Our [credits guide](/guides/google-flow-credits-explained.html) has the details.

## Good to know

- One job runs at a time, and Chrome has to stay open with the computer awake.
- If Flow updates and the page needs a reload, your AI can ask for a refresh.
- Google changes Flow often. When it does, we update the extension; that is what [version 9.4](/whats-new.html) was about.
- We are not the only way to connect an AI to Flow; there are open-source servers and other extensions too. Ours is made for people who want no install beyond the extension and no code: one link, approve, done.

## Try it

Setting it up takes a few minutes. The [AI connection page](/ai-connection.html) walks you through the four steps, and [this guide](/guides/connect-chatgpt-claude-gemini-to-google-flow.html) covers each AI app in detail. Then ask for something small first, like four images, and watch Flow fill up on its own.

## Sources

- Our own test in a Google Flow account (Pro plan), with Claude and Auto Everything Flow 9.4, December 21, 2026
- Auto Everything Flow: [AI connection setup and limits](/ai-connection.html)
- Google Flow Help: [Google Flow models and supported features](https://support.google.com/flow/answer/16352836)
