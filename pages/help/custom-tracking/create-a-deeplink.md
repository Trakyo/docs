---
title: Create a deeplink
description: Make a tracking link for one placement, in four steps.
order: 2
draft: true
---

A deeplink is one tracking link, pointing at one destination, for one placement. **+ Create a deeplink** on the **[Custom Tracking](https://app.trakyo.io/custom-tracking)** page opens a four-step panel: **Destination**, **Source**, **Content**, **Link details**.

---

## 1. Destination

Paste the URL you want people to land on: a sales page, a Calendly booking page, a YouTube video, anything with an address.

![Where the deeplink sends people](./deeplink-destination.png)

Keep any UTM parameters you already use — they travel with the link. Click **Next**.

---

## 2. Source

Pick the source this placement belongs to, or type a new name to create one as you go. Click **Next**.

:::note[Sources]
Learn more about what belongs in a source in the **[Custom Tracking Overview](/docs/help/custom-tracking/overview)**.
:::

---

## 3. Content

Now name the content item — the placement itself, as you want to see it on your dashboard. *YouTube bio to my VSL*, *Welcome email #1*, *Story CTA*.

![Adding a content item](./add-content-item.png)

**Name** is the only thing required. Three optional fields sit underneath, and they are worth filling in when more than one person works in the account:

- **Description** — an internal note about what this placement is.
- **Reference URL** — where the link is published, so a teammate can go and look at it.
- **Publication date** — when it went live.

Click **Add**. If the source already has content items, pick one instead of making another.

---

## 4. Link details

Last, the link itself.

- **Domain** — your tracking subdomain is selected for you. Learn more about **[Custom Domains](/docs/help/custom-domains/overview)** here.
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

If the click shows but nothing after it, the tracking script is missing from the page you landed on. Learn more about **[adding the tracking script](/docs/help/custom-domains/add-tracking-script)** here.

:::warning[One link per person, for setters]
When several leads are booked from the same browser through one shared link, their bookings can land on the wrong lead or arrive with no source at all. Give each setter their own content item and their own link.
:::

---

:::info
Learn more about **[Add the tracking script to your site](/docs/help/custom-domains/add-tracking-script)** here.
:::
