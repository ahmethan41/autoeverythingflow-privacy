---
title: Google Flow Batch Image Generator: From Script to 100 Scenes
description: Turn a script into 100 matching Google Flow scenes: split it into numbered scenes, lock a style, write one prompt per scene, run the batch and fix the failures.
published: 2026-12-27
updated: 2026-12-27
checked: 2026-12-27
tag: How-to
image: /assets/img/news/google-flow-batch-image-generator-script-to-100-scenes-cover.webp
image_alt: News cover with the words Script to scenes, from one script to 100, next to a script page turning into a film strip
time: 09:15
related: run-many-prompts-in-google-flow, generate-100-images-google-flow-without-copy-pasting, keep-the-same-character-in-google-flow
---
A script is a list of moments. A video needs a picture for every one of them. Turning a 1,500-word script into 100 matching scenes in Google Flow is very doable, but only if you treat it as a production pipeline rather than a creative free-for-all. This guide takes you from finished script to 100 generated scenes, step by step.

:::cta
**Step 4 without the clicking.** Paste all scene prompts into our free Chrome extension and it sends the batch to Flow for you.
:::

## Step 1: Break the script into scenes

*Full disclosure: we make Auto Everything Flow, a Chrome extension for Google Flow that is mentioned below. It is not a Google product. We explain how to do each step by hand first.*

Read the script and mark a new scene each time the picture should change: a new place, a new action, a new character or a new idea. A useful rule is one scene for every one or two sentences of narration. For a 10-minute video, 100 scenes gives you a new visual roughly every six seconds, which keeps viewers watching.

Put the scenes in a numbered list, from 001 to 100, with the narration line next to each number. You can ask an AI assistant to do this split for you and then adjust it.

## Step 2: Build a style bible

Before writing any prompts, decide what the whole video looks like. Write it down in three or four lines:

- **Medium and style:** for example “cinematic photo”, “watercolor illustration” or “3D animated film”.
- **Color and light:** “warm golden hour, muted greens” or “cold blue night, neon accents”.
- **Camera:** “35mm lens, eye level, shallow depth of field”.
- **Aspect ratio:** 16:9 for regular YouTube, 9:16 for Shorts and Reels.

This style block goes at the end of every single prompt. It is the main reason 100 AI images look like one film instead of 100 random pictures.

## Step 3: Turn each scene into a prompt

For each numbered scene, write one prompt with a clear subject, setting and action, followed by the style block. Compare:

- **Weak:** “Ancient Rome.”
- **Strong:** “A crowded Roman market at dawn, a baker handing bread to a child, stone columns in the background” plus your style block.

If a main character appears in many scenes, describe them the same way every time, or better, use a reference image. Nano Banana 3 in Flow accepts up to 14 reference images to keep characters, products and styles aligned.

## Step 4: Generate the batch

By hand, you would paste and generate each of the 100 prompts in turn. A batch tool does the submitting for you:

1. Open a fresh Flow project and set the image model, aspect ratio and outputs per prompt.
2. Paste your 100 numbered prompts into a bulk prompt tool. Our own extension, [Auto Everything Flow](https://chromewebstore.google.com/detail/pklocmmjbncflpkopogbfoimombnkbae), for example, takes prompts one per line and submits them to Flow in order.
3. Run a test with the first 5 to 10 prompts.
4. If the look is right, run the rest.

You can also hand the whole script to an AI assistant connected to Flow through MCP and ask it to split, prompt and generate in one go.

## Step 5: Quality control

When the batch finishes, review the grid against your scene list. Look for three common problems: the character’s face or clothes drifting, text or hands rendered badly, and scenes that ignore the action. Rerun only the failures with a sharper prompt. Flow’s image editor can also fix small problems in place: you can select an object and describe a change, and batch edits work on up to 5 images at a time.

## Step 6: Organize for the edit

Move the final 100 images into a collection, download the collection or the whole project, and keep the 001 to 100 numbering in the file names. From here you can animate each image into a short clip or use the stills with slow zooms in your editor.

## Conclusion

A Google Flow batch image generator workflow is simple once it is structured: split the script into numbered scenes, lock a style bible, write one concrete prompt per scene, run the batch with a bulk tool, fix the failures and download in order. The script decides the story, and the pipeline makes sure all 100 scenes tell it in one consistent look.
