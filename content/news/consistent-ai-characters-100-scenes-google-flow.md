---
title: How to Make Consistent AI Characters Across 100 Scenes in Google Flow
description: Keep one character looking the same across 100 Google Flow scenes: design them first, use reference images, lock the description and catch drift early.
published: 2026-12-27
updated: 2026-12-27
checked: 2026-12-27
tag: How-to
image: /assets/img/news/consistent-ai-characters-100-scenes-google-flow-cover.webp
image_alt: News cover with the words Same character, across 100 scenes, next to six frames of the same child in a yellow raincoat in different places
time: 09:00
related: keep-the-same-character-in-google-flow, consistent-product-photos-nano-banana-google-flow, nano-banana-3-prompts-tested-google-flow
---
The fastest way to break an AI video is a character who changes face, hair or clothes from one scene to the next. Viewers notice immediately, and the story falls apart. Keeping one character steady across 100 scenes in Google Flow is very achievable today, thanks to reference images and a disciplined workflow. Here is how to do it.

:::cta
**Attach the same photo 100 times?** Save it once in our free Chrome extension and it goes into every prompt you send.
:::

## Why characters drift

*Full disclosure: we make Auto Everything Flow, a Chrome extension for Google Flow that is mentioned below. It is not a Google product. We explain how to do each step by hand first.*

An image model does not remember your character between prompts unless you give it something to hold on to. If scene 1 says “a young woman with red hair” and scene 40 says “the woman”, the model fills the gaps differently each time. Consistency comes from two things: a fixed visual reference and a fixed written description.

## Step 1: Design the character first

Before you touch your scene list, create the character on their own. Generate a few clean portraits on a plain background with a detailed prompt:

- **Face and age:** “woman in her late 20s, round face, freckles, green eyes”.
- **Hair:** “shoulder-length copper-red hair with a fringe”.
- **Outfit:** “mustard yellow raincoat, navy scarf, brown boots”.
- **Style:** the same style block you will use for the whole video.

Pick the best result. Then generate the same character in two or three more views, such as a side profile and a full-body shot. These become your reference sheet.

## Step 2: Use reference images in every scene

Nano Banana 3, added to Flow in December 2026, supports multi-turn consistency and up to 14 reference images to keep characters, products and styles aligned across shots. Add your character’s reference images to each generation. If a scene has two characters, add references for both and say clearly who is who.

## Step 3: Lock the written description

Even with references, repeat the same short description in every prompt, word for word. Put it in a fixed spot, for example right after the action:

“Mira (late 20s, copper-red fringe, mustard yellow raincoat) walks across a rainy tram stop at night” plus your style block.

Do not paraphrase between scenes. “Yellow coat” in one prompt and “golden jacket” in another invites drift.

## Step 4: Generate the 100 scenes in batches

With the character locked, generate the scenes in batches of 10 to 20 so you can catch problems early. By hand, that means pasting each prompt with the references attached and generating one scene at a time. A bulk prompt tool such as our own extension, [Auto Everything Flow](https://chromewebstore.google.com/detail/pklocmmjbncflpkopogbfoimombnkbae), helps here: it includes character image automation, where you add a photo of your character in the side panel so it is included with your prompts, along with bulk prompt submission. An AI assistant connected through MCP can also reuse the same character across every scene for you.

## Step 5: Catch and fix drift

After each batch, review the faces and outfits side by side. When a scene drifts:

- **Rerun it** with the reference images and the exact description.
- **Simplify the scene.** Crowds, extreme angles and tiny faces make consistency harder.
- **Fix it in the editor.** Flow’s image editor lets you select an area and describe a change, such as restoring the right coat color, and batch edits work on up to 5 images at a time.

## Step 6: Keep consistency into video

When you animate scenes, start each clip from your approved, consistent images rather than from text alone. Frames to Video and Ingredients to Video both start from images, so the character stays recognizable in motion. Keep movements small, because big turns and fast action are where faces tend to change.

## Quick checklist

- A reference sheet with 3 to 4 views of the character.
- One fixed description, repeated word for word.
- One fixed style block for the whole project.
- Batches of 10 to 20 with a review after each.
- Video clips made from approved images, not new text prompts.

## Conclusion

Consistent characters in Google Flow come from preparation, not luck. Design the character first, feed the same reference images and the same description into every scene, generate in small batches and fix drift as soon as you see it. Do that, and your character will look like the same person in scene 100 as in scene 1.
