---
title: Start and End Frame Videos in Google Flow, Step by Step
description: Pick the first and last picture, and Google Flow makes the video in between. Which models support an end frame, how to make two frames that match, and prompts that work.
category: Downloads and workflows
published: 2026-12-28
updated: 2026-12-28
verified: 2026-12-28
verified_in: for accuracy
related: vertical-9-16-videos-google-flow-shorts-reels-tiktok, how-to-write-veo-prompts-that-work, keep-the-same-character-in-google-flow
image: /assets/img/guides/covers/google-flow-start-and-end-frame-video-cover.webp
image_alt: Gold text START + END FRAMES with two glass photo frames of a city street by day and by night, joined by a film strip
show_cover: true
---
A text-only video prompt gives Flow a lot of freedom, and it doesn't always end where you need it to. With **start and end frames** you decide both ends: the first picture and the last picture. Flow fills in the movement between them. It's the easiest way to make a product spin into place, a door open onto a new room, or a day turn into night, and to make clips that cut together cleanly.

> **Quick answer:** in your Flow project, click the model name in the prompt box, choose **Video**, then **Frames**. Put your first image in **Start** and your last image in **End**, describe what happens in between, and send. **Veo 3.1 Lite** supports both a start and an end frame, at 4, 6 or 8 seconds.

## Which models can use an end frame

Not every video model treats the end frame the same way. Here's where things stand:

| Model | Start frame | Start and end frame | Lengths |
|---|---|---|---|
| Veo 3.1 Lite | Yes | Yes | 4, 6 or 8 seconds |
| Omni Flash 1.2 | Yes (Frames to Video, web only) | Not stated separately | 3 to 10 seconds without a Google AI plan, 3 to 15 with one |

For a video that has to land on a specific last picture, start with **Veo 3.1 Lite**. In our own Flow account it cost **10 credits** per clip. The models and prices in your account can differ, so read the credit line before you send.

## Step 1: Make the start frame

Make the first picture as an image in the same project. Choose **Image**, your image model and the shape you want the video in, **16:9** or **9:16**. Images cost 0 credits in our account, so it's cheap to try a few versions until one is right.

Keep the start frame simple: one clear subject, a clear setting, nothing you don't want to move.

## Step 2: Make an end frame that matches

This is the step that decides whether the video looks smooth or strange. The end frame should be the **same scene**, changed in one or two ways: the camera has moved, the door is open, the sun has set.

The reliable way is to build the end frame **from** the start frame:

1. In the prompt box, type **@**, pick your start image and click **Add to prompt**.
2. Describe only what is different at the end, and say what must stay the same.
3. Use the **same aspect ratio** as the start frame.

```prompt
The same kitchen and the same red kettle, but now steam pours from the spout and morning sun fills the window. Keep the camera angle, the kettle and the counter exactly the same.
```

Two frames made from scratch, with different backgrounds and light, force Flow to invent a big jump in between. That's when objects melt or the camera spins.

## Step 3: Switch to Frames and add both pictures

1. Click the model name in the prompt box and choose **Video**, then **Frames**.
2. Choose the same aspect ratio as your images, and the model (**Veo 3.1 - Lite** for start and end).
3. Click **Start** and pick your first image, then click **End** and pick your last one. You can also drag an image onto either slot.

![Google Flow prompt box in Frames mode with Start and End frame slots, Veo 3.1 Lite selected and a cost of 10 credits](/assets/img/guides/flow-frames-start-end.webp "Frames mode in our account: Start and End slots, Veo 3.1 - Lite, 10 credits.")

> **Good to know:** if you use a saved **Character** in the prompt, it may turn grey in Frames mode. In our test it did: Frames is built around the two images, not around characters. Put the person in your frames instead.

## Step 4: Describe what happens in between

The pictures already show what everything looks like. Your words should describe **the change**: the camera move, the action, the light and, for Veo, the sound. The prompt should refer to the frames you added and shouldn't contradict them.

Three prompts that fit this setup:

```prompt
Slow push-in from the start frame to the end frame. Steam rises from the kettle and sunlight slowly fills the room. Sound: a kettle whistle building, birds outside.
```

```prompt
The camera orbits halfway around the sneaker until it faces the front, as in the end frame. Studio light, smooth and steady movement, no cuts.
```

```prompt
Time-lapse from afternoon to night over the same street. Shadows stretch, shop signs switch on one by one, the camera stays still.
```

Keep it to one movement per clip. "Orbit and zoom and the man walks in" asks for three things at once, and the end frame usually gets lost.

## Step 5: Check the result, then fix one thing

Watch the clip to the end. The last second should look like your end frame.

- **It jumps or melts in the middle:** the two frames are too different. Remake the end frame closer to the start (step 2).
- **It ignores the end frame:** check that the model is Veo 3.1 Lite and that the **End** slot is filled.
- **It moves the wrong way:** name the direction in the prompt ("camera moves left to right").
- **It's too fast:** choose a longer length, such as 8 seconds instead of 4.

If a card fails instead of finishing, our [fixes for common Flow errors](/guides/google-flow-not-working-fixes.html) explain each message.

## Chain clips into a longer video

End frames are also how you join clips without a visible jump. Use the **end frame of clip 1 as the start frame of clip 2**, and so on. Each cut then starts exactly where the last one stopped. Download the clips in order and put them together in any video editor. Our [download guide](/guides/download-all-images-and-videos-from-google-flow.html) shows how to keep the files numbered.

## Doing 20 of these without clicking

One start-and-end video is a minute of clicking. A whole storyboard of them means picking two images, switching modes and typing a prompt again and again.

With our extension's [AI connection](/ai-connection.html), you ask your AI app instead:

```prompt
Make a video that starts on image 2 and ends on image 5, 8 seconds, with a slow push-in.
```

or for a whole sequence:

```prompt
Number the images in my open project. Then make videos with start and end frames: 1 to 2, 2 to 3, 3 to 4 and 4 to 5, each with a smooth camera move that fits the two pictures.
```

The extension numbers the images in your gallery, switches Flow to **Video** with **Frames**, puts the right picture in **Start** and **End**, and starts each video in turn, up to 100 in one job. Your AI writes the motion prompt for each pair. It all runs in your own Flow account, with your own credits.

:::cta
**Storyboard in, clips out.** Tell Claude, ChatGPT or Gemini which images to start and end on, and Auto Everything Flow sets up every Frames video in Google Flow for you.
:::

## Common questions

### Do I need an end frame?

No. You can fill only **Start** and leave **End** empty; Flow then decides where the shot goes. Use an end frame when the last picture matters, for example a product facing the camera or a scene that the next clip continues.

### Can I use a photo I took as a frame?

Yes, you can upload your own image. Some image types may not be supported, and photos of real people are more likely to be refused. If a frame is refused, see our guide to [prompts Flow blocks](/guides/google-flow-prompt-blocked-policy.html).

### Is Frames available on the phone?

Omni Flash's Frames to Video is currently only on Google Flow on the web. Use Flow in Chrome on a computer for this.

### Does the end frame cost extra?

There's no separate charge listed for the end frame. Flow shows the full cost in the credit line before you send. In our account, a Veo 3.1 Lite clip with both slots in view showed **10 credits**.

### What's the difference between Frames and Ingredients?

**Frames** uses your images as the exact first and last picture. **Ingredients** uses images as references, so the person or product appears somewhere in the video, but not as a fixed frame. For the same character across many shots, Ingredients works better; see our [character guide](/guides/keep-the-same-character-in-google-flow.html).
