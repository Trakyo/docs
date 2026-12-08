---
title: Custom tracking explained
description: Make a tracking link for everything that is not a YouTube video description.
draft: true
order: 1
---

**[Custom Tracking](https://app.trakyo.io/custom-tracking)** is where you make tracking links for everything that is not a YouTube video description: your YouTube channel bio and pinned comments, videos under three minutes, your Instagram bio, the links your setters send in DMs, email CTAs, QR codes, posts on any platform, and buttons on your own pages.

A link you make here is called a **deeplink**. When someone clicks it, Trakyo records the click, and when that person later opts in, books or pays, the clicks they made before become part of their journey.

:::note[YouTube video descriptions are tracked separately]
Learn more about **[YouTube Tracking](/docs/help/youtube-tracking/overview)** here.
:::

---

## How it is organised

Two levels, from broad to specific:

1. **Source** — the channel. *Instagram*, *Newsletter*, *TikTok*, *Webinars*, *Sales Team*.
2. **Content item** — the exact placement inside that channel. *Bio link*, *Welcome email #1*, *Story CTA*.

Each tracking link belongs to one content item, and each content item sits in one source. Your reports read back the same way, so naming each one clearly is what makes them useful six months later.

:::tip[Two ways round]
You can start from the link and pick the source and content item as you go, or create the content item first and then make its link. Either way, a tracking link is always assigned to one content item.
:::

---

## What's Inside

![The Custom Tracking page](./custom-tracking-page.png)

At the top are **Today**, **Yesterday**, **Last 7 days**, **Last 30 days** and **All time**, plus a calendar for a range of your own. Everything on the page follows the range you pick.

Under that are four totals for that range: **Cash Collected**, **Bookings**, **Opt-ins** and **Clicks**. The ⓘ on each one explains what it counts.

**+ Create a deeplink** in the middle starts a new link.

### Change where links go

**Change where links go** sends every link pointing at one URL somewhere else instead. The short links themselves do not change, so everywhere you have already posted them — printed QR codes included — keeps working, and their past clicks keep their history.

![Changing where links go](./change-where-links-go.png)

Pick the destination they go to now: search your destinations, or paste the URL. Each one in the list shows how many links point at it. Then give the new destination and click **Change links**.

---

## Sources

The **Sources** list is the rest of the page, with the number of sources in the heading. **Search by name, deeplink or URL** finds a source, a content item or a single link, and clicking a source opens it to show its content items and their links.

### Cards or Table

**Cards** gives each source a tile with its name and how much is in it, as *items · links*. It is the quicker one to scan when you have a few sources.

**Table** puts the same sources in rows, with **Items**, **Links** and **Created** in columns of their own, so you can see at a glance which channels you have actually built out and when. Each row ends with actions to edit or delete that source.

### Sort by

**Sort by** reorders the list in either layout:

- **Name (A → Z)** and **Name (Z → A)**
- **Items (high → low)** and **Items (low → high)**
- **Links (high → low)** and **Links (low → high)**
- **Created (newest)** and **Created (oldest)**

:::tip[Find what you have neglected]
Sort by **Links (low → high)** to bring up the sources with barely any links in them. Those are usually the placements you meant to track and never finished.
:::

### Add a source

**Add Source** asks for a name, and that is all that is required.

![Creating a source](./create-source.png)

Underneath are templates you can click instead of typing: **Instagram**, **Newsletter**, **Custom YouTube**, **Sales Team**, **LinkTree** and **Meta Ads**. Each one fills in the name for you.

:::tip[Name the channel, not the link]
A source is the place the traffic comes from, so **Instagram** or **Newsletter** is the right level. Keep the detail for the content item.
:::

---

## Create a deeplink

Two ways to the same link: start from the link, or start from the content item.

### Start from the link

**+ Create a deeplink** opens a four-step panel — **Destination**, **Source**, **Content**, **Link details**. Each step you finish stays listed at the top, so you can see what the link is for as you go.

#### 1. Destination

Paste the URL you want people to land on: a sales page, a Calendly booking page, a YouTube video, anything with an address.

![Where the deeplink sends people](./deeplink-destination.png)

Keep any UTM parameters you already use — they travel with the link. Click **Next**.

#### 2. Source

Pick the channel you will share the link on, or click **+ Create a new source**.

![Choosing the source](./deeplink-source.png)

#### 3. Content

Now the piece of content inside that source — the specific post, email or asset the link will live in. Pick one, or click **+ Create a new content item**.

![Choosing the content item](./deeplink-content.png)

#### 4. Link details

Last, the link itself.

![The link details](./deeplink-link-details.png)

**Domain** is the one your visitors will see, and your tracking subdomain is selected for you.

**Custom slug (optional)** is the part after the slash. Lowercase letters, numbers and hyphens only; leave it empty and Trakyo generates an ID for you. Use a phrase that makes people want to click — `apply`, `free-guide`, `masterclass`.

:::warning[Every slug is unique]
A slug can only be used once in your account. To reuse the same phrase in several places, add a suffix for where the link lives: `apply-ig`, `apply-yt`.
:::

**Social Preview (Open Graph)** is what people see when the link is expanded in a DM, or in WhatsApp, Slack or Discord. Upload your brand image, then add a **Preview title** and a **Preview description** so the link arrives looking like yours instead of a bare address.

:::note[The preview image]
1200 x 630px is the recommended size. Max 5MB, as PNG, JPEG, WebP or GIF.
:::

Then copy the link, and put it wherever the old link was.

### Start from the content item

Make the content item first, then its link.

**Add Content Item** asks for a name. **Name** is the only thing required, and three optional fields sit underneath — worth filling in when more than one person works in the account.

![Adding a content item](./add-content-item.png)

- **Description** — an internal note about what this placement is.
- **Reference URL** — where the link is published, so a teammate can go and look at it.
- **Publication date** — when it went live.

Click **Add**, then open the content item and click **New deeplink**.

![A new deeplink inside a content item](./content-item-new-deeplink.png)

Give it the destination and the domain, open **Custom slug** and **Social Preview** if you want them, and click **Create deeplink**. The content item lists every link it holds, and **Edit** and **Delete** at the top act on the content item itself.

---

## Check it worked

1. Open the deeplink in a private window.
2. Confirm it lands on the right page.
3. Opt in or book, as a test lead.
4. Open **[Leads](https://app.trakyo.io/leads)** and find that lead.
5. The journey should show the click, with the source and content item you just created, and then the opt-in or booking.

:::note[If the click shows but the opt-in does not]
The page the link lands on is missing the tracking script. Learn more about **[adding the tracking script](/docs/help/custom-domains/add-tracking-script)** here.
:::

---

## Add your spend

What you pay for a channel — an editor, a sponsorship, a retainer — goes in against it, and the dashboard puts it next to the bookings, new customers and revenue that channel brought.

![Adding spend on a source](./spend-source.png)

**Applies to** decides what the amount covers:

- **The whole source** — one amount for everything that source does.
- **One content item** — a video, a post or a link with its own cost. Pick the content item from the dropdown underneath.

![Spend on one content item](./spend-content-item.png)

Then fill in the **Amount** and its **Currency**, and a **Note** if you want to remember what the money was for. **Save spend**.

**Dates** are optional. Left as they are, the amount counts in full whatever dates the dashboard is showing. **Add dates** spreads it evenly over the range you give instead.

:::note[Meta ad spend is already there]
Meta ad spend syncs on its own. You do not enter it here.
:::

---

## How this page is typically used

- Make a link for every placement you publish, so nothing arrives without a source.
- See which channel brings the cash, not only the clicks.
- Give each setter their own content item, so you can tell who books.
- Find a link again, months later, by searching for its destination URL.
- Put what a channel costs next to what it brought back.

:::warning[Never reuse one deeplink in two places]
The clicks are credited to whatever the link was made for. Pasting an old description or an old bio link into a new placement quietly credits the new traffic to the old one. Make a new deeplink instead.
:::

:::warning[One link per person, for setters]
When several leads are booked from the same browser through one shared link, their bookings can land on the wrong lead or arrive with no source at all. Give each setter their own content item and their own link.
:::

---

:::info
Learn more about **[Leads](/docs/help/leads/overview)** here.
:::
