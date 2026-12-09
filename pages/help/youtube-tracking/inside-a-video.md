---
title: Inside a video
description: Edit a description, track the links already in it, or build a deeplink by hand.
draft: true
order: 2
---

Clicking a video on the **[YouTube Tracking](https://app.trakyo.io/youtube)** page opens **Video Details**. This is where you work on one video: its description, the links in it, and the tracking links pointing at it.

---

## What's inside

![The Video Details window](./video-details.png)

The bar across the top is the video's record: views, the date it went up, what it has produced so far, and its clicks.

On the left are the video itself and its **Description**, exactly as it reads on YouTube.

On the right are the links: an amber panel for anything untracked, and the **Deeplinks** list underneath.

---

## Edit the description by hand

The pencil on the **Description** box lets you rewrite the description here and save it back to YouTube, so you do not have to open YouTube Studio for a small change.

Use it for wording. For adding or swapping links, the buttons below do the same job without you touching the text.

---

## Track all

When the description has plain, untracked URLs in it, they appear in the amber panel at the top with a count, such as **3 untracked links**.

1. Leave ticked the links you want tracked, and untick any you do not — a link to your own homepage is usually worth tracking, a hashtag credit is not.
2. Click **Track all**.

Trakyo makes a tracking link for each one on your tracking domain, and swaps it into the description in place of the original. The destination does not change; only the link your audience clicks does.

:::tip[This is the fastest route]
Publish the video with your plain destination URLs in the description, then open it here and click **Track all**. You never have to paste a tracking link by hand.
:::

---

## Replace another video's links

If the video is tagged **Wrong video's links**, the description contains tracking links that belong to a different video, and everything this video produces is being credited to that one. The usual cause is a description copied from an earlier upload.

Open the video and replace them with links of its own. Once that is done the tag turns green and the credit lands where it belongs.

:::warning[Past clicks stay where they were]
Replacing the links fixes the video from now on. Clicks and sales already recorded against the other video stay there.
:::

---

## Create a deeplink by hand

**+ Create deeplink**, above the list, makes a tracking link yourself rather than from a URL already in the description. Use it when the link is not in the description yet, or when you want a custom slug or a branded preview.

### 1. Destination

![Step one of the deeplink wizard](./deeplink-destination.png)

**Where should this deeplink send people?** is the final URL visitors land on — a sales page, a Calendly booking, another video. Paste it and click **Next**.

### 2. Link details

![Step two of the deeplink wizard](./deeplink-link-details.png)

**Which domain should this deeplink live on?** is the domain your visitors will see. If you have connected more than one, pick the one that matches the destination: a link that reads like the page it opens looks right to your audience.

**Custom slug (optional)** is the end of the link, so `go.yourdomain.com/apply` instead of a generated ID. Lowercase letters, numbers and hyphens only. Leave it empty and Trakyo generates one.

:::warning[Every slug is unique]
A slug can only be used once in your account. To reuse the same phrase in several places, add a suffix for where the link lives: `apply-yt`, `apply-ig`.
:::

**Social Preview (Open Graph)** sets the image, title and description that appear when the link is pasted somewhere that expands it — a DM, a chat, a post. Worth doing for links your setters send by hand.

:::note[The preview image]
1200 x 630px is the recommended size. Max 5MB, as PNG, JPEG, WebP or GIF.
:::

**Create deeplink** finishes it. The new link appears in the **Deeplinks** list, and you still need it in the description — paste it in, or use **Track all** on the plain URL instead.

---

## The Deeplinks list

Every tracking link for the video is listed underneath, each showing:

- The short link itself, with a button to copy it.
- Whether the link was **found in the video description**.
- The **Destination** it currently points at.
- A QR code, a pencil to edit it, and a bin to delete it.

:::note[Changing a destination does not break the link]
Editing a deeplink's destination keeps the short link exactly as it is, so anything you have already posted, and any printed QR code, carries on working. To move a destination across many videos at once, use **Change where my links go** in Manage tracking.
:::

---

## Check it worked

1. Open the video on YouTube and confirm the description link points at your tracking domain.
2. Click it in a private window and confirm it lands on the right page.
3. Opt in or book as a test lead.
4. Open **Leads** in Trakyo and confirm the journey names that video.

:::note[Clicks on a brand-new link can look high]
Platforms check new links automatically when they first see them. The first few clicks on a fresh link are often not people.
:::

---

:::info
Learn more about **[Manage tracking](/docs/help/youtube-tracking/manage-tracking)** here.
:::
