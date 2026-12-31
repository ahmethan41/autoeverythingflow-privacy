---
title: How to Keep the Same Character in Every Google Flow Scene
description: Stop your hero changing face between shots. Build a reusable character in Google Flow, add a voice, and call it into any prompt with @. Tested step by step.
category: Prompt writing
published: 2026-12-15
updated: 2026-12-31
verified: 2026-12-15
related: google-flow-tutorial-for-beginners, how-to-write-veo-prompts-that-work, run-many-prompts-in-google-flow
image: /assets/img/guides/covers/keep-the-same-character-in-google-flow.webp
---
The most common complaint about AI video is that the main character looks like a different person in every shot. Google Flow has a built-in answer: **Characters**. You create a person once, with a face, an outfit and even a voice, and then call them into any prompt. We built a test character called Mira for this guide and put her into two very different scenes. Here is exactly how it works.

> **Quick answer:** in your project, click **Characters** in the top bar, then **New character**. Describe the person, generate a portrait (and optionally a full-body image), give them a name and a voice, and click **Done**. In any prompt, type **@** and the name, and Flow uses that character as a reference.

## Why characters change between shots

Each prompt in Flow is generated on its own. If you write "a woman with red hair" in one prompt and "a red-haired girl" in the next, the model makes two different people. Even the same words can give a different face each time. A saved character fixes this, because every prompt gets the same reference images instead of only a description.

## Step 1: Open Characters and start a new one

In a project, click the **Characters** icon in the bar at the top (the little standing figure). You will see two tiles: **New character** and **Create my avatar**. Click **New character**.

![Google Flow's New character page with six sample characters and a box that says Describe your character](/assets/img/guides/flow-new-character.webp "The New character page. You can start from a sample or from scratch.")

The page says "Build and reuse characters for consistent videos". You have three ways to start:

- **Pick a sample** such as The Professional or The Familiar, and edit it.
- **Describe your character** in the box and generate a portrait.
- **Upload** your own image, or use **Add from project** to reuse an image you already made.

Google's help page says a character needs at least one image and suggests one or two images that show what the character looks like.

## Step 2: Describe the person, then press Format

Write the details that must never change: age, hair, eyes, skin, clothes, one or two distinctive items. Our description:

```prompt
Mira, a 30-year-old woman with short curly red hair, freckles and green eyes, wearing a mustard yellow raincoat over a white t-shirt, friendly smile
```

Next to the box is a **Format** button. When we pressed it, Flow rewrote our short description into a full studio portrait prompt: centered, front-facing, head and shoulders, plain background, soft even light. That is exactly what a reference image should be: clear, neutral, and easy for the model to copy.

You can also choose the image model for the portrait. The menu showed Nano Banana 2 Lite, Nano Banana 2.1 and Nano Banana 3 (the default). We used Nano Banana 2 Lite, which showed 0 credits on our plan.

## Step 3: Add a body, a name and a voice

After the portrait is generated, the character page opens.

![Google Flow character editor: name Mira, a voice called Autonoe, optional character info, a full-body image, and Portrait and Body buttons](/assets/img/guides/flow-character-editor.webp "Our test character after adding a full-body image and a voice.")

- **Name:** click the pencil next to "Untitled character". This is the name you will type after @.
- **Create body:** under the image, click **Create body** and describe the outfit ("Full body, standing, mustard yellow raincoat over a white t-shirt, dark blue jeans, white sneakers"). Flow uses the portrait as the reference, so the face stays the same. Now the character has a **Portrait** and a **Body** image.
- **Select a voice:** opens a list of named voices with a short description each (for example "Female, bright, mid pitch"). You can type a sample line, describe the performance, then click **Add to character**.
- **Character info (optional):** a few words about personality. Flow notes that its Agent can use this to help write scenes with the character.
- **What do you want to change?** Type a fix ("make the raincoat slightly darker") to make a new version.

Click **Done** at the top right. The character now appears as a tile under Characters.

## Step 4: Use the character in a prompt with @

In the prompt box, type **@**. A picker opens with categories on the left: **All**, **Style**, **Images**, **Videos**, **Voices**, **Characters**, **Avatars** and **Uploads**, plus a project menu at the top so you can pick assets from other projects too. Choose your character and click **Add to prompt**.

![The @ picker in Google Flow showing the character Mira with her portrait, body image and voice, and an Add to prompt button](/assets/img/guides/flow-at-menu-character.webp "Typing @ opens this picker. The right side previews everything saved with the character.")

The name appears as a chip at the start of the prompt. Now describe only the scene, not the person:

![The Google Flow prompt box with a Mira character chip followed by the scene description](/assets/img/guides/flow-prompt-with-character.webp "Describe the scene. The character chip brings the face and outfit.")

```prompt
@Mira riding a bicycle through a rainy city street at night, neon reflections on wet asphalt, cinematic
```

```prompt
@Mira sitting in a cozy café by the window, holding a cup of coffee, warm afternoon light, cinematic
```

## The result

Here are the two images Flow made from those prompts, on Nano Banana 2 Lite with one result each. Same face, same curly red hair, same mustard raincoat, in completely different light and settings.

![Mira riding a bicycle on a rainy neon-lit city street at night](/assets/img/guides/mira-bike-scene.webp "Scene 1: night, rain, neon.")

![Mira sitting by a café window holding a cup of coffee in warm afternoon light](/assets/img/guides/mira-cafe-scene.webp "Scene 2: daytime café. The face and outfit carry over.")

Two images are not a scientific test, and results vary from prompt to prompt. But this is the difference a saved character makes compared with describing the person again every time.

:::cta
**Need the same character in 20 scenes?** Instead of adding them with @ before every prompt, paste all the scenes into Auto Everything Flow and give the character's name once. The extension attaches the character's reference image before each prompt and sends them to Flow one after another.
:::

## Several characters, each in their own scenes

In Flow you add every character with **@**, prompt by prompt. If you have connected Claude, Codex or Antigravity to our extension, one message is enough:

```prompt
Three scenes with my characters: 1. Mia swims in the sea, 2. Ali reads under a tree, 3. Mia and Ali play chess.
```

Scene 1 gets only Mia's photo, scene 2 only Ali's, scene 3 both. You add a photo and a name for each character once in the side panel, up to 24 of them. One picture can have up to five characters, one video up to three. This works from version 10.3 of the extension on; the steps are in [Give your AI your characters](/ai-connection.html#character).

![Two characters in three scenes: a blue robot waters tulips, a man in a yellow raincoat reads a map at a train station, and both stand under one umbrella on a rainy street at night](/assets/img/google-flow-two-characters-three-scenes.webp "Our test on 30 December 2026: one picture of each character, three scenes in one message. The man is AI-made, the robot is our own drawing.")

## Using characters in videos

Characters work in video prompts too. A few things we noticed and that Google's help pages say:

- **Use Ingredients mode.** In the video settings, choose **Ingredients**. When we switched to **Frames**, the character chip in our prompt turned grey. Frames mode is built around a start and end image instead.
- **Voices need ingredients.** Google says voice references only work in video generations that use ingredients.
- **Check the credit line.** Videos cost credits. In our account a 4-second 720p Omni 1.2 Flash video showed 12 credits; Veo 3.1 Lite showed 10 credits.
- **Your own face:** **Create my avatar** builds a character of you (it starts on a computer and finishes on your phone by scanning a QR code). You then type **@me**. Google says avatars are not available in the EEA, the UK and Switzerland.

## Tips for rock-solid consistency

1. **Keep the reference images plain.** Neutral background, even light, the whole face visible. The Format button does this for you.
2. **Add a full-body image** if clothes matter. A portrait alone tells the model nothing about shoes or trousers.
3. **Do not redescribe the person in the scene prompt.** "@Mira with long blonde hair" fights the reference. Describe the place, action, light and camera instead.
4. **Give each character one signature item,** like Mira's mustard raincoat. It makes mistakes easy to spot.
5. **One character per main person.** For two people in a scene, save both and add both chips.
6. **Fix it in the character, not in every prompt.** If something is off, open the character, type the change in **What do you want to change?**, and every future prompt benefits.

If you are making a long series with the same character, our guide on [running many prompts](/guides/run-many-prompts-in-google-flow.html) shows how to plan the list.

## Common questions

### How many images does a Flow character need?

Google's help page says at least one, and suggests one or two that show the character's appearance. In our test, one portrait plus one full-body image worked well.

### Can I use a character from another project?

The @ picker has a project menu at the top, so you can browse assets from your other projects.

### Can I make a character from a photo of a real person?

You can upload images, but Google blocks generating videos of prominent people, and editing uploaded videos of identifiable minors is not supported anywhere. Only use photos you have the right to use. For yourself, use **Create my avatar** where it is available.
