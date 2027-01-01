---
title: How to Connect Google Flow to ChatGPT: 3 Ways, for Every Plan
description: Any ChatGPT plan, even free: Codex in the ChatGPT app can run Google Flow for you. Or let ChatGPT write the list and send it in one go. Every step, tested.
category: AI and automation
published: 2026-12-25
updated: 2027-01-01
verified: 2026-12-31
verified_in: against OpenAI's and Google's help pages
related: connect-chatgpt-claude-gemini-to-google-flow, run-many-prompts-in-google-flow, how-to-write-veo-prompts-that-work
image: /assets/img/guides/covers/connect-google-flow-to-chatgpt.webp
---
ChatGPT is good at writing scenes and prompts. Google Flow turns them into images and videos. The boring part is in between: copy a prompt, paste it, wait, and do it again thirty times. There are three ways to close that gap, and two of them work with every ChatGPT plan, also the free one.

> **Quick answer:** use **Codex**. It is inside the ChatGPT app on your computer and comes with every ChatGPT plan. Install our free extension, press **Open in Codex**, send the text that is already written there, approve it, and ask for your images (way 1). You can also let ChatGPT write the list and paste it in one go (way 2). In the browser, ChatGPT can run Flow only on **Business, Enterprise or Edu** (way 3). Google has no public Flow API, so ChatGPT cannot reach Flow without a tool in between.

:::cta
**Your ChatGPT plan is enough, even the free one.** Add our free Chrome extension and press **Open in Codex**. Codex is inside the ChatGPT app on your computer, and the setup text is already written.
:::

## Which way fits your plan?

| Your ChatGPT plan | Way 1: Codex runs Flow | Way 2: ChatGPT writes, you paste the list | Way 3: ChatGPT in the browser runs Flow |
|---|---|---|---|
| Free, Go, Plus, Pro | Yes | Yes | No |
| Business | Yes | Yes | Yes, an admin or owner adds it |
| Enterprise, Edu | Yes, if your admin allows Codex | Yes | Yes, an admin or a member with permission adds it |

OpenAI says that [Codex is part of every ChatGPT plan](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan), with different limits for each. The limit on way 3 is OpenAI's rule too: its help page says custom MCP connections are for [Business and Enterprise/Edu customers on ChatGPT web](https://help.openai.com/en/articles/12584461). We checked both in December 2026.

## Way 1: let Codex run Flow (every plan)

Codex is the part of the ChatGPT app that can get things done on your computer. You ask in the chat, Codex sends the job, and the extension does the clicking in your own Chrome and your own Flow account.

1. **Get the ChatGPT app** for your computer if you don't have it. There is a link in the extension and on our [AI connection page](/ai-connection.html).
2. **Install the extension.** Add Auto Everything Flow to Chrome, open Flow and sign in in the side panel.
3. **Switch the connection on.** Open the **AI connection** menu and turn on **Allow AI to run jobs**.
4. **Choose Codex and press Open in Codex.** The app opens with the setup text already written. Press send. If Codex asks whether it may run the command, allow it.
5. **Approve.** Our page opens in your browser. Enter the email you use in the extension, type the code we send you and click **Approve**. Do this within five minutes; if it took longer, press the button again.
6. **Start a new chat in Codex.** The Flow tools are only there.

A good first request:

```prompt
Check that Google Flow is ready. Then make 4 images of a red bicycle in an old town, 16:9, in my open project, and tell me which ones finished.
```

We set it up this way ourselves on December 30, 2026, on a Windows computer, and Codex made its first image in our Flow project for 0 credits. Free extension accounts get 3 AI jobs to try this; after that it needs our Pro plan.

## Way 2: let ChatGPT write the list (every plan)

### 1. Ask for prompts in a shape you can paste

Tell ChatGPT exactly how the answer should look. This request asks for one prompt per line and nothing else:

```prompt
Write 10 image prompts for Google Flow about: [your topic].
Rules:
- One prompt per line, no empty lines, no headings, nothing before or after the list.
- Start each line with a number: 01 - , 02 - , 03 - and so on.
- Describe the main subject with the same words in every line.
- End every line with the same style words: soft morning light, 35mm film look.
Put the list in a code block so I can copy it with one click.
```

The answer should look like this:

```
01 - A red bicycle leaning against an old stone wall, flower basket, soft morning light, 35mm film look
02 - The red bicycle parked by a café window, steam rising from a cup, soft morning light, 35mm film look
```

Why these rules? Flow reads each prompt on its own. It does not remember line 01 when it draws line 02, so the subject and the style have to be repeated.

### 2. Set Flow up once

Open your Flow project, click the settings in the prompt box and choose image or video, the model, the aspect ratio and x1. Check the credit line at the bottom of that panel. For video, multiply it by the number of prompts before you start. Our [credit guide](/guides/google-flow-credits-explained.html) has the numbers.

### 3. Send the list

By hand, you paste one line, send it and take the next. For ten prompts that is fine.

For a longer list, use a batch tool. In our free Chrome extension, open **Generator** in the side panel, paste the whole list, set the wait between prompts and press **Start**. It sends the lines to Flow one after another. The free plan sends 10 prompts every 24 hours; Pro has no extension limit.

![The Auto Everything Flow Generator panel next to a Google Flow project, with a list of prompts and a wait setting](/assets/img/batch-prompts.webp "Paste ChatGPT's list here, one prompt per line.")

### 4. Go back to ChatGPT with what you saw

Tell ChatGPT what went wrong, in plain words:

```prompt
Prompts 04 and 07 did not work: in 04 the bicycle is blue, in 07 there are two bicycles. Rewrite only those two lines, same format, same style words.
```

## Way 3: ChatGPT in the browser (Business, Enterprise, Edu)

This works like way 1, only in the ChatGPT web page instead of the app.

1. **Install the extension.** Add Auto Everything Flow to Chrome, open Flow and sign in with Google in the side panel.
2. **Switch the connection on.** In the side panel, open the **AI connection** menu, turn on **Allow AI to run jobs**, open **ChatGPT or Gemini in the browser?** and copy the address.
3. **Add it to ChatGPT.** On the web, open [Plugins](https://chatgpt.com/plugins), click **+** and choose **Add custom MCP server**. Type a name, paste the address and choose **OAuth**.
4. **Confirm.** Read OpenAI's risk warning, tick the box and choose **Create as a plugin**. Then install it.
5. **Approve.** Our page opens: enter the email you use in the extension, type the code we send you and click **Approve**.
6. **Ask.** Open a Flow project in Chrome, start a new chat in ChatGPT, type **@** and pick the plugin.

The first request from way 1 is a good test here too. ChatGPT may ask you to confirm an action before it runs. Our [AI connection page](/ai-connection.html) has the address and help if a step fails.

## Would another AI be easier?

If you'd rather stay in the browser with a personal account, [Claude](/news/connect-google-flow-to-claude.html) can add one custom connection even on its free plan. Google's [Antigravity](/news/connect-google-flow-to-antigravity.html) app works as well. Our [comparison of ChatGPT, Claude and Gemini](/guides/connect-chatgpt-claude-gemini-to-google-flow.html) explains the differences.

## Common questions

### Is there an official Google Flow plugin or API for ChatGPT?

Google does not offer a public Flow API. Developers can reach the Veo model through the Gemini API, but that is billed separately and does not touch your Flow projects or credits.

### Can ChatGPT see the pictures Flow makes?

With way 2, only if you upload them to the chat yourself. With ways 1 and 3 it sees small previews while **Let my AI see the results** is on in the extension. That switch comes on together with the connection, and you can turn it off at any time.

### Does this use my Flow credits?

Yes. All three ways work in your own Flow account, so Flow charges what it always charges. Your ChatGPT plan does not include Flow credits.

### Does it work in the ChatGPT phone app?

No. Codex runs in the app on your computer, way 3 is set up in ChatGPT on the web, and the work itself happens in Chrome. The computer has to stay on.
