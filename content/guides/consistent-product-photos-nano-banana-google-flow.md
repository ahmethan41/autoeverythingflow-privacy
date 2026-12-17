---
title: Consistent Product Photos with Nano Banana in Google Flow (Tested)
description: Make one clean product shot in Google Flow, then reuse it as a reference so the same product appears in every scene. Real Nano Banana 3 results and prompts.
category: Prompt writing
published: 2026-12-17
updated: 2026-12-17
verified: 2026-12-16
related: keep-the-same-character-in-google-flow, how-to-write-veo-prompts-that-work, google-flow-credits-explained
image: /assets/img/guides/covers/consistent-product-photos-nano-banana-google-flow.webp
---
Product photos only work if the product looks the same in every picture. If the label, the lid or the shape changes from one image to the next, the set looks fake. Google Flow can keep a product consistent if you give it a **reference image** instead of only a description. We tested this with a made-up candle brand, NOVA, using Nano Banana 3 at 0 credits. Here is the workflow and what we saw.

> **Quick answer:** first generate one clean studio shot of the product on a plain background. Then, for every new scene, type **@** in the prompt box, pick that studio shot and click **Add to prompt**, and describe only the new setting. End the prompt with "keep the product and label exactly the same".

## What you need

- A Google Flow project. Images cost **0 credits** in Flow, but each model has a daily limit (Nano Banana 3 at 1K: 20 a day without a plan, 150 on Plus and Pro). See our [credits guide](/guides/google-flow-credits-explained.html) for all limits.
- A short, specific description of your product: material, color, lid or cap, label text, label color.
- If you sell a real product, a good photo of it. You can upload it with **Upload media** in the @ picker and use it as the reference instead of a generated one.

## Step 1: Make one clean studio shot

The reference image should show the product clearly and nothing else: plain background, soft even light, the label facing the camera. This is the "master" image that every later scene copies.

On the Flow home page we used the **Create Image** quick flow, set the ratio to 1:1 and wrote:

```prompt
Product photo of an amber glass candle jar with a matte black lid and a simple cream label that reads "NOVA", on a seamless off-white background, soft studio lighting, gentle shadow, centered, e-commerce style
```

Flow created a new project called "Create Image" and made two versions. We picked the one we liked best as our master shot.

![A studio product photo of an amber glass candle jar with a black lid and a cream NOVA label on an off-white background](/assets/img/guides/nova-studio-shot.webp "Our master shot, made with the Create Image quick flow. This is the reference for every other scene.")

> Tip: if you start from the home page, the **Flow Agent** toggle may be on and Flow may decide some settings for you. Inside the project you can switch the agent off and choose everything yourself.

## Step 2: Choose the model and the shape

Inside the project, open the settings chip next to the prompt box. For product work we used:

- **Image**, not Video.
- **Nano Banana 3**. It also lets you choose **1k** or **2k** and a **Thinking level** (Low, Medium, High). We left Medium.
- An aspect ratio that fits where the photo will go. Flow offers 14 shapes for images, from 8:1 "Wide banner" to 1:8 "Skyscraper". For shop and social posts, **1:1 Profile** and **4:5 Social** are the useful ones; **9:16 Stories** for stories and Reels covers.

The panel showed **"Generating will use 0 credits"** for every setting we tried.

![Google Flow image settings with Nano Banana 3, 1k or 2k, thinking level and the list of 14 aspect ratios](/assets/img/guides/flow-nano-banana-3-settings.webp "Nano Banana 3 settings. We used 4:5 Social and 1k for the lifestyle scenes.")

## Step 3: Add the product as a reference with @

Click in the prompt box and type **@**. A picker opens with your project's images, videos, characters and uploads. Click the master shot, check the preview on the right, and click **Add to prompt**.

![The Google Flow @ picker listing two amber candle jar images, with a large preview and an Add to prompt button](/assets/img/guides/flow-at-picker-product.webp "The @ picker. Pick the master shot and press Add to prompt.")

The image now shows as a thumbnail and a chip at the start of your prompt. Write the rest of the prompt after the chip: the new setting, the light, the mood. Finish with an instruction to keep the product unchanged.

![The Google Flow prompt box with the candle jar image attached and a prompt describing a bedside scene](/assets/img/guides/flow-prompt-with-product-reference.webp "The reference image is attached; the text only describes the new scene.")

Our two scene prompts (after the reference chip):

```prompt
the same candle jar on a light oak bedside table next to an open book and a linen throw, warm evening lamp light, candle lit with a soft flame, cozy lifestyle product photo, keep the jar, lid and NOVA label exactly the same
```

```prompt
the same candle jar on a white marble bathroom tray with eucalyptus sprigs and a rolled white towel, bright soft morning daylight from a window, clean spa mood, lifestyle product photo, keep the jar, lid and NOVA label exactly the same
```

> Flow's **Clear prompt on submit** setting is on by default, so the reference chip disappears after you send. Add the reference again with @ for the next scene.

## The result

Both scenes kept the same jar, the same black lid and the same cream NOVA label as the master shot, in completely different settings and light.

![The NOVA candle jar lit on a wooden bedside table next to an open book in warm lamp light](/assets/img/guides/nova-bedside-with-reference.webp "Scene 1, with the reference: bedside, evening light.")

![The NOVA candle jar on a white marble tray with eucalyptus and a rolled towel by a bright window](/assets/img/guides/nova-bathroom-with-reference.webp "Scene 2, with the reference: bathroom, morning light.")

## Does the reference really matter? Our side-by-side

To check, we sent the bedside prompt again **without** the reference image, describing the jar in words instead ("amber glass candle jar with a matte black lid and a cream label that reads NOVA").

![The same bedside scene made without a reference: the NOVA lettering is larger and bolder](/assets/img/guides/nova-bedside-no-reference.webp "The same scene without the reference. Compare the label with the master shot.")

The difference was smaller than you might expect, because our product is simple and our description was detailed. But it was there: without the reference, the **NOVA lettering came out larger and in a different style**, and the label proportions changed. With the reference, the label matched the master shot. For a real brand, a different logo or font is exactly the kind of change customers notice. The more detailed your product (a printed logo, small text, a special bottle shape), the more the reference matters.

Results vary from prompt to prompt, so always compare each new image with the master shot before you use it.

## Tips for a consistent product set

- **Keep one master shot** and always reference that same image, not the latest scene. Copying a copy lets small changes add up.
- **Describe only what changes.** Setting, props, light and camera angle go in the prompt; the product itself comes from the reference.
- **Say what must stay the same.** End with "keep the product, cap and label exactly the same".
- **Keep label text short.** Short words like NOVA came out clean. Long ingredient lists or small print are where image models still make mistakes.
- **Fix small errors with Edit.** Open an image and click **Edit**: you can describe a change in "What do you want to change?", use **Select** to pick an area, or **Crop**.
- **Make variations cheaply.** Use x2–x4 outputs per prompt and keep the best one. Images are 0 credits; only the daily limit counts.
- **Use a real photo for a real product.** If you sell an actual item, upload a clean photo and use it as the reference. Check the result carefully before using it in an ad, and don't show features the product doesn't have.

:::cta
**Need 20 scenes, not 2?** Write one line per scene and send the whole list with Auto Everything Flow. It sends the prompts to Flow one after another, and all the results can be downloaded into one folder when they are done.
:::

## Turn a product photo into a video

Once you have a scene you like, open it and click **Animate** to use it as the first frame of a video. Video does cost credits; our [credits guide](/guides/google-flow-credits-explained.html) shows the prices, and our [Veo prompt guide](/guides/how-to-write-veo-prompts-that-work.html) explains how to describe the camera move and the sound.

## Common questions

### Which Nano Banana model is best for product photos?

We used Nano Banana 3, which gave clean labels and lets you choose 2K and a thinking level. Nano Banana 2 Lite and 2.1 share a much higher daily limit, so they are useful for quick tests before you make the final set with Nano Banana 3.

### Can I use a photo of my real product?

Yes. In the @ picker, click **Upload media** and add your photo, then use it as the reference. A clear photo on a plain background works best.

### Do product images cost credits?

Not at the time of writing: Flow showed "Generating will use 0 credits" for every image setting we tried. Each model has a daily limit instead.

### Why does the label text come out wrong sometimes?

Image models still make mistakes with small or long text. Keep label text short, use a reference image, and fix small errors with **Edit** instead of generating the whole image again.
