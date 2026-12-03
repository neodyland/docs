---
title: Neodyland fair web crawler
lastUpdated: 2026-12-03
description: Our service respects your server's capacity.
---
Neodyland runs some world wide web crawler with the following useragent:
```
Neodybot/0.1 (+https://docs.neody.land/en/dev/fair-crawler)
```
And mainly(not always but 90%+) via the following IP ranges:
```
43.229.16.0/23
2402:2f60::/32
```
(Both are AS152873 NEODY-NET)

To block/slowdown our crawler do one of the following:
1. Block Neodybot on /robots.txt
2. Return 429 or 403 response status code
3. If the cralwer still does too much, contact contact@neody.land

We respect your server's ratelimit/capacity/robots.txt.

robots.txt is processed the same way google does.
