---
title: Google Flow API, MCP or Extension: Which One Do You Need?
description: Is there a Google Flow API? What MCP and a Chrome extension do instead, what 100 images cost each way, and a simple test to pick the right one in a minute.
published: 2026-12-29
updated: 2026-12-31
checked: 2026-12-29
tag: Compared
image: /assets/img/news/google-flow-api-mcp-or-extension-cover.webp
image_alt: News cover with the words API, MCP or extension, a person standing in front of three glowing doors
time: 13:20
related: connect-google-flow-to-ai-with-mcp, automate-google-flow-without-coding, google-flow-credits-explained
---
You want Google Flow to work through a list without you. Search for it and you meet three words: API, MCP and extension. They sound like the same thing in three sizes. They are not.

> **Quick answer:** we found no official API for Google Flow in Google's help pages. If you write software, use the **Gemini API**, which has similar models but is a different product with its own bill. If you want your **Flow account** to work faster, use an **extension**. If you want to **tell an AI** what to make in Flow, use **MCP**.

:::cta
**Two of the three in one.** Our free Chrome extension sends your list, and it has the MCP connection for Claude, Codex and Antigravity built in.
:::

## The three in one table

| | Gemini API | Chrome extension | MCP |
|---|---|---|---|
| In one sentence | Your program orders pictures from Google | A helper clicks in your open Flow page | Your AI app gives the order, a helper carries it out |
| Do you write code? | Yes | No | No |
| Works in your Flow project? | No | Yes | Yes, with a tool that connects to Flow |
| Who sends the bill? | Google, per picture or second | Flow credits, plus the extension's price if it has one | Flow credits, plus the tool and your AI app if they cost something |
| Your computer must be on? | No, it can run on a server | Yes, with Flow open | Yes for ours, because it works in your Chrome |

## 1. The API: for people who build something

Google's help pages for Flow do not mention an API for Flow itself. What Google does offer is the **Gemini API**. There you can order from the Nano Banana image models and from Omni Flash 1.2 for video.

It is a good choice if pictures should appear **inside your own app or shop**, with nobody clicking. But know this first:

- **It does not touch Flow.** No projects, no Characters, no Scenebuilder. You get files.
- **Your Flow credits do not count there.** It has its own bill.
- **These models have no free tier in the API** at the moment.

Google's price list today, for the normal speed:

| | Price in the API | 100 of them |
|---|---|---|
| Nano Banana 3, image in 1K | $0.0336 | $3.36 |
| Nano Banana 3, image in 4K | $0.113 | $11.30 |
| Omni Flash 1.2, one second in 720p | about $0.07 | about $28 for 100 clips of 4 seconds |

In Flow the same 100 images cost **0 credits**, as long as you stay inside the daily limit: 20 a day with Nano Banana 3 without a plan, 150 with Plus or Pro.

### Careful with "unofficial Flow APIs"

Some websites sell a "Flow API". As Google does not offer one, such a service has to act as **you**. Many ask for cookies or a token from your browser. **That is like handing over the key to your Google account.** Don't do it, however good the price is.

## 2. The extension: for people with a list

An extension sits next to Flow in your own browser. You paste fifty prompts, it types them in one by one, and saves the results with numbers.

**Good for:** storyboards, product pictures, scenes for videos, everything where you already know **what** you want and only the clicking is too much.

**Not good for:** work that must run at night on a server. When Chrome is closed, nothing happens.

**Check first:** which websites it asks for. A Flow tool needs Flow and perhaps its own server, not all websites. [Here is how to read that list](/news/is-a-google-flow-extension-safe-permissions.html).

## 3. MCP: for people who prefer to talk

MCP is a standard plug between AI apps and other programs. With it, Claude, ChatGPT or Gemini can not only write your prompts but also send them.

```prompt
Write 12 scenes about a baker who opens his shop at 4 in the morning. Make them in Google Flow, 16:9, same baker in every scene. Then tell me which ones failed.
```

**Good for:** ideas that do not have a list yet. The AI writes, sends, checks and repeats.

**Not good for:** exact work with a finished list. There a panel is quicker than a conversation.

**Check first:** your AI app must allow such connections. Claude does so even in the free plan, and so does Codex, which is inside the ChatGPT app on your computer. In the browser, ChatGPT needs a Business, Enterprise or Edu workspace, and Gemini is limited to personal accounts in the US, in English, from 18. The [setup page](/ai-connection.html) shows each one.

We did not find an official MCP server for Flow from Google either. The ones that exist come from other makers, ours included.

## Pick in one minute

Answer the first question where you say yes:

1. **Should pictures appear in my own app, without a person?** Take the Gemini API.
2. **Do I have a finished list and a Flow account?** Take an extension.
3. **Do I only have an idea and want an AI to do the rest?** Take MCP.
4. **Do I need five pictures?** Take none of them. Click in Flow, you will be done in three minutes.

## Can I use two together?

Yes, and that is the usual way. With ours, the AI connection and the side panel are the same extension: the AI sends the order, the extension does it in your Chrome, and you can watch and stop it. You can use the panel alone and never connect an AI.

*Full disclosure: we make Auto Everything Flow. It is not a Google product.* You can try both without a card: the free plan sends 10 prompts every 24 hours and includes 3 AI jobs. [Auto Everything Flow in the Chrome Web Store](https://chromewebstore.google.com/detail/pklocmmjbncflpkopogbfoimombnkbae?utm_source=autoeverythingflow.com&utm_medium=site&utm_campaign=news-api-mcp).
