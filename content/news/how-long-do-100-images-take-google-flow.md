---
title: How Long Do 100 Images Take in Google Flow? We Timed It
description: We sent 45 image prompts to Google Flow and timed the job: 9 minutes 37 seconds. What that means for 100 images, which pause to set, and which daily limit stops you.
published: 2026-12-29
updated: 2026-12-29
checked: 2026-12-29
tag: Tested
image: /assets/img/news/how-long-do-100-images-take-google-flow-cover.webp
image_alt: News cover with the words 100 images, how long, next to a large stopwatch made of small pictures
time: 13:00
related: generate-100-images-google-flow-without-copy-pasting, google-flow-credits-explained, google-flow-requesting-generations-too-quickly
---
We needed fifty cover pictures for this website, so we made them in Google Flow and kept an eye on the clock. The result: **45 prompts in 9 minutes and 37 seconds.**

> **Quick answer:** at the same speed, 100 images take about 21 minutes. With a careful pause of 45 seconds between prompts it is closer to an hour and a half. The model is not the slow part. The pause between the prompts is.

:::cta
**You don't have to sit there for it.** Our free Chrome extension sends the whole list with the pause you choose. Press Start and do something else.
:::

## The test

| | |
|---|---|
| Date | December 29, 2026, around 8:00 UTC |
| Account | One with a Google AI plan |
| Model | Nano Banana 3 |
| Format | 16:9, one image per prompt |
| How the prompts were sent | Our own extension, one after another |
| Cost | 0 Flow credits |

*Full disclosure: we make Auto Everything Flow, the Chrome extension used here. It is not a Google product. This is one run on one day, not a promise.*

## What the clock said

We did it in two parts.

| | Prompts | Pause | Time to send them all | Per prompt |
|---|---|---|---|---|
| First, a small test | 5 | 45 seconds | about 3 and a half minutes | about 50 seconds |
| Then the rest | 45 | 10 seconds | 9 min 37 s | about 13 seconds |

A few seconds after the last prompt was sent, we started the download. **49 of the 50 pictures were already finished** and landed in the folder in about ten seconds. The last one followed moments later.

That tells you something useful. Flow does not finish one image before it accepts the next. It works on several while you keep sending. So the total time is almost only this:

```prompt
number of prompts x (your pause + about 3 to 5 seconds for writing and sending)
```

## So how long for 100?

Calculated from the two runs above, with one image per prompt:

| Your pause | 100 prompts take about |
|---|---|
| 10 seconds | 21 minutes |
| 20 seconds | 40 minutes |
| 30 seconds | 55 to 60 minutes |
| 45 seconds | 80 to 85 minutes |

## Which pause should you choose?

Shorter is not automatically better. Flow has a speed limit, and Google says it becomes stricter after many generations on the same day. If you go too fast, you see ["You're requesting generations too quickly"](/guides/google-flow-requesting-generations-too-quickly.html), and then you wait longer than you saved.

What we would do:

- **Up to 50 images, first job of the day:** 10 to 20 seconds.
- **100 images or more:** 30 to 45 seconds. You are not sitting in front of it anyway.
- **You saw the message once today:** 45 seconds or more, or continue tomorrow.

Ten seconds worked for us with 45 prompts. We have not tested it with several hundred in a row, and would not recommend it.

## The real limit is the day, not the minute

This is where many people get stuck. Images cost 0 credits, but each model has a daily limit. These are Google's numbers:

| Model | Without a plan | Plus and Pro | Ultra |
|---|---|---|---|
| Nano Banana 3 (1K) | 20 a day | 150 a day | 600 a day |
| Nano Banana 2.1 and 2 Lite together | 400 a day | 1,000 a day | 1,000 a day |

So for 100 images:

- **Without a plan and with Nano Banana 3:** five days.
- **Without a plan and with Nano Banana 2.1:** one day is enough.
- **With Plus or Pro:** one go, with either model.

A practical mix is to make all drafts with Nano Banana 2.1 and repeat only the best twenty with Nano Banana 3.

Remember that x4 makes four images from one prompt. The day's limit counts images, so 100 prompts at x4 are 400.

## And by hand?

We did not time that, but you can do it yourself in two minutes. Copy a prompt, switch to Flow, paste, send, go back to the list. Do it five times and look at the clock.

If one round takes you 20 seconds, 100 prompts are a little over half an hour. That sounds fine. The catch is that it is half an hour of **your** time, and somewhere around number 60 most people paste one twice or skip one.

## What went wrong

Not everything was perfect. Out of the 50 pictures we made **two again**. One showed a handwritten list full of nonsense words. The other was for a post about keeping *one* voice, and it showed five different people. Flow reported both as finished, and it was right: a finished picture is not always a good one. Plan for a few repeats: if you need 100 good pictures, expect to make a few more than 100.

## Try it with your own list

1. Write ten prompts, one per line.
2. Send them with a pause of 20 seconds.
3. Look at the time and at the pictures.
4. If you like both, send the rest.

Our extension does the sending and the numbering of the files. The free plan covers 10 prompts and 10 downloads every 24 hours, exactly enough for this test. A list of 100 needs Pro, $5.99 a month: [Auto Everything Flow in the Chrome Web Store](https://chromewebstore.google.com/detail/pklocmmjbncflpkopogbfoimombnkbae?utm_source=autoeverythingflow.com&utm_medium=site&utm_campaign=news-100-timed).
