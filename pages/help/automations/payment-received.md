---
title: Payment received
description: Send every payment to your other tools, with the content it is credited to.
order: 2
---

**Payment received** fires when Trakyo records a payment, from a connected payment tool, the Custom Transaction webhook or the API. It does not fire on refunds — use **[Payment refunded](/docs/help/automations/payment-refunded)** for those.

---

## Configuration

Nothing to configure. Click **Continue**.

![The Payment received trigger](./payment-received-configure.png)

---

## Filters

![The fields you can filter on](./payment-received-filter-fields.png)

- **Amount (USD)** — the payment, converted to US dollars.
- **Currency** — the currency it was taken in.
- **Payment source** — the tool the payment came from.
- **Attribution source** — how Trakyo credited it.
- **First touch title** — the first piece of content the buyer came from.
- **Last touch title** — the most recent piece of content before they paid.
- **Number of touches** — how many times they engaged before paying.
- **Lead lifetime value (USD)** — everything this buyer has paid you.

---

## What Trakyo sends

```json
{
  "id": "msg_example",
  "type": "payment.succeeded",
  "timestamp": "2026-12-04T15:44:23.726Z",
  "api_version": "2026-11-13",
  "data": {
    "lead": {
      "id": "lead_00000000-0000-4000-8000-000000000001"
    },
    "links": {
      "lead": "https://app.trakyo.io/leads?id=00000000-0000-4000-8000-000000000001"
    },
    "payment": {
      "id": "txn_00000000-0000-4000-8000-0000000000e1",
      "kind": "payment",
      "amount": "497.00",
      "reason": null,
      "currency": "USD",
      "amount_usd": "497.00",
      "event_type": "stripe_payment",
      "is_reversal": false,
      "occurred_at": "2026-11-13T12:00:00.000Z",
      "recorded_at": "2026-11-13T12:00:01.000Z"
    },
    "attribution": {
      "source": "content",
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
      "lead_lifetime_value_usd": "497.00"
    }
  }
}
```

---

## How this trigger is typically used

- Post every sale into a revenue channel, with the content that earned it, so the team sees what is working.
- Add the buyer to your CRM as a customer, and take them out of the follow-up sequence they were in.
- Write each payment to a spreadsheet alongside its first and last touch.
- Filter on **Amount (USD)** so only the big ones reach you, and let the rest run quietly.

:::tip[Credit, not just cash]
The `attribution` block is what makes this more useful than your payment tool's own webhook: it carries the content that brought the buyer in.
:::

---

:::info
Learn more about **[Payment refunded](/docs/help/automations/payment-refunded)** here.
:::
