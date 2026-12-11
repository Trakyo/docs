---
title: Trakyo skills for coding agents
description: Teach Claude Code, Cursor or any coding agent to install Trakyo tracking and keep it working.
draft: true
order: 19
---

Trakyo publishes three open-source skills for coding agents. Once a skill is installed, your agent knows how Trakyo tracking works, so it can put the tag on your site, send conversions from your backend, and avoid breaking attribution when it changes something.

They are free, MIT-licensed and public: **[github.com/Trakyo/skills](https://github.com/Trakyo/skills)**.

---

## Who this is for

Anyone who builds or changes their own site with a coding agent — Claude Code, Cursor, Codex, Lovable, v0, or any other agent that reads skill files.

If a developer handles your site for you, send them the link. If you do not touch code at all, you do not need this.

---

## The three skills

- **`trakyo-install`** — installing the tag on a site, or auditing an install that "isn't working". It covers the exact tag shape, the redirect and URL rules that keep the Trakyo ID alive, booking and form embeds, the quirks of each site builder, and how to verify the result.
- **`trakyo-conversions`** — sending purchases, signups, bookings and webinar attendance from a backend or a thank-you page, so revenue is credited to the video, ad or link that earned it.
- **`trakyo-tracking-guard`** — any change to a site that is already tracked. It knows the six ways tracking breaks silently, runs a check before you deploy, and can write the Trakyo rules into your project's `AGENTS.md` so the next agent follows them too.

Each one names which of the others to use instead, so an agent holding all three picks the right skill on its own.

---

## Install them

For Claude Code, as a plugin with all three skills:

```bash
claude plugin marketplace add Trakyo/skills
```

```bash
claude plugin install trakyo@trakyo
```

For any other agent, through the skills CLI:

```bash
npx skills add Trakyo/skills
```

To install a single skill:

```bash
npx skills add Trakyo/skills --skill trakyo-install -a claude-code
```

:::tip[Install the guard even if nothing is broken]
`trakyo-tracking-guard` is the one that pays off quietly. Most tracking does not break on the day it is installed — it breaks months later, when someone adds a redirect or cleans up a URL and nobody notices the attribution stopped.
:::

---

## What they do and do not touch

- **Nothing is fetched while a skill runs.** Everything your agent reads is in the public repository.
- **They change only what the task names:** the tag in your HTML or layout, redirects and URL handling, forms and checkout links, conversion calls in your backend, and an `AGENTS.md` section. They never touch credentials, CI secrets or deployment configuration.
- **One script, `check-install.mjs`,** makes requests to the URLs you give it and, only if you supply an API key, to the Trakyo API. It writes no files and needs Node 18 or newer.

The repository explains all of this in full, and the script is under 400 lines with no dependencies, so your developer can read it before running anything.

---

:::info
Learn more about **[API & MCP](/docs/help/settings/api-and-mcp)** here.
:::
