---
title: Inside Meta Ads Tracking
description: Read your ad performance, send conversions back to Meta, and check your tracking is set up.
draft: true
order: 2
---

**[Meta Ads Tracking](https://app.trakyo.io/meta-ads)** is where you see what your Facebook and Instagram ads produced: the leads, the calls, the customers and the cash, next to what Meta says you spent.

The page has four tabs: **Ad performance**, **Conversions API**, **Meta Lead Forms** and **Tracking setup**.

:::note[Connect Meta first]
Nothing appears here until your Meta account is connected and your ads carry Trakyo's URL parameters. Learn more about **[Integrating Meta with Trakyo](/docs/help/meta-ads-tracking/overview)** here.
:::

---

## Ad performance

![The Ad performance tab, at campaign level](./ad-performance-campaigns.png)

### Campaigns, Ad sets and Ads

Three levels, each with its count: **Campaigns**, **Ad sets** and **Ads**. They show the same columns at different depths, so you can start at the campaign that is spending the most and work down to the single ad inside it.

![The same page at ad set level](./ad-performance-adsets.png)

Under each ad set's name is the campaign it belongs to; under each ad, the campaign and ad set above it.

![The same page at ad level](./ad-performance-ads.png)

### Dates

**Today**, **Yesterday**, **Last 7 days**, **Last 30 days** and **Last 90 days**, plus a calendar for a range of your own.

![The date picker](./date-range.png)

The calendar also offers **Month to date**, **Quarter to date**, **Year to date** and **All time**. Everything on the tab follows the range you pick.

### The three totals

- **ROAS** — return on ad spend: Cash ÷ Spend. Shown as **—** when there is no spend.
- **Cash** — tracked revenue: the payments Trakyo attributed (first touch) to the ads listed below, over the selected dates, net of refunds, in USD. This is not your total earnings.
- **Spend** — what Meta reports you spent on the ads listed below, over the selected dates, in USD.

:::warning[Cash is what Trakyo could attribute]
A payment only counts here if Trakyo could trace it back to one of these ads. Revenue that arrived through a channel you have not tracked, or through an ad that is missing its URL parameters, is not in this number. Treat **Cash** as the floor, not the total.
:::

### Filters

![The Filter ads dialog](./filter-ads.png)

- **Attribution** — **First touch** credits the first marketing touchpoint that brought the visitor to your site. Switching this changes which ads the revenue lands on, not how much revenue there is.
- **Ad status** — all statuses, or only the ones in a particular state.
- **Campaign** and **Ad set** — narrow to one of them.
- **Verdict** — **Set a target** for what you will pay for one qualified lead, and every ad is then marked **Winning**, **Testing** or **Kill** against it.

### Columns

![The column presets](./columns.png)

Four presets, so the table answers one question at a time:

- **Cost per step** — each step from first sign-up to qualified call, with what it cost.
- **Rates and ROAS** — how many moved to the next step, then revenue and ROAS.
- **Meta's numbers** — impressions, clicks, CTR, CPC and CPM, as Meta reports them.
- **Every column** — everything above in one wide table.

### Sort by

![The sort options at ad level](./sort-by.png)

At ad level you can sort by **Spend**, **Opt-ins**, **Cost/lead**, **Bookings**, **Cost/call**, **Showed**, **Qualified leads**, **Cost/qual. lead**, **Qualified calls**, **Cost/qual. call**, **Customers**, **Cost/customer**, **Revenue**, **ROAS**, **CTR**, **Newest** or **Campaign (A to Z)**.

### Cards or Table

At ad level, **Cards** and **Table** switch the layout. Cards show the creative, which is the faster read when you are comparing what the ads actually look like; Table is the faster read when you are comparing numbers.

---

## Conversions API

![The Conversions API tab](./conversions-api.png)

This is where Trakyo sends conversions back to Meta, so Meta's optimisation can learn from what actually turned into money rather than only what happened on the page.

### Datasets

A dataset is a Meta pixel. The card shows its health, how many events have been sent, when the last one arrived, and what it is receiving. **Add dataset / pixel** connects another.

:::danger[Never send Trakyo into a pixel your website already feeds]
Meta merges two reports of the same conversion only when both carry the same event id, and a website event and a Trakyo event never share one. Meta counts both, so one registration becomes two and your cost per registration reads as half of what it really is. Create an empty dataset for Trakyo, or turn those events off on your website.
:::

### Conversion events

Out of the box, Trakyo's default rules send Lead and Purchase. The banner tells you how many that was over the last 30 days. Creating a conversion event of your own takes control of what gets sent and where.

![Step one of the conversion event wizard](./create-conversion-event.png)

The wizard has four steps: **Name**, **Meta event**, **Send to** and **Source**. The name is a label only you see.

![A conversion event, opened](./conversion-event-detail.png)

Opening an event shows the whole rule:

- **Conversion name** and the **Meta event** it becomes. **Use a custom event name** if the standard list does not fit.
- **Send to** — which pixels receive it. Tick more than one and the same conversion goes to each of them.
- **Active** — off means the rule is stored but sending nothing.
- **Sources** — how Trakyo learns the conversion happened, each with its status and a count of what was received against what was delivered.

:::note[Received and delivered are not the same number]
Received counts what reached Trakyo. Delivered counts what Meta accepted. A gap between them is worth looking at — it usually means Meta rejected events for missing or unmatched data.
:::

---

## Meta Lead Forms

![The Meta Lead Forms tab](./meta-lead-forms.png)

Leads who fill in an Instant Form inside Facebook or Instagram never reach your landing page, so there is no page view to track. Trakyo subscribes to your Page instead and takes those leads in as they arrive. The tab tells you how many Pages it is subscribed to, and lists the submissions once they start coming.

---

## Tracking setup

![The Tracking setup tab](./tracking-setup.png)

### Activate ad tracking

A one-time change in Meta Ads Manager, so every click lines up with the ad that paid for it. **Set up tracking** walks you through it.

![The set-up wizard](./tracking-wizard.png)

The wizard takes you through opening the ad in Ads Manager, pasting the parameters into the **URL parameters** box near the bottom of the ad's edit panel under **Tracking**, and checking the landing page. **Add URL parameters** and **URL macro reference** open Meta's own documentation.

### Check my tracking setup

**Check now** scans your ads for missing parameters. Run it after any batch of new ads: an ad without the parameters still spends money, and everything it produces lands somewhere else or nowhere at all.

---

:::info
Learn more about **[Best practices for tracking Meta Ads](/docs/help/meta-ads-tracking/best-practices)** here.
:::
