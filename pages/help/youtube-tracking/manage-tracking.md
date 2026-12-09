---
title: Manage tracking
description: Track, rewrite or redirect the links across your whole channel at once, and keep new uploads tracked automatically.
draft: true
order: 3
---

**Manage tracking**, at the top of the **[YouTube Tracking](https://app.trakyo.io/youtube)** page, does in one pass what you would otherwise do video by video. It is how you bring a back catalogue under tracking, change a call to action everywhere, move a destination, and keep new uploads from slipping through.

---

## What's inside

![The Manage tracking menu](./manage-tracking.png)

Four options, each working across all your videos:

- **Track the links in my videos** — put tracking links into descriptions in bulk.
- **Change text in all my videos** — find and replace wording across descriptions.
- **Change where my links go** — point existing tracking links at a new destination.
- **Track new videos automatically** — a rule that runs every hour on new uploads.

You see a preview before anything changes on YouTube.

:::warning[Try it on one channel first]
Every option here edits real descriptions on YouTube. If you have more than one channel, run it on the smallest one, check a couple of videos, then run the rest.
:::

---

## Track the links in my videos

![The bulk update window](./bulk-update.png)

This finds a URL in your descriptions and swaps it for a tracking link. If a video has no tracking link for that destination yet, one is created on the fly.

At the top, **Updating videos in** shows which channels are in scope and how many videos that is.

**Flow Type** is the choice that matters:

### Replace URLs

Finds a specific URL in descriptions and replaces it with a tracking link. This is the one for a back catalogue that already carries your plain booking or opt-in link.

- **URL to Find** — the URL already in the descriptions.
- **Match hostname only (ignore paths)** — treats `yourdomain.com/a` and `yourdomain.com/b` as the same thing, so every link to that site is caught.
- **Preserve each video's query parameters** — leave this off and every matching video points at the single destination you give below, with each video's own query string and fragment dropped.

### Add Tracking Link

Puts a tracking link on videos that do not already have one, rather than replacing anything. **Prepend Text** lets you set the line that goes in front of it, such as `Book a call:` — the text and link are added at the top of the description.

### The rest of the form

- **Filter Videos by Privacy** — restrict the run to **Public Only**, for instance. The count underneath tells you how many videos that leaves.
- **Destination URL** — where the tracking link sends people.
- **Default Domain** — the domain used to create tracking links for videos that do not have one yet.

The button at the bottom names the number it is about to change, so read it before you click.

:::note[Large channels take a while]
A few hundred videos can take 20–30 minutes to work through, because each description is an individual call to YouTube. You can leave the page.
:::

---

## Change text in all my videos

![Find and replace across descriptions](./find-replace.png)

This is a text tool, not a link tool. It finds a block of text across your descriptions and replaces it — an old CTA, a footer, an expired promo code, a sponsor mention. Paste in whole multi-line blocks; newlines are matched literally.

1. Pick a **Channel**, or leave it on all of them. The line underneath says how many videos are being searched.
2. Put the text to find in **Find**.
3. Put the new text in **Replace with**, or leave it empty to delete the matched block.
4. Click **Apply**.

Four options sit underneath:

- **Plain text** — the text is matched exactly as typed. Use this unless you have a reason not to.
- **Regex** — the text is read as a search pattern. See below.
- **Case sensitive** — `Subscribe` stops matching `subscribe`.
- **Whole word** — `apply` stops matching `applying` or `reapply`.

### A word on Regex

![The same window in Regex mode](./find-replace-regex.png)

Regex, short for regular expression, is a small pattern language for describing text rather than typing it out. A few pieces cover most of what you will need:

- `.` is any single character, and `.*` is any run of characters. `Code: .*` matches a promo code line whatever the code is.
- `\b` marks a word boundary, so `\bsubscribe\b` matches the word on its own but not `subscriber`.
- `|` means or, so `webinar|masterclass` matches either word.
- Characters like `.`, `?` and `/` have their own meaning in a pattern. To match one literally, put a backslash in front: `trakyo\.io`.

:::warning[Check the count before you apply]
A pattern that is slightly too broad can rewrite every description you have. Start with the narrowest pattern you can, and keep the first run to one channel.
:::

---

## Change where my links go

![Picking the destination to move](./change-where-links-go.png)

This changes the destination behind tracking links you have already published. The short links stay exactly as they are, so everywhere you have posted them keeps working, printed QR codes keep working, and past clicks keep their history.

1. **Where do the links go now?** lists every destination in your account with the number of links pointing at it. Pick one, or paste a URL.
2. **Where should they go instead?** is the new destination.

![Both halves filled in](./change-where-links-go-2.png)

3. Click **Change links**.

This is the one to use when your funnel moves, an offer is replaced, or a booking page changes. You never re-edit a description.

:::tip[This is why tracking links are worth the setup]
Once your videos carry tracking links instead of raw URLs, moving a landing page is one change here rather than an edit to every video you have ever published.
:::

---

## Track new videos automatically

![The automations list](./track-new-videos.png)

An automation checks your latest 15 videos per channel every hour and updates descriptions that need it. It is the safety net for the weeks when nobody logs in to do it by hand.

The list shows each rule with a toggle to turn it off, **Edit**, and a bin. **+ Add Automation** makes a new one.

### Replace URLs

![Adding a Replace URLs automation](./add-automation-replace.png)

Finds a specific URL in new descriptions and replaces it with a tracking link.

- **URL to Find** — the plain URL you put in your descriptions.
- **Match hostname only** — also catches the URL when a video adds its own parameters, and each video's deeplink keeps them.
- **Destination URL** — where the tracking link points. One is created if it does not exist yet.
- **Default Domain** — the domain used for links created this way.

### Add Deeplinks to videos without them

![Adding an Add Deeplinks automation](./add-automation-add-deeplinks.png)

Makes sure every new video has a tracking link, creating one if it is missing.

- **Destination URL** and **Default Domain**, as above.
- **Prepend Text (optional)** — the line shown before the link, added at the top of the description.

:::warning[Replace URLs needs something to find]
A Replace URLs automation can only act on a description that still contains the original URL. If your upload process copies an older video's description, the tracking link comes with it, the automation finds nothing to swap, and the new video's sales go to the old one. Keep a description template with plain, untracked URLs and start every upload from that.
:::

---

## Check it worked

1. Open two or three of the videos the run touched and confirm the description reads the way you expected.
2. Click one link in a private window and confirm it lands on the right page.
3. Back on the YouTube Tracking page, filter by **Link status** and confirm the videos you meant to fix are now green.

---

:::info
Learn more about **[YouTube Tracking explained](/docs/help/youtube-tracking/overview)** here.
:::
