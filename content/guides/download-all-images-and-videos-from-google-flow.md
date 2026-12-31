---
title: How to Download All Images and Videos from Google Flow
description: Save every image and video from a Google Flow project: the Download project ZIP, single downloads from 1K to 4K, which size to pick, and how to keep files in order.
category: Downloads and workflows
published: 2026-12-14
updated: 2026-12-15
verified: 2026-12-15
related: run-many-prompts-in-google-flow, connect-chatgpt-claude-gemini-to-google-flow
image: /assets/img/guides/covers/download-all-images-and-videos-from-google-flow.webp
---
You made 40 images and a dozen videos in a Google Flow project, and now you want them all on your computer. Flow gives you two built-in ways: download one result at a time (and choose its size), or download the whole project as a ZIP file. This guide shows both, which size to choose, and how to keep a big download in order.

> **Quick answer:** for everything at once, open the **⋮** menu at the **top right** of the project and choose **Download project**. Flow saves the results as one ZIP file. For a single result, or a bigger upscaled size, open the **⋮** menu on that card, choose **Download** and pick a size.

:::cta
**Only some of the files, without a ZIP?** Our free Chrome extension finds the images or videos of the prompts you name and saves them straight into one folder.
:::

## Download the whole project as a ZIP

1. Open the project on flow.google.com.
2. Click **⋮** (More options) at the **top right** of the page, next to the settings gear. Not the **⋮** next to the project name, which only has Rename, View trash and Delete.
3. Choose **Download project**.
4. Flow asks for confirmation and tells you how many items will be downloaded. Click **Download**.

![Google Flow's Download project dialog: 2 items will be downloaded in a ZIP file. Large projects can take a while.](/assets/img/guides/flow-download-project-dialog.webp "The confirmation dialog. Flow counts the items and warns that large projects can take a while.")

What we found when we tested it on a small project with two generated images and one saved character:

- **One ZIP file**, named after the project (ours was `Dec 15 - 01_44.zip`).
- **The generated results only.** Both images were inside; the character's portrait and body images were not.
- **Original size.** The images came as JPG files at the size the model made them (1376 × 768 for our 16:9 Nano Banana 2 Lite images), not upscaled.
- **File names from the card titles,** plus a short code, for example `Riding_bicycle_through_city_street_67ce07fb.jpg`.
- **No folders, prompts or settings** inside the ZIP.

Our test project had no videos, so we cannot yet confirm how videos are packed. If you need the prompts and settings too, Google's help explains a full account export through Google Takeout, which includes prompts, projects and characters as JSON files.

## Download one result (and choose the size)

Every image and video in a Flow project is a card in the grid. Hover over a card and three small buttons appear in its top-right corner: a heart (Favorite), an arrow (Reuse prompt) and **⋮** (More). The Download option is in the **⋮** menu.

1. Open your project on flow.google.com.
2. Hover over the image or video you want.
3. Click **⋮** in the card's top-right corner.
4. Hover over **Download** and pick a size.

![The Download menu on an image card in Google Flow, with 1K, 2K and 4K sizes](/assets/img/guides/flow-download-menu.webp "The Download menu on an image card. 4K needs a higher Google AI plan.")

Use this when you only need a few results, or when you want an upscaled size: the project ZIP gave us original sizes only.

## Which size should you choose?

The sizes depend on whether the card is an image or a video, and on your Google AI plan. In our account the menu offered:

| Card | Option | What you get |
|---|---|---|
| Image | 1K | Original size |
| Image | 2K | Upscaled |
| Image | 4K | Upscaled (needs a higher plan; shows an Upgrade button) |
| Video | 270p | Animated GIF |
| Video | 720p | Original size |
| Video | 1080p | Upscaled |
| Video | 4K | Upscaled (needs a higher plan) |

**Our rule of thumb:**

- **For editing or reposting:** take the original size (1K images, 720p videos). It downloads fastest and is the real output of the model.
- **For a sharper final file:** choose an upscaled size for the few results you actually publish. Upscaling does not add real detail the model never made, so there is little point upscaling everything.
- **For a quick preview in a chat or a doc:** a video's 270p Animated GIF is handy.

![The Download menu on a video card in Google Flow, with GIF, 720p, 1080p and 4K options](/assets/img/guides/flow-video-download-menu.webp "Video cards offer an animated GIF, the original 720p and upscaled sizes. The same menu also has Add to scene and Publish to YouTube.")

## Downloading only some results: a faster routine

**Download project** takes everything. If you only want some of the results, or want them in an upscaled size, you use the card menu. For a few dozen cards, these habits save a lot of time:

1. **Filter first.** Use the **Images** or **Videos** button in the bar at the top of the project (or press Shift + I / Shift + V) so you are not hunting through mixed results. (Each button appears once the project has that kind of result.)
2. **Pick the keepers.** Click the heart on the results you like, then download only those.
3. **Work in one direction.** Go through the grid row by row so you do not miss or repeat a card.
4. **Rename as you go.** Downloaded files get generic names. Rename them right after each download, or number your prompts (see below) so the order is clear.
5. **Check your browser's download folder.** Chrome may ask where to save each file. To stop that, turn off "Ask where to save each file before downloading" in Chrome's download settings.

## Keep your files in order

In the project ZIP, Flow names each file after the card's title, which Flow writes itself (our "@Mira sitting in a cozy café" prompt became `Mira_holding_coffee_in_café_…jpg`). The files then sort alphabetically, not in the order you made them. Two simple habits help:

- **One project per job.** A separate Flow project for each video or client means each ZIP holds exactly one job.
- **Rename the keepers right away.** After unzipping, give the files you will actually use names like `01-opening.jpg`, `02-cafe.jpg`, so your shot order is clear.

## When a downloader extension still helps

For most people, **Download project** is now the simplest way to save everything. A downloader extension is useful if you want the files to follow your prompt order instead of Flow's titles.

Our free extension, [Auto Everything Flow](https://chromewebstore.google.com/detail/auto-everything-flow-auto/pklocmmjbncflpkopogbfoimombnkbae), adds a **Downloader** to a side panel next to Flow. It scans the open project and saves every image or video into one folder on your computer. If you start each prompt with a number, such as `01 - lighthouse at sunset`, the files sort in the same order as your shot list.

![The Auto Everything Flow Downloader panel and a downloads folder with numbered files](/assets/img/bulk-download.webp "The Downloader in the Auto Everything Flow side panel.")

The free plan downloads up to 10 files every 24 hours; Pro has no extension limit. Everything runs in your own Chrome and your own Flow account.

## Common questions

### Does Google Flow have a "download all" button?

Yes. It's called **Download project**, in the **⋮** menu at the top right of a project. It saves the project's results as one ZIP file. In our test it included the generated images at their original size, but not the character images.

### Why can't I choose 4K?

4K upscaling depends on your Google AI plan. When it is not included, the option is greyed out with an Upgrade button.

### Are downloads free?

The Download menu in our account showed no credit cost for any size; only 4K was locked behind a higher plan. Google can change plans and limits, so watch for messages in your own Flow account.

### Can I download from a shared project?

That depends on what the owner shared with you. If you do not see the **⋮** menu or the Download option, ask the owner to download the files or give you access.
