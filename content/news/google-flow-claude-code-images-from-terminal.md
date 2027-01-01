---
title: Google Flow With Claude Code: Make Images From Your Terminal
description: How to connect Claude Code to Google Flow with one command, what to do when it says "Needs authentication", and five orders that use the files in your folder.
published: 2027-01-01
updated: 2027-01-01
checked: 2027-01-01
tag: Claude Code
image: /assets/img/news/google-flow-claude-code-images-from-terminal-cover.webp
image_alt: News cover with the words Pictures from a terminal, a landscape with waterfalls bursting out of a terminal window
time: 17:40
related: google-flow-mcp-server-link-setup-first-command, google-flow-automation-github-or-chrome-web-store, chatgpt-50-prompts-for-google-flow
---
Claude Code is made for programmers. But it has one talent that is perfect for Google Flow: **it can read and write the files in your folder.** A script goes in, a list of prompts comes out, and the pictures come back with the right names.

*Full disclosure: we make Auto Everything Flow, the Chrome extension that connects the two. It is not a Google product, and not one from Anthropic either.*

> **In short:** if your Claude account is already connected to Flow through our extension, Claude Code has the connection too. Type `/mcp` and look. If not, one command adds it. After that you write "make 10 images from scenes.txt", and your own Chrome does the work.

:::cta
**Claude Code needs hands in your browser.** Our free Chrome extension is exactly that: it types the prompts into your Flow project and saves the results. 3 AI jobs are free.
:::

## What you need

- **Claude Code,** in the terminal or in the desktop app. It needs a paid Claude plan or an API account. No paid plan? The normal Claude app connects [on the Free plan too](/guides/connect-claude-to-google-flow.html).
- **Chrome,** with a Google Flow project open.
- **The extension,** signed in, with **AI connection › Allow AI to run jobs** switched on.

## Way 1: you already use Claude with Flow

Then you are nearly done. Connections that you added in the Claude app or on the website also show up in Claude Code when you are signed in with the same account. Start it and type:

```copy
/mcp
```

Is **Auto Everything Flow** in the list? Then skip to the first order.

It is missing if Claude Code runs with an **API key** instead of your Claude account. In that case take way 2.

## Way 2: one command

```copy
claude mcp add --transport http --scope user auto-everything-flow https://kjgskmhpqqrsejxhbofn.supabase.co/functions/v1/mcp
```

`--scope user` makes it available in all your folders, not only in this one. We ran the command in Claude Code 2.1.358. It answers "Added HTTP MCP server". Then `claude mcp list` says:

```
auto-everything-flow: ... (HTTP) - ! Needs authentication
```

**That is not an error.** It only means that you have not signed in yet:

```copy
claude mcp login auto-everything-flow
```

Your browser opens our approval page. Sign in with the email you use in the extension, enter the code from your inbox, and press **Approve**. Now start a **new** Claude Code session, so that it loads the tools.

## The first order

```prompt
Check that Google Flow is ready. Then make 4 images of a lighthouse at night, 16:9, in my open project, and tell me which ones finished.
```

Images cost 0 credits in Flow. The test takes one of your 3 free AI jobs.

## Why a terminal at all? Because of the files

In a chat you paste things in and copy things out. Claude Code works in a folder. That is a real difference as soon as you have more than a handful of pictures.

We use it that way ourselves. The covers of our news posts came from a file with 50 headlines. Claude Code read it, wrote one cover prompt per headline into a second file, sent five of them as a test, and then the other 45 in one job. They went out in 9 minutes and 37 seconds.

![Twelve news covers in the same style, violet and ice blue with large white headlines](/assets/img/news/claude-code-flow-covers.webp "Twelve of the 50 covers. Each one started as a line in a text file. The headlines in the pictures come from Nano Banana 3.")

## Five orders you can copy

**1. From a script to pictures**

```prompt
Read script.md. Split it into scenes and write one image prompt per scene into prompts.txt, one per line, always with the same description of the main character. Show me the first three. When I say yes, make them all in Google Flow, 16:9.
```

**2. File names that fit**

```prompt
Download the pictures you just made, in the order of prompts.txt. Then move them from my Downloads folder into ./images and name them 01-opening.jpg, 02-market.jpg and so on, after the scene titles in script.md.
```

**3. A table of products**

```prompt
Read products.csv. For every row, make one product picture in Google Flow: the product on a light grey background, soft daylight, 1:1. Write the prompt you used into a new column.
```

**4. Look, then repeat the weak ones**

```prompt
Look at the results of the last job. Tell me which pictures don't fit the prompt and why. Make only those again, with better words.
```

**5. Pictures for a page**

```prompt
Look at index.html and find every picture that is still a placeholder. Make a fitting one for each in Google Flow, download them, and put them in.
```

## Good to know

- **One job at a time, up to 100 prompts.** For more than 50 the extension asks you once before it starts.
- **Downloads land in Chrome's Downloads folder,** not in your project folder. That is why order 2 says "move".
- **Your Flow tab can stay in the background.** [What may be closed and what may not](/news/google-flow-work-in-background.html).
- **Videos cost Flow credits.** Write "tell me the price first" into the order.
- **Free accounts** have 3 AI jobs, 10 generations and 10 downloads every 24 hours. Pro is $5.99 a month.

## If something is stuck

| What you see | What to do |
|---|---|
| Needs authentication | Run `claude mcp login auto-everything-flow` |
| The tools are missing | Start a new session, then type `/mcp` |
| The extension is not connected | Open the side panel once. Is the AI switch on, and is it the same email? |
| No Flow project is open | Open one in Chrome, or write "open my project Winter ad" |

You want it gone again? `claude mcp remove auto-everything-flow -s user`.

Codex has the same thing in one command, and Antigravity in a small file. Both are in [Google Flow MCP server: the link, the setup, the first command](/news/google-flow-mcp-server-link-setup-first-command.html). The extension is here: [Auto Everything Flow in the Chrome Web Store](https://chromewebstore.google.com/detail/auto-everything-flow-auto/pklocmmjbncflpkopogbfoimombnkbae?utm_source=autoeverythingflow.com&utm_medium=site&utm_campaign=news-claude-code).
