---
title: How to Download All Images and Videos from Google Flow
description: Google Flow has no "download all" button. Here is how to save every image and video from a Flow project, which sizes to pick, and how to do it in bulk.
category: Downloads and workflows
published: 2026-12-14
updated: 2026-12-14
verified: 2026-12-14
related: run-many-prompts-in-google-flow, connect-chatgpt-claude-gemini-to-google-flow
---
You made 40 images and a dozen videos in a Google Flow project, and now you want them all on your computer. Flow lets you download each result, but it has no "select all" or "download all" button. This guide shows the fastest way to do it by hand, which size to choose, and how to download a whole project at once.

> **Quick answer:** open the **⋮** menu on a card, choose **Download**, then pick a size. Repeat for each card. To save a whole project in one go, you need a bulk downloader such as a Chrome extension.

## Where the Download button is

Every image and video in a Flow project is a card in the grid. Hover over a card and three small buttons appear in its top-right corner: a heart (Favorite), an arrow (Reuse prompt) and **⋮** (More). The Download option is in the **⋮** menu.

1. Open your project on flow.google.com.
2. Hover over the image or video you want.
3. Click **⋮** in the card's top-right corner.
4. Hover over **Download** and pick a size.

![The Download menu on an image card in Google Flow, with 1K, 2K and 4K sizes](/assets/img/guides/flow-download-menu.webp "The Download menu on an image card. 4K needs a higher Google AI plan.")

The project menu next to the project name (**⋮** at the top left) only has Rename, View trash and Delete. There is no project-wide download there.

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

## Downloading many files by hand: a faster routine

If you only need a handful of results, the card menu is fine. For a few dozen, these habits save a lot of time:

1. **Filter first.** Use **Images** or **Videos** in the left sidebar so you are not hunting through mixed results. (The Videos entry appears once a project has videos.)
2. **Pick the keepers.** Click the heart on the results you like, then download only those.
3. **Work in one direction.** Go through the grid row by row so you do not miss or repeat a card.
4. **Rename as you go.** Downloaded files get generic names. Rename them right after each download, or number your prompts (see below) so the order is clear.
5. **Check your browser's download folder.** Chrome may ask where to save each file. To stop that, turn off "Ask where to save each file before downloading" in Chrome's download settings.

## Keep your files in order

Downloaded files often get names that don't tell you which shot they are, and after a few dozen downloads the folder is hard to sort. Two simple tricks help:

- **Number your prompts.** Start each prompt with a number, such as `01 - lighthouse at sunset`. Files then sort in the same order as your story or shot list.
- **One project per job.** A separate Flow project for each video or client keeps downloads from getting mixed up.

## Download a whole project at once

Clicking through dozens of menus gets slow. Flow has no built-in bulk download, so people use a browser extension for this.

Our free extension, [Auto Everything Flow](https://chromewebstore.google.com/detail/auto-everything-flow-auto/pklocmmjbncflpkopogbfoimombnkbae), adds a **Downloader** to a side panel next to Flow. It scans the open project and saves every image or video into one folder on your computer. If you numbered your prompts, the files sort in the same order.

![The Auto Everything Flow Downloader panel and a downloads folder with numbered files](/assets/img/bulk-download.webp "The Downloader in the Auto Everything Flow side panel.")

The free plan downloads up to 10 files every 24 hours; Pro has no extension limit. Everything runs in your own Chrome and your own Flow account.

## Common questions

### Why can't I choose 4K?

4K upscaling depends on your Google AI plan. When it is not included, the option is greyed out with an Upgrade button.

### Are downloads free?

The Download menu in our account showed no credit cost for any size; only 4K was locked behind a higher plan. Google can change plans and limits, so watch for messages in your own Flow account.

### Can I download from a shared project?

That depends on what the owner shared with you. If you do not see the **⋮** menu or the Download option, ask the owner to download the files or give you access.
