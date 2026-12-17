---
title: How to Write Veo Prompts That Actually Work (With Copy-Paste Examples)
description: A simple formula for Veo and Omni Flash prompts in Google Flow: camera, subject, action, setting, style and sound. Weak vs strong examples and 12 ready prompts.
category: Prompt writing
published: 2026-12-16
updated: 2026-12-16
verified: 2026-12-15
related: keep-the-same-character-in-google-flow, google-flow-credits-explained, run-many-prompts-in-google-flow
image: /assets/img/guides/covers/how-to-write-veo-prompts-that-work.webp
---
A vague prompt gives you a vague video, and in Google Flow every retry costs credits. The good news: strong video prompts follow a simple pattern. This guide gives you a five-part formula based on Google's own Veo prompt guidance, shows weak and strong versions side by side, and ends with 12 prompts you can copy straight into Flow.

> **Quick answer:** write one or two sentences in this order: **camera** (shot and movement) + **subject** (who or what, in detail) + **action** (what happens) + **setting** (where and when) + **style and light** (the look). Describe sound in a separate sentence. Keep one idea per clip.

## The five-part formula

Google's Veo 3.1 prompting guide on Google Cloud suggests building a prompt from cinematography, subject, action, context, and style and ambiance. In plain words:

| Part | What to write | Example |
|---|---|---|
| **Camera** | Shot size and how the camera moves | "Slow dolly-in, close-up" |
| **Subject** | Who or what, with 2–3 specific details | "an elderly baker with flour on his hands" |
| **Action** | One clear thing that happens | "shapes a loaf and smiles at the camera" |
| **Setting** | Place and time | "in a tiny bakery at dawn" |
| **Style & light** | Mood, light, film look | "warm golden light, steam in the air, 35mm film look" |

Put together:

```prompt
Slow dolly-in, close-up of an elderly baker with flour on his hands as he shapes a loaf and smiles at the camera, in a tiny bakery at dawn, warm golden light, steam in the air, 35mm film look.
```

Google's Flow help page gives the same core advice: be specific about the subject, action, environment, lighting and style.

## Weak vs strong: three rewrites

**1. Product shot**

- Weak: *"A cool shot of a perfume bottle."*
- Strong:

```prompt
Macro shot, slow orbit around a square glass perfume bottle with gold liquid on a black marble table, a single drop of water rolls down the glass, dark studio, one soft rim light, luxury commercial style.
```

**2. Nature**

- Weak: *"A forest."*
- Strong:

```prompt
Aerial drone shot gliding over a misty pine forest at sunrise, low clouds drifting between the trees, pale morning light, cool blue shadows, calm and cinematic.
```

**3. Story moment**

- Weak: *"A sad girl in the rain."*
- Strong:

```prompt
Medium shot, handheld camera, a teenage girl in a red hoodie sits alone at a bus stop at night as rain streaks the glass, she looks up when headlights pass, neon reflections, moody blue and red light, indie film look.
```

What changed each time: a camera instruction, concrete details instead of adjectives like "cool", one visible action, and a light and style that set the mood.

## Camera words that work

Use real film language. The model understands it.

- **Shot size:** extreme close-up, close-up, medium shot, wide shot, extreme wide shot.
- **Angle:** eye level, low angle (looking up), high angle, top-down, over the shoulder.
- **Movement:** static, slow pan left/right, tilt up, dolly-in / push-in, dolly-out, tracking shot, orbit, crane up, handheld, aerial drone shot.
- **Lens feel:** shallow depth of field, wide-angle, macro.

Pick **one** movement per clip. "Pan left while zooming out and orbiting" is conflicting guidance, which Google's help specifically warns against.

## Light and style words

- **Light:** golden hour, soft morning light, harsh midday sun, overcast, neon, candlelight, rim light, backlit silhouette.
- **Style:** cinematic, documentary, 35mm film look, vintage 1970s home video, clean commercial, anime style, stop-motion, claymation.
- **Mood:** calm, tense, dreamy, playful, eerie.

## Sound: describe it separately

Veo can generate sound with the video. Google's Vertex AI prompt guide recommends saying clearly that you want audio and describing it in **separate sentences**. A clean way to do that:

```prompt
Wide shot of a busy night market in Bangkok, steam rising from food stalls, people walking past with paper lanterns overhead, warm light, documentary style. Sound: sizzling woks, distant chatter, a scooter passing.
```

For **dialogue**, keep it short: a clip is only a few seconds long, so one short line is usually all that fits. Put the words in quotes and say who speaks:

```prompt
Close-up of a barista behind a coffee counter, she looks at the camera and says: "Your usual? Coming right up." Soft café background noise, morning light, warm tones.
```

If you don't want sound at all, Flow has a **Return silent videos** switch in the project settings.

## Image first, then animate (the cheap way)

Getting the look right in a still image is faster and cheaper than retrying videos. In our account images cost 0 credits, while a 4-second 720p Omni video cost 12 credits.

1. Generate the frame as an image until it looks right.
2. Open it and click **Animate**, or use it in **Frames** mode as the start frame.
3. Your video prompt now only needs to describe the **motion**: "the camera slowly pushes in, steam rises, the baker looks up".

![Google Flow prompt box in Frames mode with Start and End frame slots, Veo 3.1 Lite selected and a cost of 10 credits](/assets/img/guides/flow-frames-start-end.webp "Frames mode: drop a start image, and optionally an end image, then describe the motion between them.")

With **Frames** you can also give an end frame, and the video moves from one to the other.

## Keep people consistent

If the same person appears in several clips, don't describe them again each time. Save them once as a **Character** and add them with **@**. Then the prompt only needs camera, action, setting and style. Step-by-step: [keep the same character in every scene](/guides/keep-the-same-character-in-google-flow.html).

## 12 copy-paste prompts

```prompt
Extreme close-up of coffee being poured into a white ceramic cup, slow motion, swirling crema, soft window light, clean commercial style.
```

```prompt
Tracking shot following a golden retriever running along a beach at sunset, sand kicking up, waves rolling in, warm backlight, joyful mood.
```

```prompt
Top-down shot of hands kneading fresh pasta dough on a wooden table dusted with flour, natural daylight, rustic Italian kitchen, cozy and calm.
```

```prompt
Slow push-in on a vintage typewriter on a desk at night, a single lamp lights the page as keys strike by themselves, dust in the air, mysterious mood, film noir style.
```

```prompt
Low-angle shot of a skateboarder jumping over a concrete ledge in an empty city plaza, golden hour, lens flare, energetic, 16mm film look.
```

```prompt
Aerial drone shot rising over terraced rice fields in the mountains at sunrise, mist in the valleys, vivid green, peaceful documentary style.
```

```prompt
Medium shot of a robot gardener watering tomato plants in a small greenhouse, droplets catching the light, soft morning sun, whimsical Pixar-like animation style.
```

```prompt
Static wide shot of a cozy cabin in a snowy forest at night, warm light glowing from the windows, gentle snowfall, smoke from the chimney, calm and quiet.
```

```prompt
Macro shot of a bee landing on a lavender flower, shallow depth of field, bright summer afternoon, slow motion, nature documentary style.
```

```prompt
Over-the-shoulder shot of a chess player moving a knight, a crowded tournament hall blurred in the background, tense mood, cool fluorescent light.
```

```prompt
Orbit shot around a sneaker floating in mid-air, laces gently moving, bold pastel background, clean studio light, modern product commercial.
```

```prompt
Handheld close-up of a street musician playing violin under a bridge, rain falling behind him, warm streetlight, emotional and intimate. Sound: the violin melody and soft rain.
```

:::cta
**Want to run all 12 at once?** Paste them into Auto Everything Flow, one per line, and press Start. The extension sends them to Flow one after another with a short wait between each, and can download every result when they are done. Each prompt still uses your own Flow credits.
:::

## A short checklist before you press send

- Is there **one** camera move and **one** main action?
- Did you replace vague words ("nice", "cool", "beautiful") with concrete details?
- Is the light described?
- Does the style match the mood?
- Is sound in its own sentence (or switched off)?
- Did you check the credit line in the settings panel?

If a prompt still isn't working, Google's help page suggests iterating on it with Gemini: paste your prompt and ask for three more specific variations. When you have a list of good prompts ready, our [batch prompting guide](/guides/run-many-prompts-in-google-flow.html) shows how to run them all.

## Common questions

### Do these prompts work with Omni Flash too?

Yes. The formula is about describing a shot clearly, which helps any video model. Omni 1.2 Flash and Veo 3.1 Lite are both in Flow; the settings panel lets you switch between them.

### How long should a Veo prompt be?

Long enough to cover camera, subject, action, setting and style: usually one to three sentences. Longer prompts that pile on many actions tend to confuse the shot rather than improve it.

### Can I write prompts in other languages?

Flow's changelog announced support for prompting in any language in October 2025. English is still the language most prompt guides and examples use.
