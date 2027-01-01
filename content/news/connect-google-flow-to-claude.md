---
title: How to Connect Google Flow to Claude: 3 Steps, No Code
accent: Claude
description: Yes, Claude can run Google Flow. Add a free Chrome extension, press Add to Claude, approve with an email code. Works on every Claude plan, even the free one.
lead: Yes, you can connect them, on every Claude plan. Our free Chrome extension joins the two: you write one sentence to Claude, and the pictures appear in your own Flow project.
published: 2027-01-01
updated: 2027-01-01
tested: 2027-01-01
tag: Claude
time: 21:20
image: /assets/img/news/connect-google-flow-to-claude-cover.webp
image_alt: News cover with the words Connect Claude to Flow, and a glowing speech bubble whose cable plugs into a film projector
layout: feature
tone: clay
hero: hero-connect-claude
more: See the 3 steps#the-3-steps
ticks: 3 AI jobs to try | No card | No code
jump: The 3 steps#the-3-steps | First message#your-first-message | Flow or Claude?#google-flow-vs-claude-which-one-does-what | If it doesn't work#if-something-does-not-work | Cost#what-it-costs | Questions#questions-people-ask
related: can-claude-make-images-and-videos, 15-things-to-tell-claude-in-google-flow, google-flow-claude-code-images-from-terminal
---
> **In short:** Google makes no connection between the two that we know of, so you need something in between. Ours is a free Chrome extension. Add it, press **Add to Claude** and approve with a code from your email. After that you ask in plain words, and Claude makes images and videos in your own Flow account.

*Full disclosure: the extension, Auto Everything Flow, is ours. It is not a Google or Anthropic product.*

You need Chrome on a computer, a Google Flow account and a Claude account. The free plan of Claude is enough: it allows one connection of this kind.

## The 3 steps

:::include steps-connect-claude

:::cta
**Ready for step 1?** The extension is free, there is no card to enter, and the first 3 AI jobs are free too.
:::

## Your first message

Open a Flow project in Chrome, start a new chat in Claude and send this:

```prompt
Is Google Flow connected? If it is, make 4 images of a cozy library in a treehouse at night, 16:9, in my open project, and tell me when they are finished.
```

The first time, Claude may ask whether it may use the connection. Allow it. You can watch every job in the side panel, or close the panel and do something else. Chrome has to stay open.

## What one sentence did for us

The story at the top of this page is a real job from January 1, 2027. We wanted the same robot in six pictures. This is how Claude went about it:

| Time | What happened |
|---|---|
| 0:00 | Claude ordered picture 1, alone, to settle what the robot looks like |
| 1:20 | It ordered pictures 2 to 6, each with picture 1 attached |
| 2:23 | The last prompt was in Flow |
| 2:51 | We looked: all six were finished |

Flow charged 0 credits. The gap before 1:20 is our fault: in between, we had Claude make four pictures for [another story](/news/can-claude-make-images-and-videos.html).

:::include prompts-robot

## Google Flow vs Claude: which one does what?

People often search for one *against* the other. They don't compete. One writes, the other paints.

| | Claude alone | Flow alone | Connected |
|---|---|---|---|
| Write a story, a script, a list of scenes | Yes | Only through Flow's own Agent | Yes |
| Photos and painted pictures | No | Yes | Yes |
| Video clips | No | Yes | Yes |
| Send 50 prompts in a row | No | You paste them | Claude sends them |
| Notice what failed and try again | No | You look for it | Claude checks and resends |
| Files in a folder, numbered like the story | No | One ZIP per project | Yes |

Curious what Claude draws without Flow? We asked for the same four pictures both ways: [before and after](/news/can-claude-make-images-and-videos.html).

## In the app, on the phone, in the terminal

- **Claude app on your computer:** sign in with the same account. The connection is already there.
- **Claude on your phone:** it can use the connection too. The pictures are still made in Chrome on your computer, so that has to be on.
- **Claude Code:** works as well. The command is in [this post](/news/google-flow-claude-code-images-from-terminal.html).

## If something does not work

| What you see | What to do |
|---|---|
| Claude can't find the tools | Start a new chat. Then look under **+ › Connectors** whether it is switched on |
| "The extension is not connected" | Open the side panel once. Is **Allow AI to run jobs** on? Is it the same email? |
| "No Flow project is open" | Open one, or say "open my project Robot story" |
| You can't add another connector | Claude's free plan allows one custom connector. Remove the other one first |
| Your photo is not in the picture | Claude can't pass a photo from the chat on to Flow. Add it once in the side panel and give it a name |

## What it costs

- **The extension:** free, with 3 AI jobs to try and 10 generations and 10 downloads every 24 hours. Pro is $5.99 a month and has no extension limits.
- **Google Flow:** your own account and credits. Images cost 0 credits. Video with Omni 1.2 Flash costs 1 credit a second in 360p and 3 in 720p, up to 10 seconds.
- **Claude:** your normal plan. Each order uses up part of your message limit there.

## Questions people ask

### Does Google have its own Flow connector for Claude?

None that we know of. That is why Claude shows a warning when you add ours: it is not in Claude's own list. Just compare the address in the form. It has to be `https://kjgskmhpqqrsejxhbofn.supabase.co/functions/v1/mcp`.

### Can Claude see my pictures?

It gets small previews while **Let my AI see the results** is on. You can turn that off in the extension. It can't see your password, your payment details or any page outside Flow.

### Can Claude delete something in my projects?

No. There is no tool for deleting.

### I use ChatGPT or Gemini instead

Then take [Codex, which is inside the ChatGPT app](/guides/connect-google-flow-to-chatgpt.html), or [Antigravity, Google's app with Gemini in it](/news/connect-google-flow-to-antigravity.html).
