---
title: API & MCP
description: Connect Claude, ChatGPT or Codex to your Trakyo data, or build on it with the API.
order: 3
---

Everything you see in **Trakyo** is open to your AI assistant and to your own code. Ask
Claude or ChatGPT about your data in plain English, or build on the REST API.

![AI assistants and Trakyo](./api-mcp-trakyo.png)

---

## Connect your AI assistant

Open the **API & MCP** page in **Trakyo**. It takes about two minutes.

1. Click **Connect Claude** or **Connect ChatGPT**.
2. Approve access in the browser window that opens.
3. Ask it something, such as "What's making me money this month?"

![The API & MCP page in Trakyo](./api-mcp-page.png)

### Using Grok, Codex, Claude Code or another app

Any app that supports remote MCP servers — Streamable HTTP with OAuth — works. Point it at
this URL and approve access in the window that opens. Leave any API-key field empty.

```text
https://mcp.trakyo.io/mcp
```

**Codex**

```bash
codex mcp add trakyo --url https://mcp.trakyo.io/mcp
```

```bash
codex mcp login trakyo
```

The first command opens the approval screen. Run the second if it did not, or to reconnect
later.

**Claude Code**

```bash
claude mcp add --transport http trakyo https://mcp.trakyo.io/mcp
```

**Grok**

On grok.com, open **Connectors**, add a custom connector and paste the URL above. In Grok
Bot, or in Cursor, add it as a remote MCP server.

:::note
Grok Bot and Cursor share one connection. Connecting one replaces the other.
:::

### Trakyo Revenue Analyst, in Grok Bot

Instead of adding the server by hand, you can add the ready-made bot. It is read-only, and
it answers on what your content earns, why revenue moved, which leads to contact and what
to post next.

![The Trakyo Revenue Analyst bot](./grok-bot.png)

1. Open **[Trakyo Revenue Analyst](https://x.ai/bot/YpQFjehZzR_S7uvDIAGpm)** and click
   **Add to Grok Bot**. You need the Grok Bot app, and the page links to it if you do not
   have it yet.
2. Connect Trakyo when it asks.
3. Ask it something, such as "What's making me money?" or "Who should I call today?"

---

## What your assistant can see

Your metrics, your content and source performance, your leads — contact details, journeys
and notes — your payment history and your short links, across the whole account.

It is view-only unless you ticked **allow changes** on the approval screen, and a deletion
always asks you to confirm in the chat first.

Your assistant sees only the accounts you can open in Trakyo. It can never change anything on YouTube by itself: when it asks to change your video descriptions or pinned comments, it gives you a link, and nothing changes until you approve it on that Trakyo page.

:::note
Agencies also see **read all your client accounts** on that screen. Leave it ticked to ask
about any client you manage, read-only.
:::

### Disconnect it

Revoke the key named `claude-mcp-…` in the API keys list, and remove the Trakyo connector
in your AI app.

:::tip
The server URL is safe to share. Connecting always means signing in to **Trakyo** and
approving access first.
:::

---

## Build with the Trakyo API

Everything in the app — metrics, funnel, content and source performance, leads,
transactions, short links — is available over a REST API. Pull your data into spreadsheets,
dashboards or automations, or write back to it: log payments, create leads, manage links.

### Create an API key

On the same page, under **API Keys**, click **Create Key** and grant it the scopes it
needs. Each key is limited to the scopes you give it.

:::warning
The secret is shown once, when you create the key. Treat it like a password.
:::

### Authenticate your requests

Send the key as a bearer token:

```bash
curl https://api.trakyo.io/v1/metrics \
  -H "Authorization: Bearer tky_live_..."
```

:::note
Each key can make 120 requests at once, then 5 a second. Lists and reports can take 20 at once, then 2 a second, and writes 60 a minute. See [Rate limits](/docs/rate-limits).
:::

---

:::info
Learn more in the **[API reference](/docs/api)**.
:::
