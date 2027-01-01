---
title: Google Flow MCP Server: The Link, the Setup, the First Command
description: The address of a working MCP server for Google Flow, how to add it to Claude, Codex and Antigravity, the 18 tools it brings, and the first message to send.
published: 2026-12-31
updated: 2027-01-01
checked: 2026-12-31
tag: MCP
image: /assets/img/news/google-flow-mcp-server-link-setup-first-command-cover.webp
image_alt: News cover with the words Paste one link, a chat bubble and a film camera joined by a glowing chain
time: 11:50
related: connect-google-flow-to-ai-with-mcp, google-flow-api-mcp-or-extension, connect-google-flow-to-chatgpt
---
We found no MCP server for Flow from Google itself. When we looked again on December 31, 2026, there were only servers from other makers: open-source projects you run yourself, a paid hosted one, and ours. This page is about ours, because you can use it without running a server.

*Full disclosure: we make Auto Everything Flow, the Chrome extension behind this server. It is not a Google product.*

> **In short:** the address is `https://kjgskmhpqqrsejxhbofn.supabase.co/functions/v1/mcp`. It is a remote server with a normal sign-in, so there is no API key. Add it to **Claude**, **Codex** or **Antigravity**, approve it with an email code, and write your first sentence.

:::cta
**The server needs hands in your browser.** Those hands are our free Chrome extension. Add it, switch on the AI connection and press the button for Claude or Codex.
:::

## What you need

- **Chrome on a computer,** with a Google Flow project open.
- **The extension,** signed in, with **AI connection › Allow AI to run jobs** switched on.
- **An AI app that takes remote MCP servers:** Claude on every plan, Codex (it is inside the ChatGPT app), or Google's Antigravity.

## What to type into the form

| Field | What goes in |
|---|---|
| Name | Auto Everything Flow, or any name you like |
| Address | https://kjgskmhpqqrsejxhbofn.supabase.co/functions/v1/mcp |
| Type | Remote server (Streamable HTTP) |
| Sign-in | OAuth. There is no key and no token to paste |

The address is the same for everybody. What makes the connection yours is the approval: you sign in with the email you use in the extension.

## Add it to your app

### Claude

Press **Add to Claude** in the extension. The form opens with the name and the address already filled in. Click **Continue**, **Add** and **Connect**. [Every step with pictures](/news/connect-google-flow-to-claude.html).

### Codex

The button **Open in Codex** does it for you. If you prefer the terminal, this is the command:

```copy
codex mcp add auto-everything-flow --url https://kjgskmhpqqrsejxhbofn.supabase.co/functions/v1/mcp
```

It opens the sign-in page and waits about five minutes. If that was too short, sign in again with `codex mcp login auto-everything-flow`. Then start a **new chat**. The tools are only there.

### Antigravity

Add this to the file `~/.gemini/config/mcp_config.json`:

```copy
{
  "mcpServers": {
    "auto-everything-flow": {
      "serverUrl": "https://kjgskmhpqqrsejxhbofn.supabase.co/functions/v1/mcp"
    }
  }
}
```

Two things people trip over: the word is **serverUrl**, not url, and Antigravity reads the file only after you have **closed it completely** and opened it again. Then go to **Plugins › Installed › MCP Servers** and click **Authenticate**. After you approve, a second, long code appears. Paste it there. [All 5 steps, and where we got stuck](/news/connect-google-flow-to-antigravity.html).

### Another app

Any app that speaks Streamable HTTP and OAuth can try the address. Our approval page lets in the apps it knows and programs on your own computer. Some web apps are turned away for that reason.

## The first message

```prompt
Check that Google Flow is ready. Then make 4 images of a lighthouse at night, 16:9, in my open project, and tell me which ones finished.
```

Images cost 0 credits in Flow, and the test takes one of your 3 free AI jobs. If it works, take the [15 ready-made requests](/news/15-things-to-tell-claude-in-google-flow.html) next.

## The 18 tools

You never type these names. Your AI picks them. But it is good to know what it can do:

| For | Tools |
|---|---|
| Checking | get_status, get_flow_settings, get_job |
| Projects | list_projects, open_project, create_project, open_flow, refresh_flow |
| Making | generate_images, generate_videos, scan_gallery, images_to_video, frames_to_video |
| Characters | list_characters |
| Looking at results | get_results, view_results |
| Saving | download_results |
| Stopping | cancel_job |

There is no tool for deleting. Your AI can't throw anything away in your projects.

## Limits worth knowing

- **One job at a time,** with up to 100 prompts. For more than 50 the extension asks you once before it starts.
- **Free accounts** get 3 AI jobs to try it, inside the free 10 generations and 10 downloads every 24 hours. Pro ($5.99 a month) has no extension limits.
- **Flow's own credits and limits** always apply. Ask your AI for the price before you make videos.
- **Chrome has to stay open** on that computer. The work happens there, not on our server.

## When it says no

| What your AI tells you | What to do |
|---|---|
| The extension is not connected | Open the side panel once. Is **Allow AI to run jobs** on, and is it the same email? |
| No Flow project is open | Open one, or say "open my project Winter ad" |
| Flow has to be refreshed | Say "refresh Flow", or press F5 in the Flow tab |
| It can't find the tools | Start a new chat |
| The free trial is used up | Your 3 free AI jobs are done |

Every step with buttons that open the right screens is on our [AI connection page](/ai-connection.html). The extension itself is here: [Auto Everything Flow in the Chrome Web Store](https://chromewebstore.google.com/detail/auto-everything-flow-auto/pklocmmjbncflpkopogbfoimombnkbae?utm_source=autoeverythingflow.com&utm_medium=site&utm_campaign=news-mcp-server).
