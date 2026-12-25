---
title: Claude Wrote a Children's Picture Book and Drew Every Page in Google Flow
description: One owl, eight pages, the same face and scarf on every page, 0 credits. How Claude made a picture book in Google Flow, with every prompt to copy.
published: 2026-12-25
updated: 2026-12-25
tested: 2026-12-25
tag: Hands-on
image: /assets/img/news/claude-picture-book-cover.webp
image_alt: Watercolor picture of a small owl with a yellow scarf, with the words Claude made this picture book
time: 13:00
related: 15-things-to-tell-claude-in-google-flow, claude-instead-of-google-flow-agent-7-reasons, keep-the-same-character-in-google-flow
---
Meet **Pip**. He is a very small owl with a big problem: he is afraid of the dark.

Pip didn't exist this morning. For this test, Claude invented him, wrote a short bedtime story, and made all eight pictures in **Google Flow**. Nobody typed a prompt into Flow.

*Full disclosure: Claude reached Flow through Auto Everything Flow, the Chrome extension we make. The pictures below are the first results.*

> **In short:** Claude made page 1, then used that picture as the **reference** for the other pages. That is why Pip keeps his face and his yellow scarf. The pictures cost **0 credits** on our Flow plan.

## The book: Pip and the Big Dark

![A small brown owl with a yellow scarf on a branch at sunset, looking at a dark cloud](/assets/img/news/pip-book/page-1.webp)

**1.** Pip was a very small owl with one big problem. Every evening, when the sun went down, the Big Dark came.

![Pip in bed under a patchwork blanket, only his eyes and beak showing](/assets/img/news/pip-book/page-2.webp)

**2.** So every night Pip hid under his blanket and waited. Owls are supposed to love the night. Pip did not.

![Pip opens the door of his tree house and sees a glowing firefly](/assets/img/news/pip-book/page-3.webp)

**3.** Knock, knock. Outside stood the smallest light Pip had ever seen. “I'm lost,” said the firefly. “Will you walk with me?”

![Pip walks along a mossy branch behind the firefly, with glowing mushrooms below](/assets/img/news/pip-book/page-4.webp)

**4.** Pip took one step into the dark. Then another. The dark did nothing at all.

![Pip and the firefly watch a hedgehog family sleeping under big leaves](/assets/img/news/pip-book/page-5.webp)

**5.** Under the leaves, a hedgehog family was fast asleep. “Shh,” whispered Pip. “The dark is their blanket.”

![Pip flies over the trees in front of a full moon, with the firefly beside him](/assets/img/news/pip-book/page-6.webp)

**6.** Then Pip looked up, and forgot to be afraid. He opened his wings, and the whole sky was waiting.

![Pip holds a lantern and looks at a small rabbit in the night forest](/assets/img/news/pip-book/page-7.webp)

**7.** On the way home they met a little rabbit who was crying. “Don't worry,” said Pip. “I know the dark. I'll show you the way.”

![Pip sleeps on his branch at a pink sunrise, with the firefly on his scarf](/assets/img/news/pip-book/page-8.webp)

**8.** In the morning Pip fell asleep on his branch. He could hardly wait for the night.

## How the owl stays the same owl

This is usually the hard part. Ask for eight owls and you get eight different owls.

The trick is the order. Claude first made **one** picture. When it was finished, Claude sent the other pages as a second job and told the extension to attach picture 1 to every prompt. Flow then sees Pip each time and draws him again in a new place.

You can ask for exactly that:

```prompt
Write a short bedtime story about a little animal who is afraid of something. 8 pages, one or two short sentences per page. Make the picture for page 1 in Google Flow first, 16:9, soft watercolor style. When it is finished, use it as the reference for the other 7 pages so the animal looks the same on every page.
```

If you want to use the same hero in many projects, save it as a character in Flow. Our [character guide](/guides/keep-the-same-character-in-google-flow.html) shows how.

## The prompts, page by page

Every prompt starts with the same style words. That keeps the look of the whole book together.

**Page 1**, sent on its own:

```prompt
Children's picture book illustration, soft watercolor and pencil on textured paper: Pip, a tiny round brown owl with big amber eyes and a mustard yellow knitted scarf, sits on a branch at sunset and looks nervously at the first dark cloud of night, warm orange sky, small wooden house in the tree behind him, no text
```

**Pages 2 to 8**, sent together with picture 1 attached:

```prompt
Children's picture book illustration, soft watercolor and pencil on textured paper: the same tiny owl Pip in his mustard yellow scarf hides under a patchwork blanket in his wooden tree house at night, only his big amber eyes peeking out, blue shadows, a small round window with a starless dark sky, no text

Children's picture book illustration, soft watercolor and pencil on textured paper: the same tiny owl Pip in his mustard yellow scarf opens his round wooden door and finds one tiny glowing firefly knocking, warm golden light on his surprised face, deep blue night forest, no text

Children's picture book illustration, soft watercolor and pencil on textured paper: the same tiny owl Pip in his mustard yellow scarf walks on a mossy branch following the glowing firefly into the dark blue forest, mushrooms glowing faintly below, no text

Children's picture book illustration, soft watercolor and pencil on textured paper: the same tiny owl Pip in his mustard yellow scarf and the firefly look at a sleeping hedgehog family curled up under big leaves in the moonlight, peaceful blue night, no text

Children's picture book illustration, soft watercolor and pencil on textured paper: the same tiny owl Pip in his mustard yellow scarf flies for the first time above the dark treetops, wings wide open, the firefly beside him, huge full moon and thousands of stars, joyful, no text

Children's picture book illustration, soft watercolor and pencil on textured paper: the same tiny owl Pip in his mustard yellow scarf holds a small lantern full of firefly light and shows the way to a lost little rabbit in the night forest, no text

Children's picture book illustration, soft watercolor and pencil on textured paper: the same tiny owl Pip in his mustard yellow scarf sleeps happily on his branch at pink sunrise, the firefly resting on the scarf, small wooden house behind him, no text
```

## Turn it into a real book

- **Save the pages in order.** Ask Claude: *"Download the pages into a folder called Pip, numbered in the order of the story."*
- **Put the text on later.** We asked for pictures without text and wrote the sentences below them. Words inside a picture can't be corrected.
- **Make it personal.** Swap the owl for your child's favorite animal, or change the fear: the first day at school, the dentist, a new baby.
- **Animate one page.** You can turn a page into a short clip. Videos cost credits in Flow, so ask Claude for the price first.

## What went less smoothly

- **Small things don't always match.** For page 2 we asked for a window without stars and got a few stars. The moon is a thin crescent on page 5 and full on page 6. Nobody has complained yet, but a five-year-old will.
- **It wasn't fast.** Sending pages 2 to 8 took about 14 minutes, because the same computer was exporting a video at the time. The extension works through a normal browser tab, so a busy computer slows it down.
- **Claude drew without seeing the results.** The extension has a switch that lets your AI look at finished pictures. It was off here, so the pictures were checked afterwards. All eight are first tries, and we kept all eight.

## Try it with your own story

You need Chrome on a computer, a Google Flow account, the free extension and Claude (any plan, even the free one). The [setup page](/ai-connection.html) shows each step. Free accounts get **3 AI jobs**, and a book like this one takes two: page 1, then the rest.

:::cta
**Bedtime is in two hours?** Connect Claude, copy the request above and change the animal. No code, no prompt writing.
:::

## Sources

- Our own test in a Google Flow account (Pro plan) with Claude and Auto Everything Flow, December 25, 2026
- Google Help: [Google Flow models and supported features](https://support.google.com/flow/answer/16352836)
- Auto Everything Flow: [AI connection setup and limits](/ai-connection.html)
