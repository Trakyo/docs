---
title: Quiet lead came back
description: Be told when someone who went quiet starts engaging again.
order: 8
---

**Quiet lead came back** fires when a lead who had gone quiet becomes active again. Someone who read everything a month ago, disappeared, and has just clicked another link is worth a message today.

---

## Configuration

Trakyo asks four plain questions rather than asking for numbers.

### How long should someone be gone before coming back counts?

![The first question](./quiet-lead-q1.png)

**A week** (most people pick this), **Two weeks**, **A month**, **Three months**, or **Something else** — any number of days from 1 to 365. Your answer shows in the trigger's name on the canvas: **Quiet lead came back: quiet 7+ days**.

### How active were they before they went quiet?

![The second question](./quiet-lead-q2.png)

- **Anyone** — even one click counts. Most people pick this.
- **They clicked around a bit** — at least 3 clicks or visits.
- **They came by more than once** — on at least 2 different days.
- **They were a regular** — on at least 4 different days.

### How interested should they look now that they're back?

![The third question](./quiet-lead-q3.png)

- **Any return counts** — one click or visit is enough. Most people pick this.
- **Really interested** — came back on about 3 different days recently and looked at more than one piece of content.
- **Super interested** — active right now, on 5 or more different days, across several pieces of content.

### If the same person comes back again, when can we tell you again?

![The fourth question](./quiet-lead-q4.png)

- **As soon as it happens** — at most once a day.
- **After a week** — most people pick this.
- **After a month**.
- **Something else** — any number of days from 1 to 30.

Clicks and visits are counted on your links and pages, and Meta lead forms too.

---

## Filters

The same fields as **[Lead became hot](/docs/help/automations/lead-became-hot)**, plus **Days quiet**.

![The fields you can filter on](./quiet-lead-filter-fields.png)

- **Lead has an email**, **Lead has paid**, **Lead has booked a call** — true or false.
- **Lead's countries** — includes any of, or includes none of.
- **Intent score**, **Total events**, **Active days**, **Days quiet** — numbers.

![A filter on this trigger](./quiet-lead-filter-example.png)

:::note[Country groups]
**Lead's countries** also offers ready-made groups, such as all low and middle income countries, so you do not have to pick them one by one.
:::

---

## What Trakyo sends

```json
{
  "id": "msg_example",
  "type": "lead.returned",
  "timestamp": "2026-12-08T17:50:30.605Z",
  "api_version": "2026-11-13",
  "data": {
    "lead": {
      "id": "lead_00000000-0000-4000-8000-000000000001",
      "has_paid": false,
      "countries": [
        "United States"
      ],
      "has_email": true,
      "has_booked": false,
      "name": "Ada Lovelace",
      "email": "ada@example.com",
      "phone": "+15555550123"
    },
    "links": {
      "lead": "https://app.trakyo.io/leads?id=00000000-0000-4000-8000-000000000001"
    },
    "score": {
      "current": 58,
      "previous": 31
    },
    "message": "A lead is back after 12 quiet days: score 58 (was 31).",
    "activity": {
      "days_quiet": 12,
      "active_days": 3,
      "total_events": 9,
      "last_activity_at": "2026-11-13T12:00:00.000Z",
      "first_activity_at": "2026-10-01T09:30:00.000Z"
    },
    "last_touch": {
      "at": "2026-11-13T12:00:00.000Z",
      "type": "custom",
      "title": "Example newsletter",
      "source": "Newsletter",
      "content_id": "ci_00000000-0000-4000-8000-0000000000c2"
    },
    "first_touch": {
      "at": "2026-10-01T09:30:00.000Z",
      "type": "youtube",
      "title": "Example video",
      "source": "YouTube",
      "content_id": "ci_00000000-0000-4000-8000-0000000000c1"
    }
  }
}
```

`days_quiet` is how long they were away, and `message` is a sentence you can use as it is.

---

## How this trigger is typically used

- Reopen a deal the rep had written off, while the person is actually looking.
- Filter on **Lead has booked a call** being false to find the people who went quiet before they ever spoke to you.
- Filter on **Lead has paid** being true to catch customers coming back, and treat that as an upsell rather than a chase.
- Send it to the rep who owned the lead originally, not to the whole team.

---

:::info
Learn more about **[Leads](/docs/help/leads/overview)** here.
:::
