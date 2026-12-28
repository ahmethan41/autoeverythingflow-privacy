---
title: How to Connect Claude to Google Flow, Step by Step (Free Plan Works)
description: Add Google Flow to Claude as a connector in a few minutes, even on Claude's free plan. Every click, the first message to send, and fixes when it won't connect.
category: AI and automation
published: 2026-12-28
updated: 2026-12-28
verified: 2026-12-28
verified_in: for accuracy
related: connect-chatgpt-claude-gemini-to-google-flow, connect-google-flow-to-chatgpt, run-many-prompts-in-google-flow
image: /assets/img/guides/covers/connect-claude-to-google-flow-cover.webp
image_alt: Glowing orange text CLAUDE + FLOW with a glass chat bubble plugged into a glass play button and a strip of image cards
show_cover: true
---
Claude is very good at turning an idea into a list of scenes. Google Flow is very good at turning scenes into images and videos. Put the two together and you can write one sentence, "make 12 pictures for my bedtime story, same owl in every one", and watch Flow fill up while you do something else. This guide shows the whole setup, click by click.

> **Quick answer:** install the free **Auto Everything Flow** extension and turn on **Allow AI to run jobs** in its **AI connection** menu. In Claude, go to **Customize › Connectors**, choose **Add custom connector** and paste the address from the extension. Click **Connect**, approve with the code we email you, and start asking. It works on every Claude plan, including free.

## Why Claude needs a connector

Google does not offer a public Flow API, so Claude cannot open your Flow project on its own. Something has to sit in your browser and do the clicking for it. That is what our extension does: Claude sends a job (prompts, settings, a folder name), and the extension runs it in your own Chrome, in your own Flow account, and reports back.

You set it up once. After that, you talk to Claude normally.

## What you need

- **Chrome on a computer.** The work happens in your Flow tab, so the computer has to stay on.
- **A Google Flow account.** Flow's own credits and limits still apply.
- **The Auto Everything Flow extension.** It is free; free accounts get **3 AI jobs** to try the connection.
- **A Claude account, any plan.** Free, Pro and Max can add the connector themselves. The free plan allows **one** custom connector. On **Team** and **Enterprise**, an owner adds it for the organization first.

## Step 1: Install the extension and sign in

Add Auto Everything Flow to Chrome from the Chrome Web Store. Open Google Flow, click the extension icon to open the side panel, and sign in with Google under **Settings › Account**.

Remember which Google account you use here. You will need the same one in step 5.

## Step 2: Switch on the AI connection

In the side panel, open the **AI connection** menu and turn on **Allow AI to run jobs**. The menu shows your **connection address**. Copy it.

> **Tip:** the address is the same for everyone, and it is also on our [AI connection page](/ai-connection.html) with a Copy button. What makes it yours is the sign-in in step 5.

## Step 3: Add the connector in Claude

1. In Claude, open **Customize › Connectors**.
2. Click **Add custom connector**. In some layouts this sits behind a **+** or **Add** button first.
3. Type a name you will recognise, for example **Auto Everything**.
4. Paste the address into the server URL field. Leave the advanced settings as they are.
5. Click **Add**.

Claude shows a warning that custom connectors reach services Anthropic hasn't checked. That is normal for any connector you add by address. Our [AI connection page](/ai-connection.html) lists exactly what Claude can and can't see.

### On a Claude Team or Enterprise plan

Members can't add custom connectors themselves. An owner opens **Organization settings › Connectors**, chooses **Add**, then **Custom**, pastes the same address and clicks **Add**. After that, each member finds it under **Customize › Connectors** with a **Custom** label and connects with their own account.

## Step 4: Click Connect

Next to the new connector in **Customize › Connectors**, click **Connect**. Claude opens our sign-in page in a new tab.

## Step 5: Approve with the email code

On our page:

1. Enter the email you are signed in with **in the extension**.
2. Type the code we email you.
3. Click **Approve**.

If you use a different email here than in the extension, Claude will connect but its jobs can't reach your Chrome.

## Step 6: Turn it on in a chat and say hello

Open Google Flow in Chrome with a project open. Start a **new chat** in Claude, click **+**, open **Connectors** and check that Auto Everything is switched on.

A good first message checks everything and costs nothing on most plans, because Flow images cost 0 credits in our account:

```prompt
Check that Google Flow is ready. Then make 4 images of a red fox reading a book under a tree, 16:9, in my open project, and tell me which ones finished.
```

Claude checks the extension, sends the job and tells you when it's done. You can watch every job, and stop it, in the side panel. Claude may ask you to allow the connector's tools before it uses them, until you allow them.

![A Google Flow project with four new 16:9 images of a Paris-style bakery, made by Claude through the AI connection](/assets/img/news/claude-flow-bakery-grid.webp "From our own test: one request to Claude, four finished images in Flow. Nobody clicked anything in Flow.")

## What to ask next

Talk to Claude the way you'd brief a person. A few requests that work well:

```prompt
Write 20 scenes for a story about a fox who learns to swim, one image each, 16:9.
```

```prompt
Use my saved character Mia in 10 scenes of her day in Paris.
```

```prompt
Turn images 1 to 4 into 8-second videos with slow camera moves.
```

```prompt
Make a video that starts on image 2 and ends on image 5.
```

```prompt
Which prompts failed? Retry them, then download everything into a folder called Fox story.
```

Claude reads the models, aspect ratios and lengths Flow offers you right now, so you don't have to remember them. More ideas are in [15 things you can tell Claude to do in Google Flow](/news/15-things-to-tell-claude-in-google-flow.html).

:::cta
**Connect Claude to Google Flow in a few minutes.** Install Auto Everything Flow, paste one address into Claude, and from then on just say what you want made. 3 AI jobs are free to try.
:::

## Should Claude see the pictures?

By default Claude gets only a short summary: how many images finished, which prompts failed, your project names. It does not see the images.

If you want Claude to judge the results itself ("redo the ones where the fox has two tails"), turn on **Let my AI see the results** in the extension (version 9.5 or newer). A small preview then goes to Claude when it asks for one. It stays off until you turn it on.

## If it doesn't connect

| What you see | What to do |
|---|---|
| "The extension is not connected" | Open the side panel once and check that **Allow AI to run jobs** is on. Make sure the email you approved in step 5 is the one in the extension. |
| "Flow needs a refresh" | The extension was updated. Ask Claude to refresh Flow, or press **F5** in the Flow tab. |
| Claude can't find the tools | Start a new chat and check **+ › Connectors**. The connector has to be on for that chat. |
| The connector stopped working | In **Customize › Connectors**, disconnect it and click **Connect** again (step 4 and 5). |
| "The free AI trial is used up" | Your 3 free AI jobs are done. Pro keeps the connection running. |
| Free plan: no room for a new connector | The free plan allows one custom connector. Remove the one you don't use, or keep Auto Everything as your one. |

## Rather not connect anything?

You can still use Claude without a connector. Ask it for a numbered list of prompts, one per line, then paste the list into Flow yourself, one prompt at a time. For a long list, the extension's **Generator** panel sends every line for you. Our guide to [running many prompts in Google Flow](/guides/run-many-prompts-in-google-flow.html) shows both ways.

## Common questions

### Does this work in the Claude phone app?

Set the connector up on a computer, on claude.ai or in the Claude desktop app. Wherever you ask from, the work itself happens in Chrome on your computer, so that computer has to be on with Chrome open.

### Does it use my Flow credits?

Yes. Every job runs in your own Flow account, so Flow charges what it always charges. Your Claude plan doesn't include Flow credits. Our [credits guide](/guides/google-flow-credits-explained.html) has the numbers.

### Can Claude see my Google account or passwords?

No. Claude can send jobs and read their status. It can't see your password, your payment details or any page outside Google Flow.

### How many prompts can Claude send at once?

Up to 100 prompts per job. Jobs over 50 ask you once in the side panel before they start. One job runs at a time.

### Can I use ChatGPT or Gemini instead?

Yes, on the plans that allow custom connections: ChatGPT Business, Enterprise and Edu, and Gemini on personal accounts in the US. See [how to connect ChatGPT](/guides/connect-google-flow-to-chatgpt.html) and our [comparison of all three](/guides/connect-chatgpt-claude-gemini-to-google-flow.html). Claude is the only one that works on its free plan.
