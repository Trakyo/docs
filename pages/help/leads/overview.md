---
title: Leads
description: Everyone who has interacted with your content, and what each person did before they bought.
order: 1
---

The **[Leads](https://app.trakyo.io/leads)** page is your database of everyone who has interacted with your content. Trakyo pulls people in from every tracked source and ties their activity together under one profile, so you can see who they are, how they arrived and what they did before they converted.

---

## What's Inside

Two tabs sit at the top of the page:

- **All leads** — every lead in your account, newest first.
- **Hot lead alerts** — the leads who crossed the hot threshold. You set the alert up on the
  **[Automations](https://app.trakyo.io/automations)** page.

Below them is the toolbar: a search box, a **Filters** button, **Create Lead**, **Export CSV**
and **Sort by**. The search box matches on name, email and phone.

![The Leads page](./leads-list.png)

---

## Data Columns

- **Name** — the lead's name, when Trakyo has one.
- **Emails** — every email address on the lead, with the funnel icons below it.
- **Phones** — every phone number on the lead.
- **Intent** — how warm the lead is, from their score out of 100: **Hot** (75+), **Warm** (40–74) or **Cold** (0–39). Alerts for hot leads are set up on the **[Automations](https://app.trakyo.io/automations)** page.
- **Countries** — where the lead was seen.
- **First touch** — the first piece of content the lead came from, and how long ago.
- **Last touch** — the most recent piece of content, and how long ago.
- **Date created** — the day the lead first appeared in Trakyo.
- **Last activity** — the day the lead last did something.
- **Notes** — reads **No notes** until someone writes one.

A dash (`—`) means Trakyo does not have that piece of information.

### The four icons under each email

The small icons below the email are the lead's progress through your funnel, left to right:
tracked link → opt-in → booked call → payment. Each one is coloured when the lead has done it
and grey when they have not. Hover over an icon and Trakyo names it.

![The funnel icons under a lead's email](./lead-row-icons.png)

### Sorting

**Sort by** at the top right has three options: **Recency**, **Intent** and **Last activity**.

![The Sort by menu](./lead-sort-menu.png)

You can also sort by clicking a column heading: **Date Created**, **Name**, **Emails** or
**Phones**.

---

## Filters

Click **Filters** to narrow the list.

![The Filter leads dialog](./lead-filters.png)

- **Include** — only show leads who did this: **Customers**, **Booked Calls**, **Opt-ins**.
  Tick one and a list opens under it, so you can pick which products, calls or forms.
- **Exclude** — hide leads who did this, using the same three, with the same list.
- **Intent** — **Hot**, **Warm** or **Cold**.
- **Date added** — All time, Last 7 days, Last 30 days, Last 90 days, Last 12 months, or a
  custom range from the calendar.

![The Date added dropdown](./lead-filters-date.png)

- **First touch source** — where each lead first came from, as the **First touch** column shows
  it. Include and Exclude work the same way here. The list of sources is the one built for your
  account, so it matches the places you actually publish.
- **Refine** — three dropdowns: **Sources**, **Content** and **Countries**. Sources under
  **Refine** matches any click on a tracked link, not only the first touch.

![The Refine dropdowns at the bottom of the dialog](./lead-filters-refine.png)

**Apply** puts the filter on the list, **Reset** clears everything and **Cancel** closes the
dialog without changing anything.

### Pick which calls, products or forms

Tick **Booked Calls**, **Customers** or **Opt-ins** and a list opens under the card. It reads
**All calls**, **All products** or **All forms** until you pick some.

1. Leave it on **All** to keep everyone who booked, paid or opted in.
2. Or open the list and pick one or more names: your calendars and event types, your products,
   or your forms.
3. Under **Exclude**, the names you pick are hidden and everyone else stays.

![Opt-ins included for one form, and another form excluded](./lead-filters-names.png)

You can use both sides of one card. Include **Booked Calls** with your discovery call and exclude
your strategy call to see the people who had the first call but not the second. When **Include**
is ticked, **Exclude** asks you to pick which ones to hide.

Each name you pick shows as a chip above the list. A red chip is a name you hid.

:::tip
Filter to **Opt-ins** included and **Customers** excluded to get the people who put their hand
up but have not bought yet. Pick one form under **Opt-ins** to see who came through that form.
:::

---

## Lead Details

Click any row to open **Lead Details**. It has five tabs, and **Merge** and **Delete lead** sit
in the footer on every one of them.

### Overview

The header carries the lead's name, their email with a copy button, and when they were first
and last seen. On the right is the intent badge.

Below that:

- **Suggested next step** — Trakyo proposes the next thing to do with this person.
- Six counters: cash collected, payments, bookings, opt-ins, clicks and visits.
- **Journey** — the events as a strip of cards. The full list is on the Journey tab.
- **Attribution** — first touch and last touch, each with the content, the platform, the date
  and a link out to it.
- **What they told us** — the first-touch context, the network and the timezone.

![The Overview tab of Lead Details](./lead-overview.png)

#### How the intent score is built

Next to the badge is the breakdown — intent, frequency, engagement and when the lead was last active. Hover the ⓘ to see how Trakyo worked it out.

![The intent score explained](./lead-intent-tooltip.png)

The score is **recency 50% + frequency 30% + engagement 20%**, each part out of 100.

- **Recency** decays while the lead is quiet: 100 on the day they were active, about 79 a week later, 37 after a month. The score keeps falling until they come back.
- **Frequency** is 15 points for every day this lead did something, up to 100.
- **Engagement** is 25 points for each distinct source they came through — a video, an ad, a referrer — plus 5 for every tracked event, up to 100.

The number in the breakdown is the score at the last recalculation. The badge shows today's value.

### Journey

Every event Trakyo recorded for this person, newest first, from **Latest** at the top down to
**Started** at the bottom.

![The Journey tab](./lead-journey.png)

:::warning[First touch, not split credit]
The **From:** line on each event is first touch. Your dashboard uses multi-touch, so it may
credit this person's conversions to more than one piece of content.
:::

Click an event, or its chevron, to open it.

A **Clicked Link** event shows **Event Data**: the link key, the short URL and the destination
URL it sent the person to.

![An expanded Clicked Link event](./lead-journey-link.png)

A **Custom Form** event shows **Form Data**: the fields the person filled in, and whether the
submission was tracked. **View raw data** opens everything the form sent.

![An expanded Custom Form event](./lead-journey-form.png)

The bin icon on an event deletes it from the journey.

### Identifiers

Every email, phone number, name and Trakyo ID on the lead. The tab label carries the count.
Each row shows the value, the type and when it was added.

![The Identifiers tab](./lead-identifiers.png)

Emails, phones and names can be copied, edited or deleted, and **+ Add identifier** adds
another. The Trakyo ID can only be copied — it cannot be edited or deleted.

:::tip[Identity resolution: how Trakyo decides two records are the same person]
Emails and phone numbers merge records. Names only act as a guard: they stop a merge that looks
wrong, they never cause one on their own. Browser information on its own never merges two
people.
:::

### Transactions

Every payment on this lead, with its date, amount, payment type and the content it is credited
to. A lead who has not paid shows **No Transactions**.

![The Transactions tab with no payments on it](./lead-transactions.png)

### Notes

Type into **Add a note…** and click **Save note**. Every note records who wrote it and its edit
history, and can be edited or deleted later.

![The Notes tab](./lead-notes.png)

### Merge two leads

Click **Merge** when the same person is in Trakyo twice. Search for the other lead by name,
email or phone, and pick it. Its journey, transactions and identifiers move onto the lead you
started from, and the other lead is deleted.

![The Merge Lead dialog](./lead-merge.png)

### Delete a lead

**Delete lead** removes the person and everything attached to them: all identifiers, all
tracking events and journey history, all transactions and all notes.

![The delete confirmation](./lead-delete.png)

:::danger[A deleted lead is gone for good]
There is no undo. If you only want to tidy up two records of the same person, use **Merge**.
:::

---

## Create Lead

**Create Lead** opens a dialog with **Email**, **Phone** and **Name**. At least one of email or
phone is required. Click **Create Lead** to save.

![The Create New Lead dialog](./lead-create.png)

---

## Export CSV

**Export CSV** starts straight away — there is no dialog. The button shows a spinner while
Trakyo builds the file, then the download begins.

![The Export CSV button working](./lead-export-sort.png)

---

## How this page is typically used

- Review the inbound interest coming from your content.
- Watch new and recent leads as they arrive.
- Look for patterns in what people do before they buy.
- Find one person quickly, by name, email or phone.

:::note[A lead who paid with a different email]
When someone opts in with one email and pays with another, the payment lands on the
Transactions page without a lead. Attribute it there, to the lead who is already in Trakyo.
:::

---

:::info
Learn more about **[Transactions](/docs/help/transactions/overview)** here.
:::
