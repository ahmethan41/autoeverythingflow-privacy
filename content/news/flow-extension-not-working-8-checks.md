---
title: Flow Extension Not Working? 8 Checks That Take Two Minutes
description: Your Google Flow extension does nothing, stops halfway or can't find the page? Eight quick checks for every Flow extension, in the order that solves most cases first.
published: 2027-01-01
updated: 2027-01-01
checked: 2027-01-01
tag: Fix it
image: /assets/img/news/flow-extension-not-working-8-checks-cover.webp
image_alt: News cover with the words Not working? 8 checks, a puzzle piece with a red warning light between repair tools
time: 17:20
related: free-google-flow-extension-what-you-get-without-paying, google-flow-something-went-wrong-fixes, install-google-flow-extension-chrome-edge-brave
---
You press Start and nothing happens. Or the extension sends two prompts and then falls asleep. Before you delete it, go through this list. It works for every Google Flow extension, not only for ours, and the first three checks solve most cases.

*Full disclosure: we make one of these extensions, Auto Everything Flow. Most of this list comes from repairing it.*

> **In short:** send one prompt **by hand**. If Flow refuses that too, the extension is not the problem. If it works by hand, press **F5** in the Flow tab, open a **project** instead of the start page, and look when the extension was last **updated**. Flow moved to a new address and a new page in the last months, and many older tools have never seen it.

:::cta
**Is yours simply too old?** Auto Everything Flow was updated this week and works with the new Flow page. Free, no card, installed in a minute.
:::

## First: is it Flow or the extension?

Type one short prompt into Flow yourself and send it.

- **Flow refuses it as well?** Then the extension is innocent. Look up the message in [Google Flow not working](/guides/google-flow-not-working-fixes.html).
- **It works by hand?** Then continue here.

## 1. Press F5 in the Flow tab

An extension only reaches pages that were loaded **after** it was installed or updated. Was Flow already open? Then the two have never met. One F5 introduces them.

Chrome updates extensions quietly in the background. So this can also hit you in the middle of the day, without having changed anything.

## 2. Open a project, not the start page

The start page of Flow shows your projects, but it has no prompt box. Most tools need that box. Open a project until you see **What do you want to create?**

## 3. When was the extension updated?

Open its page in the Chrome Web Store and look for **Updated** under the details.

Flow now lives at **flow.google.com**, and its page looks different inside. A tool that only knows the old page finds no box and no button. When we counted 21 Flow extensions on December 31, 11 of them had no update in December. If yours is one of them, no setting will help.

## 4. May it touch the page?

Type `chrome://extensions` into the address bar, click **Details** on your extension and look at **Site access**. If it says **On click**, it only works after you have clicked its icon on that page. Allow the Flow address permanently.

## 5. Switch off the translation

Does Chrome translate Flow into your language? Then every button gets a new text, and a tool that looks for the word "Create" finds nothing. Click the translate icon in the address bar and choose the original language. Flow has many languages of its own. You can pick one in your Google account instead.

## 6. Is Flow's own agent switched on?

Google has built a helper into Flow. When it is on, your prompt goes to the **agent as a chat message** and not to the image model. It then answers with questions instead of pictures, and the extension waits for something that never comes. Here is [where to turn it off](/news/google-flow-agent-turn-off-60-second-videos.html).

## 7. Only one Flow extension at a time

Did you try three of them last month? If two tools type into the same box, both lose. Go to `chrome://extensions` and switch off all but one. You don't have to delete the others.

## 8. Is a limit reached?

There are two, and they have nothing to do with each other:

- **The extension's own limit.** Free versions often stop after 10, 30 or 50 prompts a day. The button then turns grey, or a small line says so.
- **Flow's limit.** Images cost 0 credits, but each model has a daily number. Videos need credits. [What it costs and when it resets](/guides/google-flow-credits-explained.html).

## Which one is it? A quick table

| What you see | Look at |
|---|---|
| Nothing happens at all | 1, 2, 3 |
| It worked yesterday, not today | 1, 3, 8 |
| The text appears in the box but is not sent | 3, 5 |
| Flow answers with a question instead of a picture | 6 |
| Two prompts end up in one box | 7 |
| It stops after exactly 10, 30 or 50 | 8 |
| It gets slower when you look at another tab | [Background work](/news/google-flow-work-in-background.html) |

## What ours does about it

We ran into all of these ourselves, so Auto Everything Flow takes care of several on its own:

- **After an update** it connects itself to the open Flow tab again.
- **Translated page?** It doesn't look for words on buttons, so it works in every language of Flow.
- **Flow's agent** is switched off for its jobs.
- **Flow refuses a prompt?** Your AI hears it within seconds, with the reason, instead of waiting for minutes.
- **Something else stops it?** A link opens our question page with the error already filled in. You only press send.

Try it with your own list: [Auto Everything Flow in the Chrome Web Store](https://chromewebstore.google.com/detail/auto-everything-flow-auto/pklocmmjbncflpkopogbfoimombnkbae?utm_source=autoeverythingflow.com&utm_medium=site&utm_campaign=news-not-working).
