---
title: Choosing the next page to refresh
description: A small experiment for separating a useful editorial lead from a noisy search metric.
pubDate: 2026-10-20
tags: [Research, Analytics]
---

## Start with a question, not a score

Imagine two pages that each lost thirty clicks last week. One answers a seasonal question; the other explains an API that just changed. The totals look identical, but only one suggests an edit we can make today.

For a first pass, I want a shortlist I can read in an afternoon. I compare each page with its own recent history rather than with the busiest page on the site.

## Estimate the gap

This small helper estimates the gap between actual clicks and the number expected at the previous click-through rate. Pages already beating that baseline have no gap.

```ts
function clickGap(impressions: number, clicks: number, previousRate: number) {
  const expectedClicks = impressions * previousRate;
  return Math.max(0, Math.round(expectedClicks - clicks));
}
```

With 2,000 impressions and a previous rate of 3%, the baseline is 60 clicks. If the page received 42, the gap is 18. That is a reason to open the page, not a promise that editing it will recover 18 visits.

## Keep a decision log

- Read the queries that brought people to the page.
- Record one change that would make the answer more useful.
- Set a review date before publishing the edit.

For a more formal version of the prioritization problem, see my [capstone on content recovery](/research/capstone).
