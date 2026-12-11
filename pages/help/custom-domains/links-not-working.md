---
title: If your links stop working
description: Fix tracking links that will not load, and a custom domain that is missing when you create a link.
order: 3
---

Your tracking links run on your custom domain, so anything that changes on that domain
changes your links. This article covers the two problems we see most often, and two free
tools for checking a domain yourself.

---

## Error 1000: DNS points to prohibited IP

What you see:

- You click a tracking link, the page loads for a long time, and then a **Cloudflare**
  page appears headed **Error 1000 — DNS points to prohibited IP**.
- Going to the destination page directly, without a tracking link, does the same thing.

![The Cloudflare Error 1000 page](./error-1000.png)

The usual cause is an expired domain. Renew it with your registrar and the links come
back. Give it a few minutes afterwards: DNS takes a little time to catch up.

:::note[Still not working?]
If the domain is renewed and the links still fail, or the destination page works on its
own but fails through a tracking link, get in touch in your dedicated channel or email
**[support@trakyo.io](mailto:support@trakyo.io)**.
:::

---

## Your custom domain is missing when you create a link

What you see: you have connected your custom domain, but when you create a deeplink only
the default **Trakyo** domain is in the dropdown. Your own domain is not there.

1. Open the **Custom Domains** page.
2. Click **Verify** to check the domain's status.
3. If it is not verified, click **Verify** and work through the wizard again. Complete
   every step: DNS, SSL and the HTTP check.
4. Refresh the domain once verification has finished.
5. Create a deeplink again and look at the dropdown.

The domain should be there after a page refresh.

:::note[Still not working?]
If the wizard completes and the domain still does not appear, or the wizard fails or
sticks on a step although your DNS is correct, get in touch in your dedicated channel or
email **[support@trakyo.io](mailto:support@trakyo.io)**.
:::

---

## Check your DNS records are live

**[DNS Checker](https://dnschecker.org/)** tells you whether your records have reached DNS
servers around the world. Use it whenever you have changed your DNS, moved host, or
suspect a record has been deleted.

1. Go to **[dnschecker.org](https://dnschecker.org/)**.
2. Type your tracking subdomain, for example `go.example.com`.
3. Choose the record type — **A** for most setups.
4. Click **Search**.

Compare what comes back with the records the **Custom Domains** page gave you. If the
records are missing, or point somewhere else, someone has changed or deleted them and
they need to be put back.

:::warning
If you change or delete the DNS configuration for your tracking subdomain, every link on
that subdomain stops working, including links already published in video descriptions and
bios.
:::

---

## Check your SSL certificate

If people see a security warning, or you are told the certificate has expired, test it
with **[SSL Labs](https://www.ssllabs.com/ssltest)**. It is free, and it analyses the SSL
configuration of any web server on the public internet.

Type your domain, click **Submit**, and wait for the report. It tells you whether the
certificate is valid, who issued it, and when it expires.

---

:::info
Learn more about **[Custom Domains](/docs/help/custom-domains/overview)** here.
:::
