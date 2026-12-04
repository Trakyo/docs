---
title: Quiet lead came back
description: Be told when someone who went quiet starts engaging again.
order: 8
---

**Quiet lead came back** fires when a lead who had gone quiet becomes active again. Someone who read everything a month ago, disappeared, and has just clicked another link is worth a message today.

---

## Configuration

A lead came back when all of these are true.

![The Quiet lead came back settings](./quiet-lead-configure.png)

- **Quiet for at least … days, then active again** — how long the silence has to be. The default is 7 days. This one is always applied, and it shows in the trigger's own name on the canvas.
- **Intent score is now at least** — how warm they are now they are back. Default 50.
- **Before going quiet, active on at least … different days** — so a one-click visitor from months ago does not count as a comeback. Default 2.
- **Before going quiet, at least … clicks and visits** — the same idea, by volume. Default 3.
- **Alert about the same lead again only after … days** — stops repeat alerts for the same person. Default 7.

Clicks and visits are counted on your links and pages, and Meta lead forms too.

---

## Filters

The same fields as **[Lead became hot](/docs/help/automations/lead-became-hot)**, plus **Days quiet**.

![The fields you can filter on](./quiet-lead-filter-fields.png)

- **Lead has an email**, **Lead has paid**, **Lead has booked a call** — true or false.
- **Lead's countries** — includes any of, or includes none of.
- **Intent score**, **Total events**, **Active days**, **Days quiet** — numbers.

---

## What Trakyo sends

```json
{
  "id": "msg_example",
  "type": "lead.returned",
  "timestamp": "2026-12-04T17:00:31.274Z",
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
Learn more about **[Lead became hot](/docs/help/automations/lead-became-hot)** here.
:::
