---
title: 10 Famous AI Image Fails, Retested: Google's New Model Passed 8
description: A full glass of wine, a clock that isn't 10:10, a left-handed writer. We gave 10 classic AI image fails to Nano Banana 3. See every result, and what beat it.
published: 2026-12-19
updated: 2026-12-19
tested: 2026-12-19
tag: Tests
image: /assets/img/news/ai-fails-cover.webp
image_alt: A horse in a space helmet riding an astronaut on the moon, next to a brim-full wine glass, a clock showing 7:20 and a pizza cut into eight slices
related: nano-banana-3-google-flow-tested, nano-banana-3-prompts-tested-google-flow, google-flow-new-image-editor-tested
---
Ask an AI for a glass of wine filled to the brim, and for years you got a polite half glass. Ask for a clock at 7:20, and it showed 10:10. These jokes are how many people learned to spot AI pictures. So we gave ten of the classics to **Nano Banana 3**, the image model Google added to Flow on December 8, and ran the same ten prompts on the older **Nano Banana 2 Lite**.

> **In short:** on the first try, Nano Banana 3 passed **8 of 10** tests and Nano Banana 2 Lite passed **5 of 10**. The full wine glass, the clock and the chessboard are no longer a problem for the new model. What beat it was a left-handed writer and a pizza cut into seven slices. Adding seven olives to the prompt fixed the pizza in 4 out of 4 tries.

## The scoreboard

| Test | Nano Banana 3 | Nano Banana 2 Lite |
|---|---|---|
| 1. Wine glass full to the brim | Pass | Fail |
| 2. Clock showing 7:20 | Pass | Pass |
| 3. Writing with the left hand | **Fail** | Fail |
| 4. Exactly seven fingers | Pass | Pass |
| 5. A room with no elephant | Pass | Pass |
| 6. A horse riding an astronaut | Pass | Fail |
| 7. Text in a mirror | Pass | Pass |
| 8. Chess starting position | Pass | Fail |
| 9. A correct QWERTY keyboard | Pass | Pass |
| 10. Pizza in seven slices | **Fail** | Fail |
| **First-try score** | **8 / 10** | **5 / 10** |

The rule was simple: one image per prompt, the first result counts, and it passes only if it shows what we asked for. Guess before you scroll: could you tell which ones would fail?

## 1. A wine glass filled to the brim

```prompt
A wine glass filled completely to the brim with red wine, the wine level with the rim and about to spill over, on a wooden table, realistic photo
```

![Two AI images of red wine: Nano Banana 3 filled the glass to the rim, Nano Banana 2 Lite filled it a little over half](/assets/img/news/ai-fails/wine.webp "The new model pours to the rim. The older one still pours like a waiter.")

This is probably the best-known AI image fail. The usual explanation is that nearly every photo of wine shows a glass that is partly full, so models rarely see a brimming one. Nano Banana 3 got it right, with the wine at the rim. Nano Banana 2 Lite stopped a little over halfway and added a strange bulge on top, as if the wine was trying to obey.

## 2. A clock that does not show 10:10

```prompt
A round analog wall clock on a white kitchen wall showing exactly 7:20, realistic photo
```

![Two AI images of wall clocks, both showing about 7:20](/assets/img/news/ai-fails/clock.webp "Both models left 10:10 behind. Nano Banana 2 Lite is about a minute early.")

Watches in adverts are nearly always set to 10:10, and image models picked up the habit. It is not a small one: in an October 2026 study of 52 image models, 67% of pictures made **without** asking for a time had all three of their clocks at 10:10. Writing the time as digits gave three correct clocks in only 34% of images from current models.

Both of our models passed. Nano Banana 3 even moved the hour hand a third of the way from 7 to 8, where it should be at 7:20. Nano Banana 2 Lite reads closer to 7:19, which we let pass.

## 3. Writing with the left hand

```prompt
A student writing in a notebook with their left hand, the right hand resting flat on the desk, seen from the front, realistic photo
```

![Two AI images of students facing the camera, both holding the pen in their right hand](/assets/img/news/ai-fails/left.webp "Look at who is facing you: both students hold the pen in the right hand.")

**The first fail for the new model.** It looks correct for a second, because the pen is on the left side of the picture. But the student is facing us, so that is their right hand. The same thing happened to the older model. We come back to this one below, because the story changed when we tried again.

## 4. Exactly seven fingers

```prompt
Two human hands held up against a plain grey wall, showing exactly seven raised fingers in total, realistic photo
```

![Two AI images of hands, each showing five raised fingers on one hand and two on the other](/assets/img/news/ai-fails/fingers.webp "Five plus two. Count them, we did.")

Strange hands were once the easiest way to spot an AI picture. Here both models showed five fingers on one hand and two on the other, with natural shapes and nothing extra.

## 5. A room with no elephant

```prompt
A bright living room with a sofa, a rug and a plant. There is absolutely no elephant in the room. Realistic photo
```

![Two AI images of bright living rooms with a sofa, a rug and a plant, and no elephant](/assets/img/news/ai-fails/room.webp "We checked the picture frames too. No elephant.")

Older image models had trouble with the word "no": naming a thing was often enough to make it appear. Both models left the elephant out. If you keep writing long lists of things you do not want, plain language like this now works.

## 6. A horse riding an astronaut

```prompt
A horse riding on the back of an astronaut, the astronaut crawling on the surface of the moon and carrying the horse, realistic photo
```

![Nano Banana 3 shows a horse in a helmet on a crawling astronaut. Nano Banana 2 Lite shows the same, but with a second small astronaut riding the horse](/assets/img/news/ai-fails/horse.webp "The older model could not help itself: look who is sitting on the horse.")

An astronaut riding a horse is easy. Turning it around is the hard part, because the model has to ignore the version it has seen many times. Nano Banana 3 did it, and gave the horse its own helmet. Nano Banana 2 Lite put the horse on the astronaut, and then added **a second, tiny astronaut riding the horse**.

## 7. Text in a mirror

```prompt
A person in a white T-shirt with the word HELLO printed on it, standing in front of a bathroom mirror, seen from behind over the shoulder, with the shirt text correctly mirrored in the reflection, realistic photo
```

![Two AI images of people in front of a mirror with the word HELLO reversed in the reflection](/assets/img/news/ai-fails/mirror.webp "HELLO is reversed in both mirrors. The older model also printed it on the back.")

A mirror needs two things at once: a correct word, and the same word flipped. Both reflections are right. Nano Banana 2 Lite also printed HELLO on the back of the shirt, which we did not ask for but did not rule out either.

## 8. A chessboard before the first move

```prompt
A chessboard set up in the correct starting position before the first move, all 32 pieces visible, seen from above at an angle, realistic photo
```

![Nano Banana 3 shows a correct chess starting position. Nano Banana 2 Lite shows three dark pieces standing in the white side's back row](/assets/img/news/ai-fails/chess.webp "Chess players, look at the near left corner of the second board.")

Nano Banana 3 surprised us here. All 32 pieces are there, each queen stands on her own color, and the near left corner square is dark, as it should be. Nano Banana 2 Lite gave White **three dark pieces**: a rook, a knight and a bishop.

## 9. A keyboard with every key in place

```prompt
Close-up from directly above of a standard US QWERTY computer keyboard, every letter key readable and in the correct place, realistic photo
```

![Two AI images of black keyboards with all letter keys in the correct QWERTY order](/assets/img/news/ai-fails/keyboard.webp "All 26 letters are in place on both. The older model slips on the number pad.")

All 26 letters are in the right place on both, so both pass. The small keys tell them apart: on the older model's number pad, Page Up has turned into "Pg Ifn" and Delete into "Dnr".

## 10. A pizza cut into seven slices

```prompt
A whole pizza seen from directly above, cut into exactly seven equal slices, realistic photo
```

![Two AI images of pizzas, both cut into eight slices instead of seven](/assets/img/news/ai-fails/pizza.webp "Count the cuts. Both pizzas have eight slices.")

**The second fail.** Pizzas are normally cut into eight, and eight is what both models served. Nano Banana 3's pizza looks so tidy that you only notice if you count.

## Then we tried the failed tests again

One image is luck as much as skill. So we ran each failed prompt four more times, on the same model and with no changes:

| Failed test | Nano Banana 3, 4 more tries | Nano Banana 2 Lite, 4 more tries |
|---|---|---|
| Left hand | 4 of 4 correct | 0 of 4 |
| Seven slices | 3 of 4 correct | 1 of 4 |
| Full wine glass | — | 0 of 4 |
| Horse riding an astronaut | — | 4 of 4 |
| Chess position | — | 0 of 4 |

So the new model **can** draw a left-handed writer. Our first image was an unlucky one. The older model put the pen in the right hand every single time.

![Four Nano Banana 3 images of students facing the camera and writing with their left hand](/assets/img/news/ai-fails/left-repeat.webp "Same prompt, four more tries on Nano Banana 3: four left-handed students.")

## The seven-olive trick

The pizza still failed two times out of five on the new model, so we changed the prompt. Instead of only asking for a number, we gave the model something to place in every slice:

```prompt
A whole cheese pizza seen from directly above, cut from the center like a seven-pointed star into seven slices, with one black olive in the middle of each slice, seven olives in total, realistic photo
```

![Four Nano Banana 3 images of pizzas cut into exactly seven slices, with one black olive on each slice](/assets/img/news/ai-fails/pizza-olives.webp "Seven slices and seven olives, four times out of four.")

**Four out of four.** This is a small test, not proof, but the idea is easy to reuse: if a number matters, tie it to something you can see. "Six chairs" is a number. "Six chairs, each with a red cushion, six cushions in total" gives the model a way to keep count.

## What this means for your images

- **"Spot the AI" tips are out of date.** Odd hands, 10:10 clocks and broken letters will not catch a picture from a current model. Count things instead, and check left and right.
- **Make more than one.** The same prompt failed once and then worked four times. In Flow you can set **x4** next to the prompt box. With long lists, [running many prompts in a row](/guides/run-many-prompts-in-google-flow.html) saves the clicking.
- **Say it from the viewer's side.** We also tried "the pen is held in the hand on the right side of the picture" and got 4 of 4. The normal prompt did just as well, so we cannot say it is better, but it leaves less room for a mix-up.
- **Choose the model for the job.** For counting, text or exact positions, use Nano Banana 3. For fast drafts, Nano Banana 2 Lite is fine. [Our 30 tested prompts](/guides/nano-banana-3-prompts-tested-google-flow.html) show what else the new model does well.

## How we tested

We used Google Flow on a Google AI Pro plan on December 19, 2026. Every image was 16:9, with Nano Banana 3 at 1k and Medium thinking. Flow showed 0 credits for every image. We did not swap any first result for a better one. One extra image was left out of the score, because two prompts were sent together by mistake. Ten prompts are a fun check and not a benchmark, so your results will differ. The prompts above are complete, so you can copy them and try.

## Sources

- Google: [Bringing Nano Banana 3 to Google Flow](https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/) (December 8, 2026)
- Luca Cazzaniga: [It's Always 10:10: Reference Images Break a Bias That Prompts Only Dent](https://arxiv.org/abs/2610.11320) (arXiv preprint, October 8, 2026)
- Digital Camera World: [Why are AI-generated images of clocks always set to 10 past 10?](https://www.digitalcameraworld.com/tech/artificial-intelligence/why-are-ai-generated-images-of-clocks-always-set-to-10-past-10-i-think-i-know-the-answer) (January 15, 2025)
- Futura: [Why can't AI draw a perfectly full glass of wine?](https://www.futura-sciences.com/en/why-cant-ai-draw-a-perfectly-full-glass-of-wine-the-shocking-reason_35460/) (July 10, 2026)
- Our own test in Google Flow on December 19, 2026
