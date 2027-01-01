---
title: Can Claude Make Images and Videos? Before and After Google Flow
accent: Before and After
description: By itself, Claude draws only in code. Connected to Google Flow, it makes photo-like pictures and clips. Four requests, done both ways: move the line and compare.
lead: Alone, Claude draws only in code. Connected to Google Flow through our free extension, it makes pictures that look like photos, and video clips. Same four requests, both ways. Move the line.
published: 2027-01-01
updated: 2027-01-01
tested: 2027-01-01
tag: Tested
time: 21:30
image: /assets/img/news/can-claude-make-images-and-videos-cover.webp
image_alt: News cover with the words Can Claude draw this, and a fox whose left half is a flat drawing and whose right half looks like a photo
layout: feature
hero: hero-can-claude
more: See who won#the-same-four-requests-side-by-side
ticks: 3 AI jobs to try | No card | Every Claude plan
jump: The short answer#the-short-answer | Side by side#the-same-four-requests-side-by-side | And videos?#and-videos | How to connect it#how-to-give-claude-real-pictures | Questions#questions-people-ask
related: connect-google-flow-to-claude, claude-makes-a-picture-book-google-flow, 15-things-to-tell-claude-in-google-flow
---
## The short answer

> **Photos and video clips: no, not by itself.** Anthropic's own help page says that Claude doesn't generate photos or illustrations the way image tools do. What it can do alone is **draw in code**. For anything that should look like a photo, it needs a picture tool next to it. Ours is Google Flow, and a small Chrome extension joins the two.

*Full disclosure: we make that extension, Auto Everything Flow. It is not a Google or Anthropic product. Everything below is our own test, including the round that Flow lost.*

## The same four requests, side by side

On the left, Claude Opus 5.6 drew the scene by itself, in code. On the right, Claude wrote a prompt and ordered the picture in Google Flow, made by the model Nano Banana 3. Claude drew its version in the same layout as the Flow picture, so that you can compare the two at the top of this page.

:::include rounds-can-claude

Three rounds for Google Flow, one for Claude alone. So the honest answer is not "always connect it". It depends on what you need.

## What Claude draws well without any help

- **Diagrams and charts.** Ask for a timeline, a family tree, a bar chart from your numbers.
- **Icons and simple logos.** Sharp at any size, because they are shapes, not pixels.
- **Simple scenes in one flat style.** Good for a worksheet or a slide.

Our whole fox is a text file of 10 kilobytes. You can [open it](/assets/img/news/can-claude/fox-claude.svg), and with a right click and **View page source** you can read how it is made.

What does not work that way: photos, faces, product shots, painted or cinematic looks, and film.

## And videos?

Alone, Claude can make shapes move on a web page. It can't film a baker. With Google Flow connected, it can order one. This is a real clip that Claude had Flow make on December 23:

:::include clip-baker

What clips cost in Flow, with the model Omni 1.2 Flash:

| Length | 360p | 720p |
|---|---|---|
| 3 seconds | 3 credits | 9 credits |
| 5 seconds | 5 credits | 15 credits |
| 8 seconds | 8 credits | 24 credits |

Pictures cost 0 credits. So make the pictures first, choose the best one, and turn only that one into a clip:

```prompt
Make 4 versions of this picture in Google Flow, 16:9: a baker lifts a tray of croissants out of a brick oven, morning light. When I have chosen one, turn it into a 5-second video with a slow push-in. Tell me the credits first and wait for my OK.
```

## How to give Claude real pictures

It takes three steps, once: add the free extension to Chrome, press **Add to Claude**, approve with a code from your email. Every Claude plan can do it, even the free one. Here is [every step with pictures](/news/connect-google-flow-to-claude.html).

:::cta
**Let Claude draw with Google Flow.** Add our free extension, press **Add to Claude** and ask for your own fox. The first 3 AI jobs are free.
:::

Then start with something like this:

```prompt
Use Nano Banana 3 in Google Flow and make one 16:9 picture: a red fox in a yellow raincoat drinks coffee in a Paris café on a rainy evening, like a photo.
```

## Which one for which job?

| You need | Take |
|---|---|
| A diagram, a chart, an icon | Claude alone |
| One quick picture for fun | The Gemini or the ChatGPT app. Both make pictures right in the chat |
| 10, 50 or 100 pictures in one style | Claude + Google Flow |
| The same character in every scene | Claude + Google Flow |
| A clip from a picture | Claude + Google Flow |
| All files in one folder, numbered | Claude + Google Flow |

## Questions people ask

### Can Claude make pictures for free?

Yes, with limits. A free Claude account can add one connection like this, our extension gives you 3 AI jobs to try, and pictures in Google Flow cost 0 credits. Flow has a daily limit for pictures. After the 3 jobs, Pro costs $5.99 a month.

### Can Claude use Nano Banana?

Not by itself, because Nano Banana is Google's model. Through Google Flow it can. On January 1 Flow offered Nano Banana 2 Lite, 2.1 and 3. Just name the one you want in your request.

### Can Claude see what it made?

Yes, as small previews, while **Let my AI see the results** is on in the extension. Then you can say "the third one is too dark, make it again". You can turn that switch off at any time.

### Will Claude get its own picture model?

We don't know of any announcement. On January 1, 2027, the help page still said no.
