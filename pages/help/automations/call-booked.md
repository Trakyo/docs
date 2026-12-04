---
title: Call booked
description: Send every booking to your other tools, with the content that earned it.
order: 4
---

**Call booked** fires every time someone books a call through a connected calendar tool, such as Calendly, GoHighLevel, iClosed or HubSpot.

---

## Configuration

Nothing to configure. Click **Continue**.

![The Call booked trigger](./call-booked-configure.png)

---

## Filters

![The fields you can filter on](./call-booked-filter-fields.png)

- **Booking name** — the name of the call that was booked.
- **Booking source** — the calendar tool it came from.
- **Attribution source** — how Trakyo credited it.
- **First touch title** — the first piece of content they came from.
- **Last touch title** — the most recent piece of content before they booked.
- **Number of touches** — how many times they engaged before booking.
- **Lead lifetime value (USD)** — everything this person has paid you.

---

## What Trakyo sends

```json
{
  "id": "msg_example",
  "type": "booking.created",
  "timestamp": "2026-12-04T16:21:11.916Z",
  "api_version": "2026-11-13",
  "data": {
    "lead": {
      "id": "lead_00000000-0000-4000-8000-000000000001"
    },
    "links": {
      "lead": "https://app.trakyo.io/leads?id=00000000-0000-4000-8000-000000000001"
    },
    "booking": {
      "id": "cnv_00000000-0000-4000-8000-0000000000e4",
      "kind": "booking",
      "name": "Discovery call",
      "event_type": "calendly_booking",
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

---

## How this trigger is typically used

- Hand the rep the content the person came from before the call starts, so they open with something relevant.
- Post new bookings into a sales channel as they land.
- Create the deal in your CRM the moment the call is booked, not after it happens.
- Filter on **Booking name** so each call type goes to the team that runs it.

:::tip[Give the rep the first touch]
`attribution.first_touch.title` is the video or ad that brought this person in. It is the single most useful thing to put in the notification.
:::

---

:::info
Learn more about **[Form submitted](/docs/help/automations/form-submitted)** here.
:::
