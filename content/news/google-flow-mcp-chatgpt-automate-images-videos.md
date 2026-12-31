---
title: Google Flow MCP: How to Automate Images and Videos With ChatGPT
description: What MCP is, how it lets ChatGPT run Google Flow for you, and a step-by-step first project: from one request to numbered images and videos.
published: 2026-12-27
updated: 2026-12-31
checked: 2026-12-27
tag: How-to
image: /assets/img/news/google-flow-mcp-chatgpt-automate-images-videos-cover.webp
image_alt: News cover with the words Flow plus ChatGPT, automate with MCP, next to a glowing chat bubble plugged into a film strip
time: 09:30
related: connect-google-flow-to-chatgpt, connect-google-flow-to-ai-with-mcp, 15-things-to-tell-claude-in-google-flow
---
What if you could type “make a 10-scene video about a fox exploring a winter forest” into ChatGPT and come back to finished images and clips in Google Flow? That is the promise of a Google Flow MCP connection. Instead of you pasting prompts into Flow, an AI assistant writes them, sends them, checks the results and downloads the files.

This guide explains what MCP is, how it connects ChatGPT to Flow, and how to run your first automated project.

*Full disclosure: we make Auto Everything Flow, a Chrome extension for Google Flow that is mentioned below. It is not a Google product. We explain how to do each step by hand first.*

:::cta
**Works with personal ChatGPT plans too.** Our free Chrome extension has a button for Codex, which is inside the ChatGPT app on your computer. The setup text is already written.
:::

## What is MCP?

MCP stands for Model Context Protocol. It is an open standard that lets AI assistants use outside tools. A tool that “speaks MCP” tells the assistant what actions it offers, such as “generate images” or “download results”, and the assistant decides when to call them. ChatGPT, Claude and Gemini all support MCP connections in some form.

Google Flow does not offer its own public MCP server. The connection comes from a browser extension that controls Flow in your browser and exposes those controls to the assistant.

## How a Flow MCP setup works

The usual setup has three parts:

1. **Google Flow,** open in Chrome and signed in to your own Google account.
2. **A browser extension** that can drive Flow: submit prompts, switch between image and video mode, read progress and download files.
3. **An MCP connection** between that extension and your AI assistant.

Our extension, [Auto Everything Flow](https://chromewebstore.google.com/detail/pklocmmjbncflpkopogbfoimombnkbae), follows this pattern. Its “AI connection” works with Codex, which is inside the ChatGPT app on every plan, with Claude and with Google’s Antigravity. ChatGPT in the browser can connect on Business, Enterprise and Edu workspaces. Your generations still run in your own Flow account and use your own credits.

## Step-by-step: your first ChatGPT-to-Flow project

1. **Install and switch on the connection.** Install the extension, open its side panel and turn on the AI connection.
2. **Connect Codex.** Press **Open in Codex**. The ChatGPT app opens with the setup text already written; send it and approve with an email code. Then start a new chat in Codex. In the browser, ChatGPT needs a Business, Enterprise or Edu workspace. [All the ways, step by step](/guides/connect-google-flow-to-chatgpt.html).
3. **Open a Flow project.** Open an existing project or ask the assistant to create one.
4. **Describe the outcome, not the prompts.** For example: “Create 10 vertical images for a short about a fox in a winter forest. Same fox in every scene, soft blue light, painterly style.”
5. **Let the assistant plan.** A good assistant writes one prompt per scene and checks the available models, aspect ratios and credit costs before it starts.
6. **Review the images.** Ask the assistant which prompts finished and which failed, and have it retry weak ones with a better prompt.
7. **Turn images into videos.** Ask it to animate each image with one short camera or subject movement.
8. **Download in story order.** Ask for numbered files, such as Scene_01, Scene_02, so you can drop them straight into a video editor.

## What you can automate with Flow MCP

- **Batch image generation** from a topic, a script or a list.
- **Image-to-video** for many images in one request.
- **Character consistency** by reusing a reference character across every scene.
- **Retries** of failed or weak generations with improved prompts.
- **Downloads** of all images or videos, named and ordered.

## Tips for better results

- **Be specific about the look.** Style, lighting and camera words matter as much in a chat request as in a Flow prompt.
- **Ask for a plan first.** Say “show me the 10 prompts before you generate” when credits are tight.
- **Keep one job at a time.** Flow runs one queue at a time, so let a batch finish before starting the next.
- **Stay in control.** You can watch progress in Flow and stop a job from the extension at any time.

## MCP or the Flow Agent?

Google’s own Flow Agent also works from a chat. It plans multi-shot videos of up to 60 seconds, generates media and organizes assets, and it is in early access for eligible Google AI Ultra subscribers. An MCP setup is different in two ways: it works with the assistant you already use, such as ChatGPT, and it can fit into a larger workflow, for example writing a script, generating the scenes and drafting the YouTube description in one conversation.

## Conclusion

Google Flow MCP turns ChatGPT into a production assistant for Flow. You describe the video or image set you want, and the assistant handles prompts, generation, retries and downloads in your own Flow account. Start with a small 5-scene test, check the results, and then hand it bigger projects.
