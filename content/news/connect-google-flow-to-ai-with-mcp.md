---
title: We Connected Google Flow to AI With MCP. Here's How You Can Do It Too
description: Tell Claude, ChatGPT or Gemini what you want, and Google Flow makes it. What MCP is in plain words, who can connect, and the setup in 4 steps without code.
published: 2026-12-25
updated: 2026-12-25
checked: 2026-12-25
tag: How-to
image: /assets/img/news/google-flow-mcp-cover.webp
image_alt: News cover with the words We connected Google Flow to AI, next to an editing monitor with three glowing cables plugged into it
cover_note: Cover illustration made with Gemini (Nano Banana 3).
time: 14:00
related: 15-things-to-tell-claude-in-google-flow, claude-makes-a-picture-book-google-flow, connect-chatgpt-claude-gemini-to-google-flow
---
Imagine typing this into the AI app you already use:

```prompt
Make 12 pictures for my story in Google Flow, 16:9, then save them in a folder in the right order.
```

And then Google Flow starts working. The model is picked, the prompts go in one by one, the files land on your computer. You didn't click anything in Flow.

That is what we built, and it runs on something called **MCP**. You can set it up yourself today. No code.

*Full disclosure: we make Auto Everything Flow, the Chrome extension that does this. It is not a Google product.*

> **In short:** MCP is a standard plug between AI apps and other programs. Our extension puts that plug on Google Flow. You paste **one link** into Claude, ChatGPT or Gemini, approve it, and tell your AI what to make. **3 AI jobs are free.**

## What is MCP, in plain words?

Think of **USB**. Before USB, every device needed its own cable. Now one plug fits almost everything.

MCP (Model Context Protocol) is that plug for AI. An AI app that speaks MCP can use any tool that speaks it too: a calendar, a design program, or in our case Google Flow.

Without it, your AI can only *write* a prompt for you. You still copy it, paste it, wait and download. With it, your AI does those steps itself.

Google doesn't offer a plug for Flow, so we made one. The extension works in **your own Chrome**, in **your own Flow account**. Your AI sends the order, the extension does the clicking.

## What it can do once it's connected

| You say | What happens in Flow |
|---|---|
| "Make 20 images from this script" | The prompts are written and sent, one after another |
| "Use my character Mia in every scene" | Your saved character is added to each prompt (Pro) |
| "Turn images 1 to 4 into videos" | Each image is picked and animated |
| "Which ones failed? Try again" | Only the failed prompts are sent again |
| "Save everything in a folder" | The finished files are downloaded, numbered for a story |

We used it this morning to make [a whole picture book](/news/claude-makes-a-picture-book-google-flow.html): eight pages with the same little owl, 0 credits.

## Can your AI app connect?

Every AI company decides for itself who may add a connection like this. We checked the rules again today:

| Your AI app | Who can connect |
|---|---|
| **Claude** | Everyone, even on the free plan (one connection) |
| **ChatGPT** | Business, Enterprise and Edu workspaces, on the web |
| **Gemini** | Personal accounts in the US, in English, 18 and over |

**How sure are we?** Claude is the one we test with every day. People also run Flow jobs from ChatGPT with it. Gemini accepts connections like ours by its own rules, but we haven't tested it ourselves yet, because it is only open in the US. If you try it, tell us how it goes.

If you have ChatGPT Free, Plus or Pro, the quickest way in is a free Claude account.

## How to set it up

You need Chrome on a computer and a Google Flow account.

**1. Install the extension.** [Add Auto Everything Flow to Chrome](https://chromewebstore.google.com/detail/auto-everything-flow-auto/pklocmmjbncflpkopogbfoimombnkbae?utm_source=autoeverythingflow.com&utm_medium=site&utm_campaign=news-mcp), open Google Flow, click the extension icon and sign in.

**2. Turn on the AI connection.** In the side panel, open **AI connection** and switch on **Allow AI to run jobs**. Copy the link you see there. It is the same for everybody:

```prompt
https://kjgskmhpqqrsejxhbofn.supabase.co/functions/v1/mcp
```

**3. Paste the link into your AI app.**

- **Claude:** Customize › Connectors › **Add** › Add custom connector. Give it a name and paste the link.
- **ChatGPT:** Plugins › **+** › Add custom MCP server. Paste the link and choose OAuth. In a workspace, an admin or owner does this.
- **Gemini:** on gemini.google.com, Settings › Connected Apps › **Add a custom app**. Paste the link. Your Gemini history has to be on.

**4. Approve it.** Our page opens. Type the email you use in the extension, enter the code we send you, and click **Approve**. Use the same account in both places, or the jobs can't find your Chrome.

Done. The [setup page](/ai-connection.html) has the same steps with buttons that open the right screens.

## Your first message

Start with something small:

```prompt
Check my Google Flow connection. If everything is ready, make 4 images of a cozy cabin in the snow, 16:9, and tell me when they are finished.
```

If that works, try our [15 ready-made requests](/news/15-things-to-tell-claude-in-google-flow.html). They are written for Claude, but they are plain sentences, so you can use them in ChatGPT and Gemini too.

## Is it safe?

- **Your AI doesn't get your password,** your payment details or any page outside Flow.
- **It doesn't see your pictures** unless you switch that on in the extension.
- **You can watch and stop** every job in the side panel, and turn the whole connection off with one switch.
- **Up to 100 prompts per job.** That is our own limit, so that a misunderstanding can't empty your credits.
- **Gemini asks you first** before each action. Claude can ask too, until you allow it.

One more thing to know: videos cost Flow credits, just as when you click yourself. Ask your AI for the price before it starts.

## What it costs

The extension is free, and free accounts get **3 AI jobs** to try the connection. Pro costs **$5.99 a month** and has no extension limit on AI jobs. Flow's own credits and limits always apply.

:::cta
**Your AI already writes the prompts. Let it press the buttons too.** Install the free extension, paste one link, and send your first request.
:::

## Sources

- Claude Help: [Get started with custom connectors using remote MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- OpenAI Help: [Connecting custom MCP servers in ChatGPT](https://help.openai.com/en/articles/12584461-developer-mode-and-full-mcp-connectors-in-chatgpt-beta)
- Google Help: [Connect and manage custom apps for Gemini Apps](https://support.google.com/gemini/answer/17209137)
- Our own tests in a Google Flow account (Pro plan) with Claude, December 21 and 25, 2026
