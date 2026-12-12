---
title: Fathom
description: Watch your sales calls in each lead's journey, and get calls marked as no-show or qualified for you.
order: 24
---

Connect your Fathom recorder and every call you record with a lead shows up in that lead's
journey in **Trakyo**. Click the picture to watch the call right there.

**Trakyo** also marks the booked call for you:

- **No-show** when only your team talked on a short call.
- **Qualified** or **Not qualified**, when you tell **Trakyo** who counts as qualified, in your own words. AI reads the call and decides.

A mark you set yourself always stays.

:::warning
**Trakyo** finds the lead by the email address of the person you invited to the call. A call
with nobody who is already a lead in **Trakyo** is not kept.
:::

---

## Get your Fathom key

1. In Fathom, open **[Settings → API Access](https://fathom.video/customize#api-access-header)**.
2. Click **Generate API Key** and copy it.

Each closer can add their own key, so their calls come in too.

---

## Connect it in Trakyo

1. Open the **[Integrations](https://app.trakyo.io/integrations)** page and click **Connect** on the Fathom card.
2. Paste the key and click **Connect**.
3. Say who counts as qualified, for example "Owns a business making $10k+ a month and can start within 30 days". Or click **I'll mark it myself**.

**Trakyo** then reads your calls from the last 30 days. New calls come in by themselves.

![The Fathom card in Trakyo](./fathom-card.png)

---

## What you see

On a lead's **Journey** tab, each recorded call sits at the time it happened, with its
length, who recorded it, the call's marks and Fathom's summary. When the AI marked the call
qualified or not, one line says why.

![A recorded call in a lead's journey](./fathom-journey.png)

The Fathom card shows what it did in the last 30 days: calls with leads, no-shows marked and
calls marked qualified.

---

## Good to know

- The video plays in Fathom's own player. A recording that is private in Fathom may ask you to sign in.
- **Trakyo** keeps Fathom's summary and the link to the call, never the transcript.
- Up to 200 calls an account a day are read by AI.
- In the API, a lead's calls are at `GET /v1/leads/{id}/call-recordings`, and the MCP connector's `get_lead` returns them.
