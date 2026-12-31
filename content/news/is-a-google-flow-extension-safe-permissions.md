---
title: Is a Google Flow Extension Safe? What the Permissions Mean
description: What a Google Flow extension can see, what each Chrome permission means, five warning signs, and a two-minute check before you install one. With our own list open.
published: 2026-12-29
updated: 2026-12-29
checked: 2026-12-29
tag: Safety
image: /assets/img/news/is-a-google-flow-extension-safe-permissions-cover.webp
image_alt: News cover with the words Is it safe, a glass shield and a key in front of a laptop
time: 12:10
related: automate-google-flow-without-coding, run-many-prompts-in-google-flow, google-flow-unusual-activity-error
---
An extension for Google Flow works inside your signed-in Google account page. It clicks, types and downloads for you. So it is right to ask: what else can it do?

The short answer: **it depends on which websites it asks for, and you can check that in two minutes.** This page shows how. We use our own extension as the example, because we know exactly what it asks for and why.

*Full disclosure: we make Auto Everything Flow, a Chrome extension for Google Flow. It is not a Google product. Use the same checks on ours as on any other.*

:::cta
**Put ours to the test.** Auto Everything Flow is free to try, never asks for your Google password and names every permission in its store description.
:::

## The one line that matters most

When you install an extension, Chrome shows a box with what it can do. Look for this sentence:

- **"Read and change your data on flow.google.com"** means it can only work on the Flow page. That is what a Flow tool needs. Often a second address stands there: the maker's own server, for sign-in and plans. Ours shows flow.google.com and supabase.co.
- **"Read and change all your data on all websites"** means it could also see your email, your bank and everything else you open. A Flow tool does not need that.

If a tool made only for Flow asks for all websites, stop there and look for another one.

## What each permission is for

This is the full list our extension asks for in version 10.1, in plain words. Other Flow extensions ask for a similar list, so you can use it to compare.

| Chrome calls it | What it is used for |
|---|---|
| flow.google.com | Writing your prompts into Flow, reading which images and videos are finished |
| our own server (supabase.co) | Sign-in, your plan and your daily limit |
| scripting, tabs, activeTab | Finding your open Flow tab and working in it |
| downloads | Saving your images and videos into a folder |
| storage | Keeping your prompt lists and settings on your computer |
| sidePanel | Showing the panel next to Flow |
| notifications | Telling you that a long job has finished |
| alarms | Waking up on time while a job waits |
| identity | The "Sign in with Google" button |

Two things are missing on purpose: there is no access to all websites, and there is no "debugger" permission, which would give an extension very deep control over a page.

## What a Flow extension can see

Be realistic about this. A tool that fills in Flow for you **can see your Flow page**: your prompts, your thumbnails and your project names. It could not do its work otherwise.

The real question is what leaves your computer. Look for a clear answer in the privacy policy. In our case:

- Prompt lists and settings stay in your browser.
- Your images and videos go straight from Google to your Downloads folder, not through us.
- Our server knows your account, your plan and how many jobs you used.
- If you connect an AI app, the jobs that app sends pass through our server, because that is how they reach your browser. Letting the AI see small previews is **off** until you switch it on.

You can read all of it in our [privacy policy](/privacy-policy.html).

## Does it need your Google password?

No. **No extension should ever ask you to type your Google password into its own window.** You are already signed in to Flow in Chrome, and the extension works in that open page.

If a tool wants you to sign in for its own account, a normal Google sign-in window opens and shows the google.com address. The tool then learns your email address, not your password.

## Five warning signs

1. **It wants access to all websites** although it only works in Flow.
2. **It promises free credits, unlimited videos or a way around Google's limits.** Nobody can sell you that honestly. It can cost you your account.
3. **You have to load it by hand** from a zip file in a chat group. Then no store has checked it, and it does not update itself.
4. **There is no privacy policy**, or it does not mention Flow at all.
5. **It asks for your password, cookies or an access token.** Close the page.

## The two-minute check

1. Open the extension's page in the Chrome Web Store.
2. Look at the developer's name, the website and when it was last updated. Flow changes often, so a tool that was not updated for half a year is probably broken.
3. Open **Privacy practices** on that page and read what data is collected.
4. Click **Add to Chrome** and read the box before you confirm. You can still cancel.
5. Later, open `chrome://extensions`, choose **Details**, and check **Site access**. You can switch an extension off there at any time.

## Can Google block my account?

We cannot speak for Google. Here is what we do know:

- Flow limits how fast you can send requests, with or without an extension. Too many at once brings the message ["You're requesting generations too quickly"](/guides/google-flow-requesting-generations-too-quickly.html).
- So a good tool waits between prompts. Do not set that wait to the lowest number for a hundred prompts.
- Your content is still checked by Google's rules. An extension does not change that, and should not promise to.

If Flow ever acts strangely, switch all extensions off, ours too, and try one generation. That tells you quickly where the problem is.

## The bottom line

A Flow extension is reasonable to use when it only asks for Flow, comes from the Chrome Web Store, explains its permissions and makes no magic promises. Take the two minutes before you install.

If you want to try ours with these checks in hand: [Auto Everything Flow in the Chrome Web Store](https://chromewebstore.google.com/detail/pklocmmjbncflpkopogbfoimombnkbae?utm_source=autoeverythingflow.com&utm_medium=site&utm_campaign=news-safe). The free plan sends 10 prompts and downloads 10 files every 24 hours, and no card is needed.
