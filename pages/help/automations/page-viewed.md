---
title: Page viewed
description: Send every page view on your tracked site, with its UTMs and the visitor's details.
order: 10
---

**Page viewed** fires every time someone loads a page carrying your tracking script. The script has to be on the page — see **[Add the tracking script to your site](/docs/help/custom-domains/add-tracking-script)**.

:::warning[This one is noisy]
On a busy site this fires constantly. Filter it down to the pages you care about, such as your checkout or your booking page.
:::

---

## Configuration

Nothing to configure. Click **Continue**.

![The Page viewed trigger](./page-viewed-configure.png)

---

## Filters

![The fields you can filter on](./page-viewed-filter-fields.png)

- **Page URL** — the whole address, query string included.
- **Page path** — just the path, such as `/guide`.
- **UTM source** and **UTM campaign** — the parameters the visit arrived with.
- **Referrer** — the page they came from.
- **Visitor country code** — a two-letter code, such as `US`.
- **Device type** — mobile, desktop and the like.
- **Content title** and **Content type** — the content the visit is credited to.

All of these are text fields.

![The operators on a text field](./page-viewed-operators.png)

:::tip[Filter on Page path, not Page URL]
A path matches however the visitor arrived. A full URL carries whatever UTMs happened to be on the end, so it rarely matches twice.
:::

---

## The webhook

**Include contact details** adds more here than on the other triggers: the visitor's IP address and ad ids (Meta `fbp` and `fbc`, and on page views `fbclid`, `gclid` and the like), and the lead's email, phone and name when known.

![The webhook on Page viewed](./page-viewed-webhook.png)

---

## What Trakyo sends

```json
{
  "id": "msg_example",
  "type": "page.viewed",
  "timestamp": "2026-12-04T17:08:30.748Z",
  "api_version": "2026-11-13",
  "data": {
    "lead": {
      "id": "lead_00000000-0000-4000-8000-000000000001"
    },
    "links": {
      "lead": "https://app.trakyo.io/leads?id=00000000-0000-4000-8000-000000000001"
    },
    "visit": {
      "id": "vis_00000000-0000-4000-8000-0000000000e6",
      "url": "https://example.com/guide?utm_source=youtube&utm_campaign=launch",
      "utm": {
        "term": null,
        "medium": null,
        "source": "youtube",
        "content": null,
        "campaign": "launch"
      },
      "path": "/guide",
      "ad_id": null,
      "query": {
        "utm_source": "youtube",
        "utm_campaign": "launch"
      },
      "title": "The free guide",
      "domain": "example.com",
      "referrer": "https://go.example.com/",
      "occurred_at": "2026-11-13T12:00:05.000Z"
    },
    "content": null,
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
      "screen": {
        "width": 390,
        "height": 844,
        "timezone": "America/Chicago",
        "pixel_ratio": 3,
        "viewport_width": 390,
        "viewport_height": 664
      },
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

`network.type` is `isp` (home or mobile internet), `hosting` (a data centre, which includes Google, Cloudflare WARP and Zscaler, so a real person can show up as `hosting`), `education`, `government`, or `null` when we can't tell. `mobile_carrier` is `null` for now.

---

## How this trigger is typically used

- Catch people who reach your checkout and do not buy, by filtering **Page path** to that page.
- Tell a rep when a lead they are working goes back to the pricing page.
- Send views into your own analytics or warehouse, with the UTMs already split out.
- Filter on **UTM campaign** to follow one launch without the rest of your traffic.

---

:::info
Learn more about **[Add the tracking script to your site](/docs/help/custom-domains/add-tracking-script)** here.
:::
