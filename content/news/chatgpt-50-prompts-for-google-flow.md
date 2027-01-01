---
title: Ask ChatGPT for 50 Prompts That Google Flow Can Use Right Away
description: We asked ChatGPT twice for 50 Google Flow prompts. Once we got 115 lines to clean up, once 50 ready ones. Copy the request that works, for images, videos and stories.
published: 2027-01-01
updated: 2027-01-01
checked: 2027-01-01
tag: Prompts
image: /assets/img/news/chatgpt-50-prompts-for-google-flow-cover.webp
image_alt: News cover with the words 50 prompts. No cleanup, paper strips running out of a chat bubble into a machine
time: 17:00
related: run-many-prompts-in-google-flow, how-to-write-veo-prompts-that-work, google-flow-claude-code-images-from-terminal
---
ChatGPT writes fifty picture ideas in about a minute. Then the work begins: delete the headings, remove the numbers, cut the tips at the end. We wanted to know how to ask so that **nothing** has to be cleaned up.

*We ran both tests on January 1, 2027, in Codex, the part of the ChatGPT app for computers. Full disclosure: we make Auto Everything Flow, the Chrome extension we use at the end.*

> **In short:** ask for **one prompt per line, in one code block**, without numbers, headings or empty lines, and tell ChatGPT to describe the person and the style **again in every line**. We got exactly 50 lines and could use all 50. The ready request is below.

:::cta
**And then 50 times copy and paste?** No. Our free Chrome extension takes the whole list and sends one line after another to Google Flow.
:::

## The same wish, asked twice

First we asked the way most people ask: "Write 50 image prompts for Google Flow about a small coffee shop." Then with the rules below.

| | Plain question | With the rules |
|---|---|---|
| Lines in the answer | 115 | 50 |
| Lines that are really prompts | 50 | 50 |
| Headings, titles, notes, dividers | 65 | 0 |
| Same person in every picture | Not asked, not there | In all 50, in the same words |
| Ready to paste | No | Yes |

The prompts themselves were good both times. But look at the first ten lines of the first answer: a heading, two notes, another heading, three titles and **three prompts**. Whoever pastes that into a tool with 10 free prompts a day gets three pictures of a coffee shop and seven surprises.

![Left the plain answer with headings and titles between the prompts, right the clean list with one prompt per line](/assets/img/news/chatgpt-prompts-messy-vs-clean.webp "Left: the beginning of the first answer. Right: the beginning of the second. Long lines are cut in this picture only.")

## The request to copy

Change only the topic in the first line:

```prompt
Write 50 image prompts for Google Flow about this topic: a small coffee shop, from opening at dawn to closing at night, with the same barista in every picture.

Rules:
- 50 lines, one prompt per line, all inside one code block.
- No numbers, no bullets, no quotation marks, no headings, no empty lines.
- Every line must work on its own. Describe the main person and the style again in each line, in the same words. Never write "same as before".
- 25 to 45 words per line: who, what happens, where, light, camera, style.
- No real people, no brands, no film characters.
- End every line with: no text in the picture.
```

This is how the first line came back:

```prompt
A barista with brown skin, short black curls and a moss green apron unlocks a small coffee shop on a quiet cobblestone street, pale dawn light, wide exterior shot, cinematic watercolor illustration, no text in the picture.
```

We tried it a second time with another topic, a carpenter who builds a wooden chair, and asked for 30. We got 30 clean lines again.

## Why each rule is there

- **One line, one prompt.** Flow makes one picture per prompt. And every tool that sends lists uses the line break as the border.
- **In one code block.** Then there is a copy button, and it copies the list only, not the friendly sentences around it.
- **Describe the person again.** Flow reads each prompt alone. It doesn't know who was in the last one. "She smiles" gives you a new woman every time.
- **No real people, no brands.** Flow often refuses them, and then a picture is missing in the middle of your story. [What to do if it happens](/guides/google-flow-prompt-blocked-policy.html).
- **No text in the picture.** Otherwise shop signs and menus appear with invented words.
- **25 to 45 words.** Shorter ones leave too much to chance. In much longer ones, some details tend to get lost.

## Three variations

**For video clips**

```prompt
Write 20 video prompts for Google Flow about [TOPIC]. One prompt per line, all in one code block, no numbers, no headings, no empty lines. Each line: the same main character described in the same words, ONE movement, one camera movement, the light, the sound. Nothing that needs more than 8 seconds.
```

**For a story in the right order**

```prompt
Turn this story into 30 picture scenes for Google Flow. One scene per line, in the order of the story, all in one code block, no numbers, no headings. Describe the main character and the drawing style in every line in the same words. Here is the story: [PASTE YOUR STORY]
```

**For a shop**

```prompt
Write 25 product picture prompts for Google Flow for this product: [PRODUCT, COLOUR, MATERIAL]. One per line, in one code block, no numbers, no headings. Same product description in every line, but a different place, a different light and a different angle each time. No text, no logos, no people.
```

Nothing in these rules is special to ChatGPT. You can give them to Claude or Gemini as well.

## Check the list in 20 seconds

1. **Count.** Did you really get 50? If some are missing, write "continue, same rules, lines 41 to 50".
2. **Read line 1, line 25 and line 50.** Is the person still described the same way?
3. **Look for "same", "previous" and "as before".** Flow can't know what is meant.
4. **Try the first two** before you send the rest. If you don't like the style, change one word and ask for the list again.

## Now send them

By hand: copy a line, paste it, send it, wait, fifty times. Or you paste the whole list into the side panel of an extension and press Start.

In ours, **one line is one prompt**, so the list above fits without a single change. On the free plan, 10 go out every 24 hours. So start with your best 10. With Pro ($5.99 a month) the whole list runs in one go.

If you don't want to copy at all: connect your AI with Flow. Then ChatGPT (through Codex), Claude or Gemini (through Antigravity) writes the list **and** sends it. [That is how it works](/ai-connection.html).

The extension is here: [Auto Everything Flow in the Chrome Web Store](https://chromewebstore.google.com/detail/auto-everything-flow-auto/pklocmmjbncflpkopogbfoimombnkbae?utm_source=autoeverythingflow.com&utm_medium=site&utm_campaign=news-50-prompts).
