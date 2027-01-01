---
title: Can ChatGPT, Claude or Gemini Control Google Flow?
description: There is no public Google Flow API, but your AI app can still run Flow jobs. Compare the three real options, which plans allow them, and how to set one up.
category: AI and automation
published: 2026-12-14
updated: 2027-01-01
verified: 2026-12-14
related: connect-google-flow-to-claude, connect-google-flow-to-chatgpt, connect-google-flow-to-antigravity, run-many-prompts-in-google-flow
image: /assets/img/guides/covers/connect-chatgpt-claude-gemini-to-google-flow.webp
---
"Make 20 images for my story, turn the best four into videos and download everything." Typing that into ChatGPT, Claude or Gemini and having it happen in your Google Flow project sounds ideal. Can you actually do it? Yes, but not in the way most people expect. This guide explains the three real options, what each one can and cannot do, and which AI plans allow them.

> **Quick answer:** Google does not offer a public Google Flow API. To have an AI app work inside your Flow project, you need a connector that runs in your own browser. The Gemini app and the Veo API can make videos too, but not inside Flow.

:::cta
**Option 3 takes a few minutes.** Add our free Chrome extension, press the button for Claude or for Codex (it is inside the ChatGPT app), and tell your AI what to make in Flow.
:::

## Option 1: Make videos in the Gemini app instead

The Gemini app can make short videos with Veo itself. According to Google's help center, this needs a Google AI Pro or Google AI Ultra plan on a personal account, and Ultra has higher limits.

- **Good for:** a few quick clips from a chat.
- **Not good for:** working in a Flow project. The videos are made in Gemini, not in Flow, so you don't get Flow's scenes, characters, project grid or download options.

## Option 2: Use the Veo model through Google's API

Developers can use Veo through the **Gemini API** and **Vertex AI**. This is the official way to make Veo videos from code.

- **Good for:** developers building their own app or pipeline.
- **Not good for:** using your Flow account. API usage is billed separately, per use, through Google's developer platforms, not through your Flow plan's credits, and it does not touch your Flow projects.

## Option 3: Let your AI app run Flow for you (a connector)

AI apps can use extra tools through a standard called MCP (Model Context Protocol), often shown in the app as a "connector" or "custom app". If a connector can reach Google Flow in your own browser, your AI app can send prompts to your Flow project, check what finished and download the results — using your normal Flow credits.

This is what our free Chrome extension, Auto Everything Flow, does with its **AI connection**. The extension does the work in your own Chrome and your own Flow account; your AI app only sends the instructions.

### Which AI plans can add a connector?

Each AI company decides which of its plans may add custom connectors. As of December 2026:

| AI app | Who can connect and run jobs |
|---|---|
| Claude | Every plan, including free (free allows one custom connector) |
| Codex, inside the ChatGPT app on your computer | Every ChatGPT plan, including free |
| Antigravity, Google's app for your computer with Gemini in it | Anyone with the app |
| ChatGPT in the browser | Business, Enterprise and Edu workspaces; an admin or owner adds it as a custom app |
| Gemini in the browser | Personal Google accounts in the US, in English, 18+; Gemini asks you to confirm each action |

These rules belong to Anthropic, OpenAI and Google and can change. Each app has its own page with every step and pictures:

- [Connect Google Flow to Claude](/news/connect-google-flow-to-claude.html), the easiest place to start: one button opens the form, already filled in.
- [Connect Google Flow to ChatGPT](/guides/connect-google-flow-to-chatgpt.html), with Codex on every plan.
- [Connect Google Flow to Antigravity and Gemini](/news/connect-google-flow-to-antigravity.html).

### How setup works

1. Install the extension and sign in.
2. Open the **AI connection** menu in the side panel, allow your AI to run jobs and choose your app.
3. Press its button: Claude opens with the form filled in, Codex with the setup text already written, and for Antigravity you copy one text. Then approve with the code we email you.
4. Open a Google Flow project in Chrome and ask your AI.

Our [step-by-step AI connection guide](/ai-connection.html) has every step for each app.

### What you can ask

```prompt
Open my Flow project "Bike story", make 6 images of a red bicycle in an old town, 16:9, then download all images into a folder called bike-story.
```

```prompt
Check which of my last prompts failed in Flow and run them again.
```

```prompt
Scan the images in this project, turn images 1 to 4 into 4-second videos, 9:16, then download the videos.
```

### What the AI can and cannot see

The AI app can send jobs (prompts, settings, a folder name) and read their status and a short summary, such as how many finished or your project names. It cannot see your password, payment details or any page outside Google Flow. It sees your images and videos only as small previews, and only while "Let my AI see the results" is on in the extension. That switch comes on together with the connection; you can turn it off, or the whole connection, at any time. What you type to your AI app is also handled by its provider under its own privacy policy.

## Which option should you choose?

| You want to… | Best option |
|---|---|
| Make a few clips from a chat, no Flow project | Gemini app (needs Google AI Pro or Ultra) |
| Build your own app or pipeline with code | Veo through the Gemini API or Vertex AI |
| Have your AI app work in your Flow projects, with your Flow credits | A connector such as the Auto Everything Flow AI connection |

## Common questions

### Is there an official Google Flow API?

Not as of December 2026. Google offers Veo through the Gemini API and Vertex AI, but not Flow itself. Tools that work with Flow, including ours, do so through your own browser session.

### Does the AI connection use my Flow credits?

Yes. Jobs run in your own Flow account, so Flow's own credits and limits apply, exactly as if you had clicked yourself.

### Do I need to keep the extension's panel open?

No, jobs run with the panel closed. Your computer must stay on with Chrome open, because the work happens in your own browser.

### Are there other connectors for Flow?

Yes, there are community projects too. Whatever you use, check what access it asks for and whether it runs in your own account.
