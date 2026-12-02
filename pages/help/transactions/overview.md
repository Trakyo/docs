---
title: Transactions
description: Every payment Trakyo recorded, and the content each one is credited to.
order: 1
draft: true
---

The **[Transactions](https://app.trakyo.io/transactions)** page lists every payment Trakyo has recorded for your account: when it was made, how much it was, who paid, and which piece of content it is credited to. Payments arrive from your connected payment tools, from the **Custom Transaction** webhook or the API, or you can add one by hand.

---

## What's Inside

The Transactions page is a chronological log of every payment, where each row is one payment. Above the table you see how many transactions are in view, and how many of them are refunds.

![The Transactions page](./transactions-page.png)

---

## Data Columns

- **Date** — when the payment was made.
- **Amount** — what was paid. A refund shows as a minus amount, dated the day of the refund, not the day of the sale.
- **Payment Type** — where the payment came from: a connected tool such as **Stripe** or **Whop**, the **Custom Transaction** webhook, the API, or a transaction you added by hand.
- **Product** — what was bought, when the payment tool sends a product name.
- **Lead** — the person who paid. Click the name to open their lead panel, where you can read their full journey or change the content the payment is credited to.
- **Content** — the content credited with the payment: a YouTube video, a tracking link, an ad, or whatever else brought the buyer in. When Trakyo could not credit anything, it says **Came direct** and the ⓘ next to it explains why.

Sorting can be applied to all columns, making it easy to analyse revenue by date, amount, lead or content. The table shows ten entries per page, and at the bottom you will see the total number of entries and the page switcher.

### Why a payment says "Came direct"

Hover the ⓘ next to **Came direct** and Trakyo tells you what it knows about that payment, and what to change so the next one is credited.

![The reason behind an unattributed payment](./transactions-reason.png)

The reasons you may see:

- **Nothing tracked before payment** — Trakyo has no click or visit for this buyer before they paid. Send your checkout through a tracked page, or use a tracking link, so the buyer's visit carries through to the payment.
- **No tracking script** — the tracking script was not on your site when the buyer visited. Add it, as described in **[Add the tracking script to your site](/docs/help/custom-domains/add-tracking-script)**.
- **Buyer predates tracking** — the payment is older than your tracking. Nothing to fix.
- **Tracked after the payment** — the only touch Trakyo has came after the money, so it is correctly not credited.
- **Came direct** — the buyer was tracked, and they really did arrive direct.
- **Not yet classified** — Trakyo has not worked out a reason for this one yet.

In practice a payment is usually marked direct for one of three reasons: the buyer paid before you installed tracking, the buyer was never tracked at all, or the buyer paid with a different email address from the one they gave on your funnel.

:::note[Different email on the payment]
When a buyer uses one email on your funnel and another at checkout, have your sales rep send the payment verification link from **Email Sending** on the **[Integrations](https://app.trakyo.io/integrations)** page. Once the buyer confirms, the payment joins their lead and the **Payment verified** type is what you see in the filters.
:::

---

## Filters

Click **Filters** to narrow what you are looking at.

![The transaction filters](./transactions-filters.png)

- **Date range** — the last 7 days, the last 30 days, all time, or two dates you pick on the calendar.
- **Payment source** — one or more of **Stripe**, **Whop**, **Teachable**, **Kajabi**, **Commas**, **Manual**, **Custom**, **Payment verified**, **API** and **Conversion**.
- **Amount (USD)** — a minimum, a maximum, or both. This filters on the US dollar value, so rows with no US dollar value are hidden while a minimum or maximum is set.
- **Attribution** — **All payments**, **Came direct**, **Attributed**, or **Not yet classified**.

Click **Apply** to use the filters, or **Reset** to clear them.

:::tip
Filter by **Came direct** once a week and work through the list. Every payment you match to a lead is revenue that starts counting towards the content that earned it.
:::

---

## Add Transaction

**Add Transaction** lets you log payments that do not come through a connected tool: wires, crypto, invoices, cash deals.

![The Add New Transaction window](./transactions-add.png)

1. Click **+ Add Transaction**.
2. Under **Lead**, start typing the buyer's name or email and pick them from the list.
3. Enter the **Amount** and choose the **Currency**.
4. Add the **Product** if you want to record what was bought. This is optional.
5. Set the **Transaction Date**.
6. Pick the **Content** the payment should be credited to.
7. Click **Add Transaction**. The payment appears on the Transactions page and on that lead's journey.

:::warning[Always attach the payment to the lead who is already there]
Search for the buyer under **Lead** and pick the existing record. Only use **Create New Lead** when the buyer is genuinely not in Trakyo yet. A new lead for someone who is already there splits their journey in two, and the payment loses the clicks, the form fill and the call that came before it.
:::

:::note[Logging wires, crypto or invoices often?]
Set up the **[Custom Transaction](/docs/help/integrations/custom-transaction)** integration instead and they are recorded for you.
:::

---

## How this page is typically used

Teams use the Transactions page to:

- Confirm which videos and sources are actually making money
- Find the payments Trakyo could not credit, and credit them
- Cross-check payments against the calls and forms on a lead's journey
- Log the payments that never pass through a connected tool

Three habits keep the numbers accurate:

- Attach every payment to the lead who is already in Trakyo, rather than adding a new one.
- Work through your **Came direct** payments regularly, while the sale is still fresh enough for your team to remember where the buyer came from.
- Send the payment verification link whenever a buyer pays from a different email address.

:::tip[Let your AI assistant do the matching]
Connect Trakyo's MCP server to your AI assistant and ask it to go through your unattributed transactions, find the lead each one belongs to, and merge them. It can cross-check your other tools at the same time — your CRM, your sales reps' notes — to work out where a buyer came from, or to spot the people who have paid under a second email address. See **[API & MCP](/docs/help/settings/api-and-mcp)**.
:::

---

:::info
Learn more about **[Leads](/docs/help/leads/overview)** here.
:::
