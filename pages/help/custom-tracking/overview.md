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

Three levels, from broad to specific:

1. **Source** — the channel. *Instagram*, *Newsletter*, *TikTok*, *Webinars*, *Sales Team*.
2. **Content item** — the exact placement inside that channel. *Bio link*, *Welcome email #1*, *Story CTA*.
3. **Deeplink** — the link itself, pointing at one destination.

A source holds content items, and a content item holds deeplinks. Your reports read back the same way, so naming each one clearly is what makes them useful six months later.

---

## What's Inside

![The Custom Tracking page](./custom-tracking-page.png)

At the top are **Today**, **Yesterday**, **Last 7 days**, **Last 30 days** and **All time**, plus a calendar for a range of your own. Everything on the page follows the range you pick.

Under that are four totals for that range: **Cash Collected**, **Bookings**, **Opt-ins** and **Clicks**. The ⓘ on each one explains what it counts.

**+ Create a deeplink** in the middle starts a new link.

---

## Sources

The **Sources** list is the rest of the page, with the number of sources in the heading. Each card gives the source's name and how much is in it, as *items · links*.

- **Search by name, deeplink or URL** finds a source, a content item or a single link.
- **Sort by** reorders the list.
- **Cards** and **Table** switch the layout.
- **Add Source** creates one.

Click a source to open it and see its content items and their links.

### Add a source

**Add Source** asks for a name, and that is all that is required.

![Creating a source](./create-source.png)

Underneath are templates you can click instead of typing: **Instagram**, **Newsletter**, **Custom YouTube**, **Sales Team**, **LinkTree** and **Meta Ads**. Each one fills in the name for you.

:::tip[Name the channel, not the link]
A source is the place the traffic comes from, so **Instagram** or **Newsletter** is the right level. Keep the detail for the content item.
:::

---

## Create a deeplink

**+ Create a deeplink** opens a four-step panel: **Destination**, **Source**, **Content**, **Link details**.

### 1. Destination

Paste the URL you want people to land on: a sales page, a Calendly booking page, a YouTube video, anything with an address.

![Where the deeplink sends people](./deeplink-destination.png)

Keep any UTM parameters you already use — they travel with the link. Click **Next**.

### 2. Source

Pick the source this placement belongs to, or type a new name to create one as you go. Click **Next**.

### 3. Content

Now name the content item — the placement itself, as you want to see it on your dashboard. *YouTube bio to my VSL*, *Welcome email #1*, *Story CTA*.

![Adding a content item](./add-content-item.png)

**Name** is the only thing required. Three optional fields sit underneath, and they are worth filling in when more than one person works in the account:

- **Description** — an internal note about what this placement is.
- **Reference URL** — where the link is published, so a teammate can go and look at it.
- **Publication date** — when it went live.

Click **Add**. If the source already has content items, pick one instead of making another.

### 4. Link details

Last, the link itself.

- **Domain** — the tracking subdomain your links already run on, selected for you.
- **Custom slug** — the part after the slash. It has to be unique across your account, so add a short suffix when you reuse a word: `free-masterclass-yt`, `free-masterclass-ig`.
- **Social preview** — the title, description and picture people see when the link is expanded in DMs, WhatsApp, Slack or Discord. Click the picture to upload one.

Then copy the link, and put it wherever the old link was.

:::tip[Set a slug for anything people can see]
A bio, a DM or a pinned comment shows the link itself. `go.yourdomain.com/free-masterclass-yt` reads like a real link; a random slug does not.
:::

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

## How this page is typically used

- Make a link for every placement you publish, so nothing arrives without a source.
- See which channel brings the cash, not only the clicks.
- Give each setter their own content item, so you can tell who books.
- Find a link again, months later, by searching for its destination URL.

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
