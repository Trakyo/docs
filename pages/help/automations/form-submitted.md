---
title: Form submitted
description: Send every opt-in to your other tools, with the content that earned it.
order: 5
---

**Form submitted** fires every time someone submits a connected form — Typeform, Kit, ClickFunnels, GoHighLevel or a Custom Form.

---

## Configuration

Nothing to configure. Click **Continue**.

![The Form submitted trigger](./form-submitted-configure.png)

---

## Filters

![The fields you can filter on](./form-submitted-filter-fields.png)

- **Form name** — the form that was filled in.
- **Form source** — the tool it came from.
- **Attribution source** — how Trakyo credited it.
- **First touch title** — the first piece of content they came from.
- **Last touch title** — the most recent piece of content before they opted in.
- **Number of touches** — how many times they engaged first.
- **Lead lifetime value (USD)** — everything this person has paid you.

---

## What Trakyo sends

```json
{
  "id": "msg_example",
  "type": "form.submitted",
  "timestamp": "2026-12-04T16:36:06.263Z",
  "api_version": "2026-11-13",
  "data": {
    "form": {
      "id": "cnv_00000000-0000-4000-8000-0000000000e3",
      "kind": "form",
      "name": "Example application form",
      "event_type": "typeform_submission",
      "occurred_at": "2026-11-13T12:00:00.000Z",
      "recorded_at": "2026-11-13T12:00:01.000Z"
    },
    "lead": {
      "id": "lead_00000000-0000-4000-8000-000000000001"
    },
    "links": {
      "lead": "https://app.trakyo.io/leads?id=00000000-0000-4000-8000-000000000001"
    },
    "attribution": {
      "source": null,
      "last_touch": {
        "id": "ci_00000000-0000-4000-8000-0000000000c2",
        "type": "custom",
        "title": "Example newsletter"
      },
      "first_touch": {
        "id": "ci_00000000-0000-4000-8000-0000000000c1",
        "type": "youtube",
        "title": "Example video"
      },
      "touch_count": 3,
      "lead_lifetime_value_usd": null
    }
  }
}
```

---

## How this trigger is typically used

- Start the follow-up sequence that belongs to the form they filled in.
- Add the opt-in to your email tool with the content they came from as a tag.
- Send applications straight to the setter who will call them.
- Filter on **Form name** so each lead magnet feeds its own sequence.

---

:::info
Learn more about **[Call booked](/docs/help/automations/call-booked)** here.
:::
