---
title: How To Use Trakyo API To Print $1M
description: Build your own lead alerts on top of the Trakyo API, so your sales team calls people while they are still interested.
order: 2
draft: true
---

The Trakyo API lets you build alerts that are exactly as strict, or as loose, as your sales process needs. The pattern is always the same: something happens in your funnel, a script checks it against the Trakyo API, and a message lands in Slack so a rep can act on it the same hour.

:::note[You may not need any of this]
**[Automations](/docs/help/automations/overview)** sends the same events to Slack, Zapier, Make or n8n with no code at all. Build on the API when you want conditions Automations does not offer — for example, cross-checking Trakyo against your webinar tool and your CRM before deciding whether to alert.
:::

---

## Which funnels this works for

The alerts depend on Trakyo knowing who the person is, so they work best where you identify the lead early:

- Webinar funnels, where people register before they attend.
- Newsletter and lead magnet opt-ins.
- A VSL with an opt-in in front of it.
- Application funnels.
- Low-ticket offers, where you get the buyer's details at checkout.

A direct-to-calendar call funnel is harder. Until someone books, there is no identifier to match on, so there is nothing to alert about.

---

## What you need

- **A coding tool with AI**, such as Claude Code.
- **Somewhere for the code to run.** Your laptop is fine for writing it, but the alerts have to keep running when the lid is shut. A virtual private server is the usual answer. Free options such as GitHub Actions or Cloudflare Workers also work.
- **Your Trakyo API key**, from the API page in Trakyo.
- **The API keys for everything else you want to check against** — your CRM, your webinar software, your calendar tool.

:::tip[Why a server rather than a scheduled job]
A server lets you keep several APIs connected at once. Your script can look at Trakyo, your CRM and your webinar tool in the same check, which is what makes the conditions worth writing.
:::

---

## Set up the Slack bot

1. Go to **[api.slack.com/apps](https://api.slack.com/apps)** and click **Create New App**, then **From scratch**.
2. Give the bot a name.
3. Open **OAuth & Permissions** and add the bot token scopes it needs to post messages and read channels.
4. Go back to the app's home page and click **Install to Workspace**. Slack gives you a bot token.
5. Give that token to your coding tool and let it wire the bot up.
6. Invite the bot into the channel you want the alerts in, with `/invite @yourbotname`.

A bot that only posts alerts is much simpler than one you can talk to, and the alerts are the part that makes money. Start there.

---

## Write the checks

Each alert is a small job that runs on a schedule — every five minutes, say — and needs two things:

- **A criterion:** who counts. "Attended last week's webinar." "Bought the low-ticket offer." "Opted in and then went quiet."
- **A trigger:** what they just did. "Clicked any Trakyo deeplink." "Clicked this one link."

Describe both in plain English to your coding tool and it will write the job. The useful part is the combination: not "someone clicked a link", but "someone who attended the webinar and has not booked a call just clicked a link".

### Alerts worth building first

- **Attended, never booked, clicked again.** On a webinar with a 30% booking rate, this is most of your attendees. When one of them clicks anything — an email, a link in a YouTube description, a lead magnet — they are worth a call.
- **Went quiet, came back.** Someone who opted in weeks ago and stopped engaging has just clicked a newsletter link. Tell the rep who owned them.
- **No-showed a call, then clicked.** They are not a dead lead.
- **Low-ticket buyer clicked the upsell.** They are inside the course, watching the VSL for the next thing. Call them now.
- **Organic lead clicked an ad.** Someone already in your pipeline is now seeing your paid traffic.
- **The full journey under every opt-in.** Post each opt-in, booking and payment to Slack, and thread the lead's Trakyo journey underneath. Now a rep can open a call already knowing which video brought the person in.

---

## Keep the alerts usable

- **Store the time of the last alert for each lead**, and do not alert on the same person again inside your own cooldown. Without this, one busy lead fills the channel.
- **Remember that a five-minute job runs every five minutes.** Anything that matches repeatedly will post repeatedly.
- **Mute the obvious funnel hackers.** Someone clicking every link you own is not a buyer.
- **Put the alerts in their own channel**, separate from everything else your team reads.
- **Link out from the alert** — to the lead in Trakyo, and to their record in your CRM — so the rep is one click from acting.

:::warning[Expect to fix it twice]
The first version of an alert almost always fires too often or not at all. Run it for a day, look at what it caught, and tighten the criterion before you add the next one.
:::

---

:::info
Learn more about **[Automations](/docs/help/automations/overview)** here.
:::
