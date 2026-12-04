---
title: Lead converted
description: Be told the first time a lead converts, whichever way they do it.
order: 6
---

**Lead converted** fires the first time a lead converts, whether that is a form, a booking or a payment. It fires once per lead. If you want to hear about every form or every booking, use **[Form submitted](/docs/help/automations/form-submitted)** or **[Call booked](/docs/help/automations/call-booked)** instead.

---

## Configuration

Nothing to configure. Click **Continue**.

![The Lead converted trigger](./lead-converted-configure.png)

---

## Filters

![The fields you can filter on](./lead-converted-filter-fields.png)

- **Kind of first conversion** — what the lead did: a form, a booking, a payment.
- **Conversion name** — the name of the form or call.
- **Conversion source** — the tool it came from.
- **Attribution source** — how Trakyo credited it.
- **First touch title** — the first piece of content they came from.
- **Last touch title** — the most recent piece of content before they converted.
- **Number of touches** — how many times they engaged first.
- **Lead lifetime value (USD)** — everything this person has paid you.

---

## What Trakyo sends

```json
{
  "id": "msg_example",
  "type": "lead.converted",
  "timestamp": "2026-12-04T16:48:08.623Z",
  "api_version": "2026-11-13",
  "data": {
    "lead": {
      "id": "lead_00000000-0000-4000-8000-000000000001"
    },
    "links": {
      "lead": "https://app.trakyo.io/leads?id=00000000-0000-4000-8000-000000000001"
    },
    "conversion": {
      "id": "cnv_00000000-0000-4000-8000-0000000000e3",
      "kind": "form",
      "name": "Example application form",
      "event_type": "typeform_submission",
      "occurred_at": "2026-11-13T12:00:00.000Z",
      "recorded_at": "2026-11-13T12:00:01.000Z"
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

`conversion.kind` tells you which way they converted.

---

## How this trigger is typically used

- Count new leads without counting the same person twice.
- Move someone from cold outreach into nurture the moment they first put their hand up.
- Report on which content turns strangers into leads, rather than which content gets the most submissions.
- Filter on **Kind of first conversion** to treat someone who booked a call differently from someone who only downloaded a guide.

---

:::info
Learn more about **[Automations](/docs/help/automations/overview)** here.
:::
