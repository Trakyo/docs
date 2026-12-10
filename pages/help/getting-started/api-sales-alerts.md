---
title: How To Use Trakyo API To Print $1M
description: Build your own lead alerts on top of the Trakyo API, so your sales team calls people while they are still on the page.
draft: true
order: 20
---

The Trakyo API lets you build alerts that are exactly as strict, or as loose, as your sales process needs. The pattern is always the same: a small job runs every few minutes, checks Trakyo against your other tools, and posts into Slack when someone does something worth a phone call.

<iframe width="560" height="315" src="https://www.loom.com/embed/db7b5eb56da74669b6ced14a6e57a662" title="How to use the Trakyo API to build custom lead alerts" allowfullscreen></iframe>

:::note[You may not need any of this]
**[Automations](/docs/help/automations/overview)** sends the same events to Slack, Zapier, Make or n8n with no code at all. Build on the API when you want conditions Automations does not offer — such as checking Trakyo against your webinar tool and your CRM before deciding whether to alert.
:::

---

## Which funnels this works for

The alerts depend on Trakyo knowing who the person is, so the earlier you identify a lead, the more you get out of this:

- Webinar funnels.
- Newsletters.
- Base44 opt-in funnels.
- A standard VSL funnel with an opt-in in front of it.
- Application funnels, once they have applied.
- Low-ticket ascension funnels.

A direct-to-calendar call funnel is harder. Until someone books, there is no identifier to match on, so there is nothing to alert about.

---

## What you can catch

- A webinar opt-in clicking the booking page link.
- A webinar opt-in clicking the replay link.
- A webinar opt-in clicking a link in a follow-up email.
- A no-show clicking anything in your funnel.
- Someone who opted in weeks ago, went quiet, and has just clicked a lead magnet on your story.
- Someone in your low-ticket offer opening the upsell VSL.
- An old lead clicking one of your ads.
- A lead's full journey, the moment they enter your funnel.

Each of these lets your team reach the warmest person in the pipeline first, while the page is still open on their screen.

---

## What you need

Two separate questions: where you write the code, and where it runs.

Write it anywhere — your laptop is fine. But it has to **run** somewhere that never sleeps, or the alerts stop when your laptop closes.

- **A coding tool with AI**, such as Claude Code.
- **A virtual private server**, or a free equivalent such as GitHub Actions or Cloudflare Workers.
- **Your Trakyo API key**, from the API page in Trakyo.
- **The API keys for everything else** you want the system to check or act on: your CRM, Zoom or WebinarJam, your calendar tool, Airtable.

Setting up a VPS:

<iframe width="560" height="315" src="https://www.loom.com/embed/dd5238cad723496b9ea4a515f652f87e" title="Setting up a VPS" allowfullscreen></iframe>

:::tip[Why a server rather than a scheduled job]
A server lets you keep every API connected at once, so your coding tool becomes the interface between all of them. When something happens in Trakyo, it can act on it in your CRM in the same step.
:::

Connecting GoHighLevel, using a custom CLI — the **[CLI download is here](https://drive.google.com/drive/folders/1P5Xs0_3KShyGoGl3P5j6LUoxUD34G-zb?usp=drive_link)**:

<iframe width="560" height="315" src="https://www.loom.com/embed/eb24db13d80242a0ac0281059e305bc2" title="Connecting GoHighLevel to a VPS" allowfullscreen></iframe>

Connecting Ads Manager:

<iframe width="560" height="315" src="https://www.loom.com/embed/53f42515b8144e1b90d2ca320f927fec" title="Connecting Ads Manager to a VPS" allowfullscreen></iframe>

---

## Connect Slack

Everything above needs one last piece: a way for your code to put a message in Slack. It takes about ten minutes.

First, know which of the two things you want. **Alerts** are your code posting into a channel by itself, with nobody asking — that is what every job below needs. **An agent you can talk to** answers questions you type. Start with alerts.

A bot is a robot member of your team. Like any team member it needs an account, permission to do its job, and an invite to the room.

1. Go to **[api.slack.com/apps](https://api.slack.com/apps)**, click **Create New App**, then **From scratch**. Give it a name your team will recognise in the channel.
2. In the left menu, click **OAuth & Permissions** and scroll to **Bot Token Scopes**. Scopes are permissions — the same idea as an app asking to use your camera. Add these four:

```
chat:write          let it post messages
channels:history    let it read a public channel
groups:history      let it read a private channel
users:read          let it show people's names instead of ID codes
```

3. Scroll back up and click **Install to Workspace**. Slack gives you a long code starting with `xoxb-`, called a token.
4. Go to the channel you want the alerts in and type `/invite @YourBotName`.
5. Click the channel name at the top and scroll to the bottom of the **About** tab. Copy the short code starting with `C` — that is the channel ID.

:::warning[Only the first scope is needed today]
Add all four anyway. Coming back for them later means reinstalling the whole app.
:::

:::danger[A token is a password for programs]
Anything holding your `xoxb-` token can post as your bot. Never paste it into a chat, a screenshot or anywhere public, and never put it in the script itself — keep it in its own file beside the script.
:::

### Test it before you build anything

Give your coding tool the token and the channel ID and ask it to send a test message to that channel. If a message shows up in Slack, the wiring is done. Everything after this is only about deciding when to send one.

---

## Write your first check

Each alert needs two things:

- **A criterion** — who counts. "Attended last week's webinar."
- **A trigger** — what they just did. "Clicked any link in our funnel."

Then describe it in plain English. For example:

> When someone has attended a previous webinar according to the Zoom API, and has never booked a call according to the Calendly API, put a notification in Slack when they click any link in our funnel.

Or, to start smaller:

> I have a Slack bot token and a Trakyo API key. Write me a script that checks Trakyo for new opt-ins since the last time it ran, and posts each one to Slack channel C0123456789 with the lead's name, email and what they clicked. Save the time of the last run to a file so the same lead never gets posted twice in the same day. Then set it up to run every 5 minutes.

A job that runs on a schedule is called a cron — an alarm clock for your computer.

:::warning[Saving the time of the last run matters more than it looks]
Without it the script has no memory. Every five minutes it wakes up, sees your entire lead list as brand new, and posts all of it again. Forever.
:::

---

## What a working set-up looks like

Five jobs, all running on the same server. Most run every five minutes rather than on instant webhooks: Trakyo's analytics take about a minute to catch up anyway, and five minutes is still fast enough that "they have it open right now" is true when the alert says so.

**Journey threading**, every 5 minutes. Watches the three channels where the alerts land — opt-ins, purchases, booked calls. When a new one appears, it pulls that lead's whole journey out of Trakyo and posts it as a threaded reply underneath. The alert stays one clean line and the history is one click away instead of clogging the channel.

**Upsell alert**, every 5 minutes. Fires when someone who already joined the free course opens the secret training link. They have said yes once and they are looking at the next thing. The alert carries their phone number, their CRM link and their Instagram handle, so a setter can reach them on all fronts while it is still open on their screen.

**Re-engagement flag**, every 5 minutes. Finds leads who opted in, never bought, went quiet for a few days, then clicked something again on their own. These are already paid for, something pulled them back, and normally nobody would ever know. The full journey goes in the thread so the setter can see what they came back for.

**End of day report**, once a day. One summary into the team channel: clicks, opt-ins, bookings, closes. Plus a chase list of anyone who joined the free course and never got logged properly, so nothing falls through.

**Payment guard**, every 15 minutes. Strips out payments for a second product sold through the same checkout, so they never pollute the revenue numbers. It keeps a full log of everything it removes.

:::tip[Anything that deletes data should show you what it deleted]
Write the log first, then the deletion.
:::

---

## Alerts tell you, agents answer you

If you would rather ask questions than be told things, there is a route with no code at all. Trakyo gives you an MCP server, and its address is on the same page as your API key. Connect it to Claude, put Claude in your Slack, and you can ask "who are my hottest leads right now" in a channel and get a real answer.

The catch is that it only works when somebody asks. It cannot wake up at 6am and tell you something you did not think to ask about. That is what the alerts above are for.

---

:::info
Learn more about **[Automations](/docs/help/automations/overview)** here.
:::
