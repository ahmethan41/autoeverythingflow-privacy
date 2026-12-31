---
title: Google Flow "Something Went Wrong": 7 Fixes in the Right Order
description: "Oops, something went wrong" in Google Flow tells you nothing. Seven checks from quick to slow that show whether it is the page, your prompt, your images or Google.
published: 2026-12-29
updated: 2026-12-29
checked: 2026-12-29
tag: Fixes
image: /assets/img/news/google-flow-something-went-wrong-fixes-cover.webp
image_alt: News cover with the words Something went wrong, a hand putting a piece of glass back into a cracked screen
time: 13:30
related: google-flow-not-working-fixes, google-flow-prompt-blocked-policy, google-flow-video-stuck-at-99
---
"Oops, something went wrong." No number, no reason. It is the least helpful message in Google Flow, because it can stand for almost anything. Google's help page does not list it.

So do not guess. **Test.** The seven steps below are sorted so that each one rules something out. Most people are done after the third.

> **Quick answer:** reload the page before you delete anything. Then send one very easy prompt. If the easy one works, the problem is in your prompt or your images. If it fails too, it is your account or Google.

:::cta
**Which ones failed?** Connect your AI to our free Chrome extension and ask. It finds the failed prompts and sends only those again.
:::

## 1. Reload before you delete

This comes first for a reason. In Google's forum, one user points out that a card with this error **and a reload button** had in fact been finished. The page only failed to show it. They reloaded and the picture was there.

Google says something similar: generations that do not appear at first can show up after a refresh. So press F5 once, wait until all cards are loaded, and look again.

## 2. Send the easy prompt

```prompt
A red ball on a wooden table, soft daylight
```

One image, x1, no character, no reference picture. This is your thermometer:

| The easy prompt | Then the reason is | Go to |
|---|---|---|
| works | your prompt, your images or your settings | Step 3 |
| fails with the same error | your browser, your account or Google | Step 5 |
| shows another message | that message | [Our list of Flow errors](/guides/google-flow-not-working-fixes.html) |

## 3. Take things out, one at a time

Go back to the prompt that failed and remove one thing per try:

1. **The reference images.** If it works without them, add them back one by one. A photo of a real person is a good first suspect.
2. **The character.**
3. **Names.** Famous people, brands and film figures. Sometimes a filter answers with a clear message, sometimes you only see that it failed.
4. **Half of the text.** Send only the first half, then only the second. In two or three tries you know the sentence that causes it.

Do this with images, not with videos. Images cost 0 credits.

## 4. Change the settings

- **Another model.** For images, switch between Nano Banana 3 and 2.1. For video, between Omni 1.2 Flash and Veo 3.1 Lite. Models can have a bad day on their own. In July 2026, for example, many people reported failures with **avatars in Omni Flash** for several days.
- **x1 instead of x4.**
- **Shorter and smaller** for videos: 4 seconds, 360p.

## 5. Rule out your browser

If even the red ball fails:

1. Open Flow in an **incognito window** and sign in. Extensions are normally off there.
2. If it works in there, switch your extensions off at `chrome://extensions` and turn them on again one by one. Start with ad blockers and translators, and **do include ours**.
3. Turn off a **VPN or proxy**. Google gives this advice for blocked generations.
4. Use **Chrome or Edge** on a computer. Google says other browsers and phones do not work perfectly with Flow yet.

## 6. Look at the account

- Is it the right Google account? The profile picture at the top right tells you.
- Are there credits left? Same place.
- Did you make a lot today? Each image model has a daily limit.
- Do you have a second project? Try the red ball there. If it works, only the old project has a problem.

A tip about credits: Google says credits for failed generations come back within an hour. Write down the number before you test, then you can check it.

## 7. Then it is Google

If the red ball fails in another browser, in a new project, without extensions and without a VPN, stop looking. You cannot fix it from your side.

- Wait two or three hours. Do not send again and again in the meantime.
- Report it: open a project, then **⋮ › Send app feedback**. Write the time, the model and the exact message, and add a screenshot.
- Google's developer forum is not the right place. The answer there is usually to use the feedback in Flow.
- If you pay and credits are missing, contact Google One support.

Some people wrote that it took days. That is annoying, but clearing the cookies for the tenth time does not make it faster.

## If it happens in the middle of a long list

One failed picture out of fifty is normal. The mistake is to start the whole list again. Do this:

1. Let the list finish.
2. Find the failed numbers.
3. Send only those, with one small change in the text.
4. If **more than half** fail, stop and begin with step 2 on this page.

If you use our [AI connection](/ai-connection.html), you can hand that over: "Which prompts failed? Change them a little and send only those again." It cannot repair Google's side, but it saves you the search through fifty cards.

*Full disclosure: we make this extension, Auto Everything Flow. It is not a Google product, and all seven steps work without it.* If you would like to try it: [see it in the Chrome Web Store](https://chromewebstore.google.com/detail/pklocmmjbncflpkopogbfoimombnkbae?utm_source=autoeverythingflow.com&utm_medium=site&utm_campaign=news-went-wrong).

## Print this

```prompt
1 Reload.  2 Red ball.  3 Take things out.  4 Other model.  5 Incognito.  6 Account.  7 Google.
```
