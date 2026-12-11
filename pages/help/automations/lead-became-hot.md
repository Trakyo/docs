---
title: Lead became hot
description: Be told when someone is engaging enough to be worth a call.
order: 7
---

**Lead became hot** fires when a lead starts meeting the rules you set: enough intent, over enough days, across enough of your content. It only applies to leads who have an email address and have not paid yet.

---

## Configuration

This is the one trigger you set up yourself, and Trakyo asks two plain questions rather than asking for numbers.

### How interested should someone be before we tell you?

![The first question](./lead-hot-q1.png)

- **A little interested** — active in the last week or two. One click or visit today is about 60. The most alerts.
- **Really interested** — came back on about 3 different days recently and looked at more than one piece of content. Most people pick this.
- **Super interested** — active right now, on 5 or more different days, across several pieces of content. The fewest alerts.
- **I'll decide myself** — three more questions, about days, content and clicks.

Your answer shows in the trigger's name on the canvas, so you can see it at a glance: **Lead became hot: score 75+ (hot)**.

### If the same person gets hot again, when can we tell you again?

![The second question](./lead-hot-q2.png)

- **As soon as it happens** — at most once an hour.
- **After a week** — most people pick this.
- **After a month**.
- **Something else** — any number of days from 1 to 30.

Trakyo then shows both answers back to you. The pencil on a row changes that answer, **Start over** runs the questions again, and **Set exact numbers** swaps the plain-English answers for the thresholds themselves.

![The two answers](./lead-hot-summary.png)

Clicks and visits are counted on your links and pages, and Meta lead forms too. The intent score rises with how recently, how often and how much a lead engages. The alert is sent when a lead starts meeting these rules.

:::tip[Start loose, then tighten]
Leave **Really interested** on for a week and see how many alerts you get. If it is too many, move up to **Super interested** before you touch anything else.
:::

---

## Filters

This trigger filters on the lead, not on a payment or a form.

![The fields you can filter on](./lead-hot-filter-fields.png)

- **Lead has an email**, **Lead has paid**, **Lead has booked a call** — true or false.
- **Lead's countries** — includes any of, or includes none of, the countries you pick.
- **Intent score**, **Total events**, **Active days** — numbers.

![The operators on a number field](./lead-hot-number-operators.png)

---

## What Trakyo sends

```json
{
  "id": "msg_example",
  "type": "lead.hot",
  "timestamp": "2026-12-08T17:46:33.696Z",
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
      "current": 82,
      "previous": 64
    },
    "message": "Hot lead: score 82 (was 64), 17 events over 4 active days.",
    "activity": {
      "days_quiet": null,
      "active_days": 4,
      "total_events": 17,
      "last_activity_at": "2026-11-13T12:00:00.000Z",
      "first_activity_at": "2026-11-02T15:04:00.000Z"
    },
    "last_touch": {
      "at": "2026-11-13T12:00:00.000Z",
      "type": "custom",
      "title": "Example newsletter",
      "source": "Newsletter",
      "content_id": "ci_00000000-0000-4000-8000-0000000000c2"
    },
    "first_touch": {
      "at": "2026-11-02T15:04:00.000Z",
      "type": "youtube",
      "title": "Example video",
      "source": "YouTube",
      "content_id": "ci_00000000-0000-4000-8000-0000000000c1"
    }
  }
}
```

`message` is a ready-made sentence you can drop straight into a Slack or email alert. The name, email and phone are there because **Include contact details** is on.

---

## How this trigger is typically used

- Send the lead to a sales channel so somebody calls them while they are still reading.
- Put them at the top of the setter's list for the day.
- Trigger a personal email rather than the next step of a sequence.
- Filter on **Lead's countries** so leads go to the rep who covers them.

---

:::info
Learn more about **[Leads](/docs/help/leads/overview)** here.
:::
