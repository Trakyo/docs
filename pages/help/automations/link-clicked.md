---
title: Link clicked
description: Send every click on a tracking link, with where it came from and who clicked.
order: 9
---

**Link clicked** fires every time someone clicks one of your tracking links, or scans its QR code.

:::warning[This one is noisy]
A busy link can fire hundreds of times a day. Add a filter, or point it at something built to take the volume.
:::

---

## Configuration

Nothing to configure. Click **Continue**.

![The Link clicked trigger](./link-clicked-configure.png)

---

## Filters

![The fields you can filter on](./link-clicked-filter-fields.png)

- **Trakyo Deeplink** — the deeplink's own key, the part after the slash.
- **Destination URL** — where the link sends people.
- **Link domain** — which of your domains it is on.
- **Click source (link or qr)** — whether it was clicked or scanned.
- **Referrer** — the page the click came from.
- **Visitor country code** — a two-letter code, such as `US`.
- **Device type** — mobile, desktop and the like.
- **Content title** and **Content type** — the content the link belongs to.

All of these are text fields, so you get is, is not, contains, does not contain, exists and does not exist.

![The operators on a text field](./link-clicked-operators.png)

---

## What Trakyo sends

```json
{
  "id": "msg_example",
  "type": "link.clicked",
  "timestamp": "2026-12-04T17:03:44.599Z",
  "api_version": "2026-11-13",
  "data": {
    "lead": {
      "id": "lead_00000000-0000-4000-8000-000000000001"
    },
    "link": {
      "id": "00000000-0000-4000-8000-0000000000a1",
      "key": "free-guide",
      "domain": "go.example.com",
      "short_url": "https://go.example.com/free-guide",
      "destination_url": "https://example.com/guide?utm_source=youtube"
    },
    "click": {
      "id": "clk_00000000-0000-4000-8000-0000000000e5",
      "source": "link",
      "referrer": "https://www.youtube.com/",
      "occurred_at": "2026-11-13T12:00:00.000Z"
    },
    "links": {
      "lead": "https://app.trakyo.io/leads?id=00000000-0000-4000-8000-000000000001"
    },
    "content": {
      "id": "ci_00000000-0000-4000-8000-0000000000c1",
      "type": "youtube",
      "title": "Example video"
    },
    "visitor": {
      "geo": {
        "city": "Austin",
        "region": "Texas",
        "country": "United States",
        "timezone": "America/Chicago",
        "continent": "North America",
        "region_code": "TX",
        "country_code": "US"
      },
      "device": {
        "os": "iOS",
        "type": "mobile",
        "in_app": false,
        "browser": "Mobile Safari",
        "webview": false,
        "user_agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1"
      },
      "screen": null,
      "network": {
        "asn": "AS7018",
        "isp": "AT&T Services, Inc.",
        "type": "isp",
        "mobile_carrier": null
      },
      "privacy": {
        "tor": false,
        "vpn": false,
        "proxy": false,
        "relay": false,
        "hosting": false,
        "residential_proxy": null
      },
      "language": "en-US"
    }
  }
}
```

`click.source` is `link` or `qr`. The `visitor` block carries where they were, what they were on, and whether the click came through a VPN or a proxy.

`network.type` is `isp` (home or mobile internet), `hosting` (a data centre, which includes Google, Cloudflare WARP and Zscaler, so a real person can show up as `hosting`), `education`, `government`, or `null` when we can't tell. `mobile_carrier` is `null` for now.

:::note[Include contact details]
With the toggle on, Trakyo also sends the visitor's IP address and ad ids, and the lead's email, phone and name when it knows them.
:::

---

## How this trigger is typically used

- Watch a launch in real time, filtered to that one **Trakyo Deeplink**.
- Send QR scans somewhere separate by filtering **Click source** to `qr`, so you can see whether print is working.
- Filter on **Visitor country code** when you only sell in certain places.

---

:::info
Learn more about **[Page viewed](/docs/help/automations/page-viewed)** here.
:::
