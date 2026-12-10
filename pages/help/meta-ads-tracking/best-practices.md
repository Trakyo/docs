---
title: Best practices for tracking Meta Ads
description: The setup choices that keep your Meta attribution accurate, and the mistakes that quietly break it.
draft: true
order: 3
---

This article covers the habits that keep Meta Ads tracking accurate: where the URL parameters go, which pixel to send conversions to, and what to check when the numbers look wrong.

---

## Add the parameters to new ads, not live ones

Trakyo's URL parameters live inside each ad. Adding them to an ad that is already running counts as editing that ad, and Meta can send the ad set back into its learning phase afterwards. Learning is per ad set, so editing the ads in every ad set at once puts the whole campaign back into learning at the same time.

Trakyo never changes anything in your ads. Connecting your account only reads data.

- **Best:** add the parameters when you create the ad, before it goes live. New campaigns are tracked from their first impression and nothing re-learns.
- **If you need to cover ads that are already running:** make every change in one sitting, so the ad sets go through learning once rather than once per edit.

:::warning[Learning is not a loss of data]
An ad set in learning keeps running and keeps spending, and your Trakyo figures are unaffected. Ads restart learning for all sorts of ordinary edits. It is a reason to choose your moment, not a reason to skip tracking.
:::

---

## Append the parameters, keep your own

If you already use UTM parameters in your ads, Trakyo's parameters go **after** yours, not instead of them. Replacing your own parameters breaks whatever reporting you had before, and Trakyo does not need them removed.

---

## Cover every ad, not just the main one

Attribution is per ad, so an ad without the parameters produces visits Trakyo cannot tie to anything. Those show up as untracked traffic on your dashboard, and the ad looks like it earned nothing.

Work through every active ad in every ad set, including the ones you forgot you were still running.

---

## Point your ads at pages that carry the tracking script

The parameters tell Trakyo which ad a visitor came from. The script on the page is what records the visit. If an ad lands on a page without the script, that click is invisible no matter how well the ad is tagged.

This catches people out when a funnel has more than one page: the sales page has the script, the new landing page does not.

:::note[Check every landing page you advertise to]
Learn more about **[Add the script to your site builder](/docs/help/custom-domains/add-tracking-script)** here.
:::

---

## Give Trakyo its own dataset in Meta

If you use the Conversions API to send conversions back to Meta, send them to a dataset that nothing else writes to.

Meta merges two reports of the same conversion only when both carry the same event id. An event from your website and an event from Trakyo never share one, so Meta counts both. The same registration appears twice, and your cost per registration looks half of what it really is.

Two setups are safe:

1. **Create a new, empty dataset in Meta Events Manager**, name it something like `Trakyo`, and pick that one when you add a dataset in Trakyo. This is the one we recommend.
2. **Keep one pixel**, and turn those events off on your website so Trakyo is the only sender.

:::danger[Never send Trakyo into a pixel your website already feeds]
Any tool sending the same events into a pixel your site already reports to will double count, and Meta cannot undo the numbers for days it has already reported. If you are not sure whether your website sends Lead, Purchase, Schedule or CompleteRegistration to a pixel, create a new dataset.
:::

---

## Sending conversions back is optional

Trakyo reads your ad data and attributes your revenue whether or not you send anything back to Meta. The Conversions API is there for when you want Meta's optimisation to learn from conversions it would otherwise never see, such as a sale that happens on a call days after the click.

If you are not ready to decide which dataset to use, connect your account, add the URL parameters, and leave the Conversions API alone. You will still see leads, bookings, revenue and ROAS per ad.

---

## Make sure your forms pass the Trakyo ID forward

A visit from an ad and the lead who later fills in your form are joined by the Trakyo ID. If your form does not send it, Trakyo has a visit from the ad and a lead with no visits, and the booking or sale is credited to nothing.

Most embedded forms and schedulers handle this once they are connected. Forms your developer built need a hidden field named `trakyo_id` whose value is sent with the submission. Learn more about **[Custom Form](/docs/help/integrations/custom-form)** here.

If your bookings are missing rather than your visits, check that your scheduler is connected and that the event you use for sales calls is selected in Trakyo.

---

## Meta Ads tracking does not use tracking links

There are no deeplinks to create for Meta. The flow is: connect the ad account, add the URL parameters to your ads, and make sure the destination page carries the script. If someone on your team has built a set of custom tracking links for Meta ads, those are doing a different job and are not needed here.

---

## Check your work before you trust the numbers

![The tracking setup wizard](./tracking-wizard.png)

- Run **Check my tracking setup** on the Meta Ads Tracking page. It tells you whether the pages your ads point at are tracking properly.
- Open your own ad in the **[Meta Ad Library](https://www.facebook.com/ads/library/)** and look at the destination URL. The parameters should be visible in it.
- Click one of your live ads yourself, then look for that visit in Trakyo with the ad named against it.

---

## Reading the numbers fairly

- **Cash is attributed revenue, not total earnings.** It counts payments Trakyo could tie back to the ads listed, net of refunds. Revenue from everywhere else in your business is not in it.
- **Keep the dates honest.** Spend lands on the day of the click; a sale from that click can land weeks later. A seven-day window makes a long sales cycle look unprofitable.
- **ROAS reads as —** when there is no spend in the selected dates. It is not a zero.

---

:::info
Learn more about **[Inside Meta Ads Tracking](/docs/help/meta-ads-tracking/inside-meta-ads-tracking)** here.
:::
