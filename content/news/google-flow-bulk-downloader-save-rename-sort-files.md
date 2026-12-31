---
title: Google Flow Bulk Downloader: Save, Rename and Sort Every File
description: Save all images and videos from Google Flow at once, give them names you can find again and get them into story order. Three ways, with and without a tool.
published: 2026-12-31
updated: 2026-12-31
checked: 2026-12-31
tag: How-to
image: /assets/img/news/google-flow-bulk-downloader-save-rename-sort-files-cover.webp
image_alt: News cover with the words Every file, in order, hundreds of photos flying into five numbered folders
time: 11:30
related: download-all-images-and-videos-from-google-flow, download-entire-google-flow-project-one-click, turn-50-images-into-videos-google-flow
---
Saving one picture from Google Flow is easy. The trouble starts at forty: forty clicks, names nobody can remember, and an order that has nothing to do with your story. Here is how to get everything at once, and in the right order.

*Full disclosure: we make Auto Everything Flow, the Chrome extension used in way 2 and 3. It is not a Google product. Way 1 works without it.*

> **In short:** Flow's own **Download project** saves everything as one ZIP, in original size, with names that Flow makes up. If you want only some files, a larger size, or names in story order, use a downloader that names the files while it saves them, or rename them afterwards in one go.

:::cta
**Straight into one folder, nothing to unzip.** Our free Chrome extension finds all images or videos of your project, or only the prompts you name, and saves them.
:::

## Way 1: Flow's own ZIP

1. Open your project and click **⋮** at the **top right** of the page.
2. Choose **Download project** and confirm.

Good for a backup. Know what you get:

- **Original size only.** Our 16:9 pictures came out at 1376 × 768.
- **Names from the card titles,** plus a short code, for example `Riding_bicycle_through_city_street_67ce07fb.jpg`.
- **Alphabetical order.** Scene 9 can stand before scene 2, because its title starts with an earlier letter.
- **No folders** and no prompts inside.

## Way 2: a downloader

This is what we built the **Downloader** in our side panel for:

1. Choose **Image** or **Video**.
2. Leave the list empty to find everything, or paste only the prompts whose results you want.
3. Type a name for the folder and press **Start Scanning**.
4. Look at what it found, take out what you don't need, and save.

The files go into one folder inside Downloads. There is nothing to unzip.

**The trick for the right order:** start every prompt with a number before you send it. "Prompt 01: …", "Prompt 02: …". The files then sort themselves by name.

## Way 3: let your AI do it

If your AI app is [connected to Flow](/ai-connection.html), one sentence is enough:

```prompt
Download all videos of this project into a folder called Fox story, numbered in the order of my scenes.
```

The files are called `Scene_01.mp4`, `Scene_02.mp4` and so on. If scene 3 failed, its number stays free, so scene 4 is still `Scene_04`. That matters more than it sounds: in your video editor nothing shifts.

You can add "in 2K". That works from version 10.3 of the extension on.

## Rename a whole folder without a tool

You already have forty files with strange names? Your computer can do it:

- **Windows:** sort the folder the way you need it, mark all files, press **F2**, type one name and press Enter. You get "Fox (1)", "Fox (2)" and so on.
- **Mac:** mark all files, right-click, choose **Rename**, then **Format** and **Name and Index**.

Sort first, then rename. The other way round you number the chaos.

## Which size can you get?

This is Google's rule and depends on your Google plan, not on the tool:

| Size | Without a plan | Plus and Pro | Ultra |
|---|---|---|---|
| Images in 2K | 200 a day | 500 a day | 500 a day |
| Images in 4K | No | No | 200 a day |
| Videos in 1080p | No | Yes | Yes |
| Videos in 4K | No | No | Yes, 50 credits for clips up to 10 seconds |

Larger is not always better. A 2K picture is the same picture, made bigger. Take the original for drafts and the larger size only for what you publish.

## A folder you still understand next year

```
Fox story/
  images/   Scene_01.jpg … Scene_12.jpg
  videos/   Scene_01.mp4 … Scene_12.mp4
  prompts.txt
```

Put your prompts in the same folder as a text file. Flow's ZIP does not contain them, and in three months you will want to know how you made scene 7.

## If something goes wrong

- **Chrome asks where to save every file:** in Chrome's settings under **Downloads**, switch off "Ask where to save each file before downloading".
- **Chrome asks whether the page may download several files:** allow it once.
- **Some files are missing:** they were probably still being made. Wait a minute and scan again.
- **It stops after 10 files:** that is the free limit of our extension for 24 hours. Pro ($5.99 a month) has none.

You find it here: [Auto Everything Flow in the Chrome Web Store](https://chromewebstore.google.com/detail/auto-everything-flow-auto/pklocmmjbncflpkopogbfoimombnkbae?utm_source=autoeverythingflow.com&utm_medium=site&utm_campaign=news-bulk-downloader).
