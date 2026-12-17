---
title: Flow's New Image Editor, Tested: We Changed a Sign Without Redoing the Image
description: Google Flow's new image editor lets you click an object and change only that. We turned OPEN LATE into OPEN UNTIL MIDNIGHT. How it works, and what it cost us.
published: 2026-12-17
updated: 2026-12-17
tested: 2026-12-17
tag: Features
image: /assets/img/news/image-editor-cover.webp
image_alt: Before and after: a bookstore sign changed from OPEN LATE to OPEN UNTIL MIDNIGHT with Google Flow image editor
time: 06:45
related: nano-banana-3-google-flow-tested, consistent-product-photos-nano-banana-google-flow, google-flow-tutorial-for-beginners
---
Fixing one detail in an AI image used to mean writing a new prompt and hoping the rest of the picture stayed the same. Google Flow's new **interactive image editor**, launched on December 8 together with Nano Banana 3, takes a different approach: you click the object you want to change and describe the change for that object only. We tried it on a bookstore photo and changed the text on its sign.

> **In short:** open an image, click **Edit**, and use **Select** to click an object. Flow names the object, and offers **Edit**, **Extract**, **Color** and **Remove** for it. Changes are queued, and **Apply** makes them all at once. Our text change took about half a minute, left the rest of the image as it was, and our credit balance did not move.

## What Google says it does

Google's announcement describes the editor as web-only, with precise object selection and manipulation, native color and text controls, object extraction, and batch editing of up to five images. Google AI Pro and Ultra subscribers get more advanced capabilities.

## Where to find it

Open any image in a project and click **Edit** below it. The editing view has two tools on the left, **Select** and **Crop**, and a box at the bottom that says "What do you want to change?" for changes to the whole image. In our account the box used Nano Banana 3.

## Our test: change the words on a sign

We started from an image Nano Banana 3 had made for [our model comparison](/news/nano-banana-3-google-flow-tested.html): a bookstore window with a wooden sign that reads OPEN LATE.

**1. Select the object.** With **Select** on, we clicked the sign. Flow outlined it with handles, called it "open late sign", and showed four buttons: **Edit**, **Extract**, **Color** and **Remove**. Below them, a box asked us to "Describe changes for the open late sign".

![The Google Flow image editor with the OPEN LATE sign selected, handles around it, buttons for Edit, Extract, Color and Remove, and a box to describe changes for the sign](/assets/img/news/flow-editor-select-sign.webp "One click selected the sign. Flow even named it.")

**2. Describe the change.** We typed:

```prompt
Change the text on the sign to OPEN UNTIL MIDNIGHT, same wooden style
```

**3. Apply.** The change did not run straight away. It was added as a chip, "Open late sign: Change the text…", and the button at the bottom changed to **Apply 1 change**. This is how you can line up several changes to different objects and run them together.

![The Google Flow image editor with a queued change for the open late sign and an Apply 1 change button](/assets/img/news/flow-editor-apply-change.webp "Changes are queued until you press Apply.")

**4. The result.** About 30 seconds later the sign read **OPEN UNTIL MIDNIGHT**, in the same wooden style. The window, the books, the plants and the string lights looked the same as before, as far as we could see. Both versions stayed in the image's history on the right.

![The original bookstore image with a wooden sign reading OPEN LATE](/assets/img/news/bookstore-nano-banana-3.webp "Before: OPEN LATE.")

![The same bookstore image after the edit, with the sign now reading OPEN UNTIL MIDNIGHT](/assets/img/news/bookstore-sign-edited.webp "After: only the sign changed.")

**Cost:** our credit balance was 1,188 before and after the edit, so the edit did not use any credits.

## The other buttons

We did not test everything in this first look, but this is what the editor offered for a selected object:

- **Color** opens a color picker with a hex code field and a "sample color from screen" button.
- **Extract**, for the object extraction Google mentions. Google also says Nano Banana 3 can make transparent PNGs, which is useful for stickers, logos and product cut-outs.
- **Remove**, to take the object out of the picture.
- The selection also has handles, and Google says objects can be moved. We will test moving and the 5-image batch edit in a later post.

## Why it matters

- **Fix, don't redo.** A wrong word, a wrong color, an extra object: you can now fix one thing without losing a picture you like.
- **Text is editable.** For signs, labels and posters, this is the biggest change. Our [product photo guide](/guides/consistent-product-photos-nano-banana-google-flow.html) suggests fixing small label errors with Edit; this is the tool for it.
- **It keeps a history.** If an edit goes wrong, the earlier version is still there.

## Sources

- Google: [Bringing Nano Banana 3 to Google Flow](https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/) (December 8, 2026)
- Our own test in Google Flow on December 17, 2026, on a Google AI Pro plan
