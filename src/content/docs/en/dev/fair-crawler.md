---
title: Neodyland fair web crawler
lastUpdated: 2026-12-03
description: Our service respects your server's capacity.
---
Neodyland runs some world wide web crawler with the following useragent:
```
Neodybot/0.1 (+https://docs.neody.land/en/dev/fair-crawler)
```

To block/slowdown our crawler do one of the following:
1. Block Neodybot on /robots.txt
2. Return 429 or 403 response status code
3. If the cralwer still does too much, contact contact@neody.land

We respect your server's ratelimit/capacity/robots.txt.

robots.txt is processed the same way google does. We first look at Neodybot matches and if not, we look at Googlebot

We also look at GPTbot, and if it's blocked, we set contents-signal param ai-input and ai-train to false
