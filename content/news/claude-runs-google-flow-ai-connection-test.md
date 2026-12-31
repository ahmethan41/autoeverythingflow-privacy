---
title: We Let Claude Run Google Flow for Us. We Didn't Touch the Page Once
description: One request to Claude, four finished Google Flow images in about four minutes, 0 credits. How the AI connection works, what your AI can do in Flow, and who can use it.
published: 2026-12-21
updated: 2026-12-31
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

:::cta
**Try it with your own project.** Our free Chrome extension connects Claude to Google Flow with one button. The first 3 AI jobs are free.
:::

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

## Almost everything you click in Flow, from one chat

Think of the work you do in Flow by hand. Nearly all of it can now be one sentence to your AI:

| What you want | By hand in Flow | With your AI and the extension |
|---|---|---|
| A set of images | Paste each prompt, set the model and ratio, wait, repeat | "Make 20 product shots of this mug, 1:1" |
| Videos | The same, in Video mode, with length and resolution | "Turn these 10 scenes into 8-second videos, 720p" |
| The same character in every scene | Add the character before every single prompt | "Use my character Mia in all 15 scenes" |
| Images into videos | Find each image, attach it, write the motion | "Animate images 3, 5 and 8 with a slow camera push" |
| A video from a start and an end frame | Pick both frames by hand | "Make a video from image 2 to image 6" |
| Retry what failed | Find the failed tiles, edit, resend | "Retry the ones that failed with simpler prompts" |
| Get everything on your computer | Download each result one by one | "Download the whole project into a folder called Bakery" |
| Find or start a project | Search the home page | "Open my project Bakery ad" or "Create a project called Spring sale" |

Your AI also reads Flow's settings live, including the models on offer and the credit cost Flow shows, so it doesn't ask for a model that no longer exists.

## Your character, in every image

This is the part people ask us about most. Make your character **once in Flow**: open **Characters**, upload a photo or describe the person, and give it a name, say **Mia**. From then on you can tell your AI:

```prompt
Use my character Mia in 12 scenes of her first day in Paris: the airport, a café, the Eiffel Tower at night, and so on. 16:9, Nano Banana 3.
```

The AI writes the 12 prompts, and before each one the extension attaches Mia, just as you would with **@** in Flow. The same face and outfit carry into every image, and into the videos you make from them. Your AI can also list the characters saved in the extension, so you don't have to remember the exact name.

Two honest limits: the AI **can't upload a new photo into Flow for you**, so the first step, making the character, is yours. And automatic character selection is part of **Pro**. Our [character guide](/guides/keep-the-same-character-in-google-flow.html) shows how to make a good one in Flow.

## Why 100 prompts per job?

One job can hold **up to 100 prompts**. That number is **our limit, not Google's**, and it is there on purpose:

- **It protects your credits.** AI apps sometimes misunderstand. If "make 100 images" turned into 1,000, a video job could burn through your Flow credits before you noticed. Capping each job keeps a mistake small.
- **It protects your account.** Flow is built for people, not for thousands of requests in a row. Jobs go out one at a time, with a few requests per minute, so your account behaves like a busy person, not like a bot.
- **Big jobs ask first.** A job with more than 50 prompts asks you once in the extension's panel before it starts.
- **It is easy to stop.** You can watch every job in the panel and stop it at any time. Smaller jobs mean less to undo.

Need more than 100? Just ask. For 300 images, your AI splits the list into three jobs and sends them one after another. On Pro there is no limit on how many jobs you run; only Flow's own credits and daily limits apply.

## What it can't do

- It **can't see** your images and videos, your password, your payment details or any page outside Flow. It gets back counts, prompts and status, not the pictures, so judge the results with your own eyes.
- It **can't upload** new pictures or use Flow's image editor for you.
- It runs **one job at a time**, and Chrome has to stay open.

## Why not just use Flow's own agent?

Flow has its own agent now, and its new 60-second version is great at planning one story ([here is how it works](/news/google-flow-agent-turn-off-60-second-videos.html)). The AI connection is for a different kind of work:

- **You keep control.** You choose the exact model, aspect ratio and number of results, and the AI follows them for every prompt.
- **Volume.** Up to 100 prompts per job, with your character in every one.
- **Downloads.** The whole project lands in a folder on your computer.
- **Your own AI.** Use Claude, ChatGPT or Gemini, the app where your notes, scripts and ideas already are.
- **Any Flow plan.** Flow's new 60-second agent is in early access for Google AI Ultra only. The AI connection works with whatever Flow plan you have.

## Which AI apps can connect

Each AI company decides which of its plans may add a custom connection like this one. As of December 2026:

| AI app | Who can connect |
|---|---|
| Claude (recommended) | Every plan, including free (one custom connector on free) |
| Codex, inside the ChatGPT app on your computer | Every ChatGPT plan |
| Antigravity, Google's app with Gemini in it | Anyone with the app |
| ChatGPT in the browser | Business, Enterprise and Edu workspaces; an admin or owner adds it |
| Gemini in the browser | Personal Google accounts in the US, in English, 18+; Gemini asks you to confirm each action |

## What it costs

- **The connection:** free accounts get **3 AI jobs** to try it. If a free job ends without sending or downloading anything, you get it back. **Pro is $5.99 a month** and has no extension limits on AI jobs.
- **Flow:** everything runs in your own Flow account, so Flow's own credits and limits apply. On our plan an image cost 0 credits; a video showed 12 credits with our settings. Our [credits guide](/guides/google-flow-credits-explained.html) has the details.

## Good to know

- Keep the computer awake while a job runs; the side panel can stay closed.
- If Flow updates and the page needs a reload, your AI can ask for a refresh.
- Google changes Flow often. When it does, we update the extension; that is what [version 9.4](/whats-new.html) was about.
- We are not the only way to connect an AI to Flow; there are open-source servers and other extensions too. Ours is made for people who want no install beyond the extension and no code: one link, approve, done.

## Try it

Setting it up takes a few minutes. The [AI connection page](/ai-connection.html) walks you through the four steps, and [this guide](/guides/connect-chatgpt-claude-gemini-to-google-flow.html) covers each AI app in detail. Then ask for something small first, like four images, and watch Flow fill up on its own.
