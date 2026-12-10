---
title: YouTube Tracking explained
description: Read the YouTube Tracking page, filter and sort your videos, and record what each one costs.
draft: true
order: 1
---

**[YouTube Tracking](https://app.trakyo.io/youtube)** lists every video on the channels you have connected and shows what each one brought in: clicks, opt-ins, bookings and cash. It is also where you create and fix the tracking links that sit in your video descriptions.

:::note[Everything that is not a video description is tracked elsewhere]
Your channel bio, pinned comments, videos under three minutes, live streams and links you send in DMs belong in Custom Tracking. Learn more about **[Custom tracking](/docs/help/custom-tracking/overview)** here.
:::

A tracking link in a description, also called a **deeplink**, needs to be unique to that video so you can see conversions per video. One link reused across the channel tells you that YouTube converted, not which video did.

:::warning[Before you start]
- **The channel owner connects the channel.** YouTube only grants this at owner level, so the owner has to do it from their own login. Nobody shares a password.
- **Your tracking domain is connected.** Your links are served from your own subdomain, such as `go.yourdomain.com`. If different destinations sit on different domains, connect each one so a link reads like the page it opens.
:::

---

## What's inside

![The YouTube Tracking page](./youtube-tracking-page.png)

At the top are **Today**, **Yesterday**, **Last 7 days**, **Last 30 days** and **All time**, plus a calendar for a range of your own. Everything on the page follows the range you pick.

Under that are four totals for that range: **Cash Collected**, **Bookings**, **Opt-ins** and **Clicks**, each with the change against the range before it. The ⓘ on each one explains what it counts.

Below the totals:

- **Search videos by title** — finds a video by any part of its title.
- A banner for **Manage tracking**, which works across all your videos at once. Learn more about **[Manage YouTube video tracking](/docs/help/youtube-tracking/manage-tracking)** here.
- A line saying **only videos longer than 3 minutes are shown**. Anything shorter is tracked as a custom content item instead — see below.
- The count, such as **Showing 1 - 50 of 55 videos**, with page numbers underneath.

**Watch tutorial**, top right, plays a walkthrough of the page.

### Filter videos

![The Filter videos dialog](./filter-videos.png)

**Filter videos** narrows the list. You can combine any of these:

- **Channels** — all of them, or one of the channels you have connected.
- **Privacy** — **Public**, **Unlisted** or **Private**.
- **Link status** — **Has links in description** (tracking links present and detected in the description), **Links not in description** (tracking links exist but are missing from the description) or **Missing links** (no tracking links created for this video yet).
- **YouTube upload date** — when the video went up, not when it earned.
- **Links in description** — **0 links**, **1 link**, **2–4 links** or **5+ links**. This counts only tracking links currently in the description. Pick one range; click it again to clear it.

**Reset** clears everything, **Apply** runs it.

:::tip[Find the gaps first]
Filter to **Public** plus **Missing links**. That is the list of videos your audience can watch right now that cannot credit a single sale.
:::

### What the tags on a video mean

![Videos with different tracking states](./video-tags.png)

Every video carries a tag in its top-left corner, and the card is tinted to match.

- **N links**, green — the video has that many tracking links, and they are in the description. Nothing to do, as long as that number matches the number of links in the video's description on YouTube.
- **Wrong video's links**, amber — the description contains links that belong to a different video, so this video's sales are being credited to that one. The card says how many, and opening the video lets you replace them.
- **Missing links**, red — no tracking link for this video yet, with **Add links now!** next to it. Until you add one, nothing this video earns can be traced back to it.

A **Private** or **Unlisted** tag in the top-right corner is the video's privacy on YouTube, not a tracking state.

:::warning[Where "Wrong video's links" comes from]
Almost always, somebody copied an older video's description into a new upload. The tracking link came with it, so the new video's clicks, bookings and cash land on the old video. Keep a description template that holds your plain, untracked destination URLs, and start every upload from that.
:::

### Sort by

**Sort by**, above the list, reorders the videos. It opens on **Upload date (newest)**.

- **Upload date (newest)** and **Upload date (oldest)**
- **Title (A → Z)** and **Title (Z → A)**
- **Views (high → low)** and **Views (low → high)**
- **Links (high → low)** and **Links (low → high)**
- **Revenue (high → low)**
- **Bookings (high → low)**
- **Opt-ins (high → low)**
- **Link clicks (high → low)**

:::tip[The two that pay]
**Revenue (high → low)** puts your earners at the top, so you can see what to make more of. **Links (low → high)** brings up the videos with the fewest tracking links, which is usually the work you started and never finished.
:::

### Cards or Table

The **Cards** and **Table** buttons switch how the same videos are laid out.

**Cards** is the default: a thumbnail per video with its tag, views, age and whatever it has earned.

![The same videos in Table view](./table-view.png)

**Table** puts one video per row with columns for **Channel**, **Views**, **Conversions**, **Published**, **Duration**, **Privacy** and **Deeplinks**. It is the faster view when you are scanning a lot of videos for one thing — every tracking state sits in a single column instead of being spread across thumbnails.

### Spend

![The Spend on YouTube dialog](./spend-on-youtube.png)

**Spend**, top right, records what the channel costs you — an editor, a sponsorship, a retainer. The dashboard then puts it against bookings, new customers and revenue.

**Applies to** decides what the amount covers:

- **The whole source** — one amount for everything YouTube does.
- **One content item** — a single video, post or link with its own cost.

Enter the **Amount** and **Currency**, and add an optional **Note** so you remember what it was for.

**Dates** are optional. Left as they are, the amount counts in full whatever dates the dashboard is showing. **Add dates** spreads it evenly over the range you give instead.

:::note[Meta ad spend is already there]
Meta ad spend syncs on its own. You do not enter it here.
:::

### Spend and performance for one video

![The two buttons on a video row](./row-actions.png)

Each video has two buttons of its own — in the **Deeplinks** column in Table view, and in the corner of the card in Cards view.

- The **bar chart** opens that video's performance on the dashboard, filtered to it.
- The **coins** open the same Spend dialog as above, already set to that one video. Use it for a video that cost something on its own: a paid edit, a sponsored shoot, a thumbnail designer.

### Refresh videos

**Refresh Videos**, top right, pulls the latest list from YouTube straight away: new uploads, changed titles, changed privacy. Trakyo syncs on its own as well, so use this when you have just published something and want it on the page now rather than waiting.

---

## What this page does not cover

YouTube Tracking works on video descriptions. Four things sit outside it, and each has a way round.

### Videos under three minutes

They do not appear on this page. Make a tracking link for them in Custom Tracking and paste it into the description on YouTube yourself.

### Shorts

A Short cannot carry a tracking link at all. YouTube does not allow outbound links in Shorts — the only link a Short can hold is one to another YouTube video. There is no workaround; use the Short to send people to a long video that does carry your link.

### Pinned comments

You add these on YouTube yourself, and there are two ways to do it:

- **Copy the tracking link out of the video's description** and paste it into the comment. The lead is credited to that video, but you will not be able to tell whether they clicked in the description or in the comments.
- **Make a separate link in Custom Tracking** for the comment. More work, and it tells you the click came from the comments. Worth it only if that distinction actually changes what you do.

### Live streams

A live stream is not an uploaded video yet, so you cannot make a link for it from this page until the stream has finished and the recording is up.

Track it in Custom Tracking instead, under your custom YouTube source, with a separate content item for the **description** and another for the **link you drop in the chat** while streaming.

- **Streaming often** — make one content item for live-stream descriptions and one for live-stream chat, and reuse those two links every time.
- **Streaming occasionally** — make a new content item per stream, named so you can find it later, such as `Live stream — 12 Mar — description`, plus one for that stream's chat link.
- **Different guest each time** — make a content item per stream even if you stream often, so you can see which guest brought in the most.

---

## How this page is typically used

- Filter to **Missing links** and work the list down to nothing.
- Give every video a tracking link of its own, so you can see attribution per video.
- Sort or scan for the videos that earn, and make more of those.
- Put what a video cost next to what it brought back.

---

:::info
Learn more about **[Inside a YouTube video](/docs/help/youtube-tracking/inside-a-video)** here.
:::
