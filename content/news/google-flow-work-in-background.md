---
title: Let Google Flow Work in the Background While You Do Something Else
description: What you can close while Google Flow works and what must stay open, why many tools crawl in a hidden tab, and how to send 50 prompts while you watch a film.
published: 2027-01-01
updated: 2027-01-01
checked: 2027-01-01
tag: How-to
image: /assets/img/news/google-flow-work-in-background-cover.webp
image_alt: News cover with the words It works. You rest, a person with popcorn on a sofa while pictures fly out of a laptop
time: 17:10
related: how-long-do-100-images-take-google-flow, google-flow-bulk-video-generator-50-prompts, google-flow-claude-code-images-from-terminal
---
A list of 50 prompts takes a while. Nobody wants to sit in front of it. But many people notice the same thing: as soon as they look at another tab, everything gets slow or stops. Here is why, and what you can really close.

*Full disclosure: we make Auto Everything Flow, a Chrome extension that sends prompt lists in the background. It is not a Google product.*

> **In short:** one prompt that is already sent needs nobody. Google's computers make the picture, even if you close the tab. A **list** is different: something has to send the next prompt, and that happens in your Chrome. So Chrome stays open and the computer stays awake. The Flow tab may be hidden, if your tool can handle that.

:::cta
**Ours can handle it.** Start your list, put a film over it and come back later. Auto Everything Flow never pulls the Flow page to the front. Free to try.
:::

## What may be closed, what may not

| | One prompt, sent by hand | A list with our side panel | A job from your AI |
|---|---|---|---|
| Look at another tab | Yes | Yes | Yes |
| Put another program in front of Chrome | Yes | Yes | Yes |
| Close the side panel | – | Leave it open | Yes |
| Close the Flow tab | Yes | No | Better not |
| Close Chrome | Yes | No | No |
| Let the computer go to sleep | Yes | No | No |

The first column surprises many people. Once Flow has accepted your prompt, your computer is no longer needed. Open the project later, and the picture is there.

## Why other tools get slow in the background

Chrome saves power. A page that nobody looks at may only wake up **once a second**. After five minutes it is often only **once a minute**. For reading the news that is perfect. For a tool that counts its pauses inside the page, it is terrible: three seconds turn into half a minute.

One popular tool solves it with a sentence in its store text: the Flow tab has to stay open and visible on the screen. Then you have a robot, but you have to sit next to it.

We had the same problem. On December 1, 2026, we measured it in a real Flow project, with Chrome completely behind another program and a pause of 3 seconds:

| | Prompts sent | Time |
|---|---|---|
| Before the repair | 7 | 4 minutes 30 seconds |
| After the repair | 10 | 53 seconds |

Since then the extension keeps its own time, no matter what you are looking at.

## How to set it up

1. Open your project in Flow and choose the format and the model.
2. Open the side panel and paste your list, one prompt per line.
3. Set the pause. For up to 50 images, 10 to 20 seconds are fine. [Here are our measured times](/news/how-long-do-100-images-take-google-flow.html).
4. Press **Start** and watch the first two prompts go out.
5. Now change the tab, open your film or your email.

Switch on the notifications in the settings of the panel. Then your computer tells you when the list is done.

## Keep the computer awake

This is the most common reason why a list is only half finished in the morning. Not Flow, not the extension: the computer went to sleep.

- **Windows 11:** Settings › System › Power & battery › **Screen, sleep & hibernate timeouts.** The screen may go dark. Set sleep to **Never** while it is plugged in.
- **Mac laptop:** System Settings › Battery › Options › **Prevent automatic sleeping on power adapter when the display is off.**
- **Leave the lid open.** On most laptops, closing it means sleep.

Set it back afterwards, if you like.

## Three things you should not do meanwhile

- **Don't type into the same Flow tab.** There is only one prompt box, and somebody is already using it. Open Flow in a second tab if you want to look around.
- **Don't change the model or the format,** not even in the second tab. Flow shares these settings between its tabs, so your list could continue in the new format.
- **Don't start the same list twice.** Images are free, but the daily number is not endless.

## Even further away: let your AI do it

With the AI connection you don't need the panel at all. You write one sentence to Claude, Codex or Antigravity, and the job starts in your Chrome, with the panel closed:

```prompt
Make these 20 scenes in my open Flow project, 16:9, 15 seconds apart. When they are done, check which ones failed, repeat those, and download everything into a folder called Monday.
```

Claude's phone app can use connections you have already added on the web. So the order can even come from the sofa. The computer at home has to be awake, with Chrome open.

3 AI jobs are free, and so are 10 generations and 10 downloads every 24 hours. For long lists there is Pro, $5.99 a month: [Auto Everything Flow in the Chrome Web Store](https://chromewebstore.google.com/detail/auto-everything-flow-auto/pklocmmjbncflpkopogbfoimombnkbae?utm_source=autoeverythingflow.com&utm_medium=site&utm_campaign=news-background).
