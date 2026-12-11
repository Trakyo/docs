---
title: Dashboard Overview
description: The one page that shows what your content earned, and every control on it.
draft: true
order: 1
---

The dashboard is the first page you land on. It shows what your content earned over a period you choose, and lets you narrow that down to the sources, dates and attribution model you want.

---

## What's inside

![The widgets](./dashboard-widgets.png)

- **Business snapshot** — the panel at the top. One headline number with the three pieces of content behind it, and tabs to switch the headline between **Cash**, **Bookings**, **Opt-ins** and **Clicks**. The **Top performer** card on the right ranks your top three.
- **Metric tiles** — Cash Collected, New customers, Bookings, Clicks and the rest, each with the change against the previous period of the same length.
- **Opt-ins by form** — which of your forms your opt-ins came from.
- **Performance over time** — your numbers day by day, with a tab per metric.
- **Content performance** — the table lower down the page.

Which widgets appear, and where, is up to you.

:::note[Not seeing a number you expect?]
If your opt-ins or your bookings have no integration behind them yet, the dashboard says so where the figure would be and gives you a link to connect one. You can also connect them from **[Integrations](https://app.trakyo.io/integrations)** in the app.
:::

---

## The toolbar

![The dashboard](./dashboard-overview.png)

Across the top:

- **The view picker** — on the left, your current view, **Overview** to begin with. The star next to it marks a view as your default, and the arrow next to it switches between the views you have saved.
- **+ New** — starts a new, empty view you can build from scratch. Your views are separate layouts of the same data, so you can keep one for revenue and another for lead volume.
- **Dates** — the date box on the left, plus the shortcuts **Today**, **Yesterday**, **Last 7 days**, **Last 30 days** and **All time**. Open the date box to pick any range you like. Everything on the page follows this setting.
- **Filters** — opens the filter row underneath, with Sources, Attribution and Show bots.
- **Ask AI**, **Export CSV** and **Customize** — on the right.

Under the toolbar is a row listing the sources currently counted, so you can see at a glance whether something is filtered out.

---

## Filters

Trakyo gives you three filters, and they stack: pick the sources you want counted, choose which piece of content gets the credit for a sale, and decide whether automated traffic is shown. Everything on the page follows all three at once.

### Sources

![Choosing which sources count](./sources-filter.png)

**Sources** opens a list of everything you track, with YouTube channels nested under YouTube. Tick or untick what you want counted, or use **Select All** and **Deselect All**, then **Apply**. Dates are not in here — they stay on the toolbar.

### Attribution

![The attribution picker](./attribution.png)

A lead usually touches more than one piece of your content before they buy. **Attribution** decides which one gets the credit:

- **First touch** — credit goes to what found them.
- **Last touch** — credit goes to what closed them.
- **Multi-touch (split credit)** — everything that helped gets an equal share.

![What each model does](./attribution-explained.png)

Switching models moves credit between your content. It never adds or removes opt-ins, bookings or revenue, and clicks and visits never change.

:::note[Two things always use first touch]
With multi-touch on, Meta ROAS and the lists of people and transactions still use first touch.
:::

### Show bots

![What counts as a bot](./show-bots.png)

Bots are clicks and visits from data-centre servers — link scanners, security checkers, automated tools — rather than a person on a phone or computer. They are hidden by default.

Turning them on changes clicks and visits only. Opt-ins, bookings and revenue are always counted. People on a VPN, or inside an app like Instagram, are real visitors and are never hidden.

---

## Ask AI

![Connecting an AI app](./ask-ai.png)

**Ask AI** connects your Trakyo data to Claude, ChatGPT or another app, so you can ask questions about your numbers in plain English instead of reading them off the page. It is a one-time connection that takes about two minutes.

:::info
Learn more about **[API & MCP](/docs/help/settings/api-and-mcp)** here.
:::

---

## Export CSV

**Export CSV** downloads what is currently on screen, with your dates, sources and attribution model applied, so you can work on it in a spreadsheet.

---

## Content performance

![The content performance table](./content-performance.png)

Every video, link and ad you track, ranked by what it earned.

- **Source tabs** run along the top — **All**, then one per source with its count, and **+N more** for the rest.
- **Search content** finds a single item by name.
- **Forms**, **Has** and **Other** narrow the rows down; **Columns** chooses which of the fourteen columns are shown.
- **Auto-cycle** steps through the source tabs on its own, which is useful on a screen you leave running.
- Click any column heading to sort by it. Click any row to open that item in full.
- **Add spend** in the Spend column lets you enter what a piece of content cost, so its ROAS and cost figures can be worked out.

---

:::info
Learn more about **[Dashboard Widgets Explained](/docs/help/dashboard/stats-explained)** here.
:::
