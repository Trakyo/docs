---
title: Automations Overview
description: Send what happens in Trakyo to Zapier, Make, n8n or any other tool, as it happens.
order: 1
---

The **[Automations](https://app.trakyo.io/automations)** page sends what happens in Trakyo to your other tools. You pick a trigger, narrow it down with a filter if you want to, and Trakyo posts the record to a URL you give it. Anything that accepts a webhook works: Zapier, Make, n8n, your own endpoint.

---

## What's Inside

Every automation you have built is listed here, with its trigger, where it sends to, and a toggle to turn it on and off. **+ New automation** starts a new one.

![The Automations page](./automations-list.png)

Click an automation to open it. A new account sees the empty state instead: **What do you want to be told about?**, with the nine triggers to choose from.

![The nine triggers](./automations-triggers-page.png)

---

## The Triggers

| Trigger | Fires when |
| --- | --- |
| **[Payment received](/docs/help/automations/payment-received)** | Someone pays. |
| **[Payment refunded](/docs/help/automations/payment-refunded)** | A payment is refunded. |
| **[Call booked](/docs/help/automations/call-booked)** | Someone books a call. |
| **[Form submitted](/docs/help/automations/form-submitted)** | Someone submits a form. |
| **[Lead converted](/docs/help/automations/lead-converted)** | A lead converts for the first time. |
| **[Lead became hot](/docs/help/automations/lead-became-hot)** | A lead's intent crosses the rules you set. |
| **[Quiet lead came back](/docs/help/automations/quiet-lead-came-back)** | A lead goes quiet and then returns. |
| **[Link clicked](/docs/help/automations/link-clicked)** | Someone clicks a tracking link or scans its QR code. |
| **[Page viewed](/docs/help/automations/page-viewed)** | Someone loads a page carrying your tracking script. |

Each one has its own article, with what it sends and how people usually use it.

---

## Build an automation

1. Click **+ New automation**.
2. Pick the trigger you want to be told about.
3. Fill in **Configure** in the right-hand pane, and click **Continue**. Most triggers have nothing to configure.
4. Click the **+** between the steps to add a filter, if you want one.
5. Click the **Action** card, paste your **URL**, and click **Continue**.
6. Open the **Test** tab and click **Test step** to send an example record.
7. Click **Publish**.

![The automation builder](./payment-received-configure.png)

The canvas on the left holds the steps. A green tick means a step is finished; an amber triangle means it still needs something. The pane on the right configures whichever step you have selected, through its **Setup**, **Configure** and **Test** tabs.

Until you publish, the automation carries a **Draft** pill and does nothing. Once published it shows **On**.

:::note[Naming your automation]
A new automation is called **Untitled automation**. Click the title at the top to rename it.
:::

![Renaming an automation](./rename.png)

---

## Filters

A filter sits between the trigger and the action and stops the ones you do not care about: payments under a certain size, say, or clicks from one country.

Click the **+** between two steps and choose the filter. It is titled **Only continue if…**, and the automation continues only when every condition is true.

![A filter condition](./payment-received-filter-fields.png)

Pick a field, pick how to compare it, and type a value. **+ And** adds another condition, and conditions are joined with **AND** — all of them have to be true. **Remove filter** deletes the step.

![Two conditions joined with AND](./lead-converted-and-condition.png)

The fields on offer depend on the trigger, and so do the comparisons:

- **Number fields** — is greater than, is at least, is less than, is at most, is exactly.

![The operators on a number field](./filter-operators.png)

- **Text fields** — is, is not, contains, does not contain, exists, does not exist.

![The operators on a text field](./text-filter-operators.png)

- **Yes or no fields**, such as *Lead has paid*, are set to true or false, and **Lead's countries** matches any of, or none of, the countries you choose.

:::warning[A test skips the filter]
**Test step** always sends the example record, whatever your conditions say. It tells you the URL works, not that your filter is right.
:::

---

## The webhook

Every automation ends in one action: **Send a webhook**. One automation sends to one URL.

![Configuring the webhook](./webhook-configure.png)

- **URL** — where Trakyo posts the record. A Zapier catch hook, a Make or n8n webhook, or your own endpoint.
- **What to send** — **Fields I pick** or **The whole event**.
- **Include contact details** — on by default, and it adds the lead's email, phone and name. Turned off, only the lead's id is sent. The content the lead first and last came from is always included. On **Link clicked** and **Page viewed** it adds more than that, and each of those articles says what.

### Fields I pick

Build a flat record of your own. Each row is a name on the left and the value it carries on the right, **+ Add field** adds another, and the bin removes one.

![Picking the fields to send](./webhook-fields-picked.png)

**Your URL receives** underneath shows exactly what you have built, filled in with example values.

![The record those fields produce](./webhook-fields-preview.png)

```json
{
  "event": "lead.hot",
  "message": "Hot lead: score 82 (was 64), 17 events over 4 active days.",
  "lead_name": "Ada Lovelace",
  "timestamp": "2026-12-08T17:46:33.696Z",
  "lead_email": "ada@example.com",
  "lead_phone": "+15555550123",
  "links_lead": "https://app.trakyo.io/leads?id=00000000-0000-4000-8000-000000000001",
  "score_current": 82,
  "last_touch_title": "Example newsletter",
  "first_touch_title": "Example video"
}
```

:::tip[Use this for tools that want flat fields]
A Zapier or Make step maps a flat record straight onto the fields of the next step, with no digging into `data`.
:::

### The whole event

Send the full record instead. It looks like this, whichever trigger sent it:

![Sending the whole event](./webhook-whole-event.png)

```json
{
  "id": "msg_example",
  "type": "payment.succeeded",
  "timestamp": "2026-12-04T15:44:23.726Z",
  "api_version": "2026-11-13",
  "data": { }
}
```

`type` tells you which trigger fired, and everything else is inside `data`. What `data` holds changes from trigger to trigger — each article shows the full record.

Both ways of sending are on every trigger.

### Test it

Open the **Test** tab to see exactly what your URL will receive, and click **Test step** to send it.

![Testing the webhook](./refund-webhook-test.png)

---

## Run history

Open a published automation and click **Run history** to see every time it ran.

![The run history](./run-history.png)

Each row gives the time, the trigger and its event type, whether it succeeded, how many attempts it took, and the HTTP status your receiver sent back. The dropdown narrows the list to **Success**, **Failed** or **In progress**, and **Refresh** reloads it.

![Filtering the run history](./run-history-filter.png)

Click a row to see what was sent and what came back.

![One run, opened](./run-detail.png)

---

## Settings

The **Settings** panel sits under the run history.

![The automation settings](./settings.png)

- **Signing secret** — your receiver uses it to check that a request really came from Trakyo. **Reveal** shows it, and **Rotate** replaces it. The old secret keeps working for 24 hours, so you have time to update your receiver.
- **Resend failed runs** — sends every failed run of the last 30 days again. Clicks and page views are kept for 7 days. If there is nothing to resend, Trakyo tells you so.
- **Delete automation** — it stops running and its run history is removed.

![Nothing to resend](./resend-toast.png)

:::danger[Deleting cannot be undone]
If you only want an automation to stop for a while, turn it off with the toggle on the Automations page instead.
:::

---

## How this page is typically used

- Tell your sales team the moment a lead is worth calling.
- Push payments and bookings into your CRM or a spreadsheet as they happen.
- Start a follow-up sequence when someone opts in.
- Keep a log of everything in your own system.

---

:::info
Learn more about **[Leads](/docs/help/leads/overview)** here.
:::
