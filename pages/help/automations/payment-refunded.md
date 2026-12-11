---
title: Payment refunded
description: Be told when money goes back, and keep your other tools in step.
order: 3
---

**Payment refunded** fires when a payment is reversed. Every refund sends, whether it is part of the payment or all of it.

---

## Configuration

Nothing to configure. Click **Continue**.

![The Payment refunded trigger](./refund-configure.png)

---

## Filters

![The fields you can filter on](./refund-filter-fields.png)

- **Amount (USD, negative)** — the refund, as a minus number in US dollars.
- **Reason** — why it was reversed.
- **Payment source** — the tool the refund came from.

---

## What Trakyo sends

```json
{
  "id": "msg_example",
  "type": "payment.reversed",
  "timestamp": "2026-12-04T16:04:35.315Z",
  "api_version": "2026-11-13",
  "data": {
    "lead": {
      "id": "lead_00000000-0000-4000-8000-000000000001"
    },
    "links": {
      "lead": "https://app.trakyo.io/leads?id=00000000-0000-4000-8000-000000000001"
    },
    "payment": {
      "id": "txn_00000000-0000-4000-8000-0000000000e2",
      "kind": "payment",
      "amount": "-497.00",
      "reason": "refund",
      "currency": "USD",
      "amount_usd": "-497.00",
      "event_type": "stripe_payment",
      "is_reversal": true,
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
      "lead_lifetime_value_usd": "0.00"
    }
  }
}
```

The amount is negative, `is_reversal` is true, and `lead_lifetime_value_usd` is what the lead has paid you after the refund.

---

## How this trigger is typically used

- Tell the team straight away, so nobody keeps selling to someone who just asked for their money back.
- Mark the customer as refunded in your CRM and stop their onboarding emails.
- Cut off access to whatever they bought.
- Keep a refund log next to your sales one, so your reporting matches your payment tool.

:::note[Refunds also show on the Transactions page]
A refund appears there as a minus amount, dated the day of the refund, not the day of the sale.
:::

---

:::info
Learn more about **[Payment received](/docs/help/automations/payment-received)** here.
:::
