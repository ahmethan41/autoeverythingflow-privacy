---
title: How to Connect Google Flow to Antigravity and Gemini
accent: Antigravity
description: Antigravity is Google's desktop app with Gemini in it. Five steps, one restart, and it makes pictures and videos in Google Flow for you. Tried on Windows.
lead: Antigravity is Google's desktop app with Gemini in it, and it has a free plan. Five short steps, and it makes pictures and clips in your own Flow project. Our free extension joins the two.
published: 2027-01-01
updated: 2027-01-01
tested: 2026-12-30
tag: Antigravity
time: 21:10
image: /assets/img/news/connect-google-flow-to-antigravity-cover.webp
image_alt: News cover with the words Antigravity runs Flow, and film pictures floating around a hovering laptop
layout: feature
tone: sky
hero: hero-antigravity
more: See the 5 steps#the-5-steps
ticks: 3 AI jobs to try | No card | No code
jump: Gemini or Antigravity?#gemini-in-the-browser-or-antigravity | The 5 steps#the-5-steps | First order#your-first-order | Where we got stuck#where-we-got-stuck | Cost#what-it-costs | Questions#questions-people-ask
related: connect-google-flow-to-claude, can-claude-make-images-and-videos, google-flow-mcp-server-link-setup-first-command
---
> **In short:** add our free Chrome extension, copy the setup text it writes for you and send it to Antigravity. Then quit the app, open it again, press **Authenticate** and approve. From then on, Gemini runs Google Flow when you ask for a picture or a clip.

*Full disclosure: the extension, Auto Everything Flow, is ours. It is not a Google product. We did this setup ourselves on December 30, 2026, on a Windows computer with Antigravity 2.43.1.*

## Gemini in the browser or Antigravity?

Many people search for a way to connect Flow to **Gemini**. There are two, and for most people only the second one is open:

| | Gemini in the browser | Antigravity |
|---|---|---|
| Who can connect | Personal accounts in the US, in English, 18 and over | Personal Google accounts, free plan too |
| Work accounts | Not with this kind of connection | Normal Workspace plans don't include it |
| Runs on | Any browser | Windows, Mac and Linux |
| While it works | Asks you to confirm each action | May ask for permission; you can allow it |

Flow's own **Agent** is a third thing. It lives inside Flow, plans one video with you and needs no extension. [This comparison](/news/claude-instead-of-google-flow-agent-7-reasons.html) shows when it is the better choice.

## The 5 steps

:::include steps-antigravity

The setup text is written by the extension, with your email already in it. This is the part that matters:

```copy
Please connect Auto Everything Flow to Antigravity for me. In the file ~/.gemini/config/mcp_config.json add this inside "mcpServers":
"auto-everything-flow": { "serverUrl": "https://kjgskmhpqqrsejxhbofn.supabase.co/functions/v1/mcp" }
If the file is missing or empty, create it as valid JSON. Keep all other servers as they are. Do not change any other setting.
```

:::cta
**Step 1 takes a minute.** Add the free extension to Chrome. It writes the setup text for you, and the first 3 AI jobs are free.
:::

## Your first order

Open a Flow project in Chrome, start a **new conversation** in Antigravity and send this:

```prompt
Check that Google Flow is ready. Then make one image in my open project: a small blue bird learning to fly over a quiet meadow, watercolor, 16:9. Tell me when it is finished.
```

This is what we got. Half a minute after Antigravity had sent the order, the picture was there. It cost 0 credits.

![A watercolor of a small blue bird taking off from a tree stump over a meadow full of flowers, a second bird sits on a post](/assets/img/news/connect/antigravity-first-picture.webp "The first picture Antigravity made in our Flow project, exactly as it came out.")

Next, try something with more than one step:

```prompt
Write 8 scenes about a small blue bird who is afraid of heights. Make one 16:9 watercolor for each scene in Google Flow, with the same bird in every picture. Then download them into a folder called Blue Bird, numbered in the order of the story.
```

```prompt
Turn images 1 to 3 into 5-second videos with slow camera moves. Tell me the credits first and wait for my OK.
```

## Where we got stuck

Four things cost us time, so that they don't have to cost you any:

1. **Nothing appeared after the setup text.** Antigravity reads its settings only at the start. Quit it completely, then open it again.
2. **A red "Unauthorized".** It looks like an error. It only means that you have not signed in yet.
3. **Two codes.** The short one from your email goes into our page. The long one from the browser goes into Antigravity.
4. **The button from Google's help page was missing.** Google describes a **+ Custom** button for adding a server by hand. In our version it wasn't there. The setup text works without it.

## What it costs

- **Antigravity:** on the free plan and on Google AI Plus, your limit is renewed every week. With Google AI Pro and Ultra it is renewed every five hours.
- **Google Flow:** your own account and credits. Images cost 0 credits; a clip with Omni 1.2 Flash costs 1 credit a second in 360p and 3 in 720p, up to 10 seconds.
- **The extension:** free, with 3 AI jobs to try and 10 generations and 10 downloads every 24 hours. Pro is $5.99 a month and has no extension limits.

## Questions people ask

### Do I have to write code?

No. Antigravity is made for programmers, but here you only write normal sentences.

### Does it work on a Mac?

It should. Google offers the app for Windows, Mac and Linux, but we have tried these steps on Windows only.

### Can it see my pictures?

It gets small previews while **Let my AI see the results** is on in the extension. You can turn that off at any time. It can't see your password or any page outside Flow.

### Is another app easier?

Claude needs fewer steps: one button and one email code. [Here is how](/news/connect-google-flow-to-claude.html). For ChatGPT, take [Codex](/guides/connect-google-flow-to-chatgpt.html).
