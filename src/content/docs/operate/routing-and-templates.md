---
title: Routing and subscription templates
description: The groups and rules your customers' clients receive, and how each client's configuration is written.
sidebar:
  order: 6
---

Both are under Infrastructure → Subscription delivery:

- **Routing policy** decides which groups and rules every client receives.
- **Subscription templates** decide how a subscription is written for each kind of client.

Check the result for a given user and client under **Subscription preview**.

## Routing policy

A new panel starts with the same 27 groups and rules as the apps' [built-in routing template](/guide/routing/#the-routing-template). Change them here and every client format follows.

- **Strategy groups** are what customers choose between in their client, such as 🚀 Proxy or 🎥 Netflix. Each one contains every node the subscription delivers, and can also offer other groups, DIRECT and REJECT. A group is a manual choice (select), the lowest latency (url-test) or the first that works (fallback), with a test address and an interval from one minute to one day.
- **Rule groups** hold the match conditions, and each one sends its traffic to a strategy group.
- **Additional rules** are written inline in a strategy group. `MATCH`, the rule for everything no other rule matches, is one of them and always runs last.
- **Rule order** sets the order in which rules match. It is separate from the order of groups, which is only how they are listed.

Node rules still decide which nodes each customer gets; the routing policy cannot widen them.

### Official rule groups

The preset rule groups come from the `rules` branch of [openweir/subconv](https://github.com/openweir/subconv). The panel syncs them every day at about 02:00 UTC:

- It checks every file against the branch's manifest, by size and SHA-256.
- It never moves to an older version.
- If a sync fails, the group keeps its previous content and shows why.

Official groups are read-only. **Copy as local rule group** makes an editable copy.

### Your own rule groups

**New rule group** inside a strategy group. Either:

- paste the rules: one per line, a JSON object with a `rules` array, or a YAML `payload:` list. Up to 768 KiB and 20,000 entries; `#` comments are kept.
- set an **Upstream URL**: an `https://` address on `raw.githubusercontent.com`, `cdn.jsdelivr.net`, `fastly.jsdelivr.net`, `testingcf.jsdelivr.net` or `ghproxy.net`, synced daily and read-only.

Rule types are `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `DOMAIN-REGEX`, `IP-CIDR`, `IP-CIDR6`, `GEOIP`, `GEOSITE`, `PROCESS-NAME` and `DST-PORT`. New groups go ahead of the official ones; drag them in **Rule order** to change that.

### Rule links

Every rule group is published on your subscription domain, under your subscription path prefix:

```text
https://<subscription domain>/api/v1/app/proxy/subscriptions/rulesets/<id>/<format>
```

`<format>` is `platform`, `mihomo`, `sing-box`, `surge`, `loon`, `quanx` or `shadowrocket`. Clients that load remote rules refer to these links instead of carrying every rule in the subscription. The files hold only match conditions: no nodes, accounts or subscription credentials.

## Subscription templates

A template turns the nodes and the routing policy into what one kind of client reads. The panel comes with these presets:

- URI list (the default)
- Clash (mihomo)
- sing-box
- Surge
- Loon
- Quantumult X
- Shadowrocket
- OpenWeir

The OpenWeir preset follows our official definition: when we update it, your edits to it are replaced.

### Which template a request gets

1. `?target=<template ID>`, for example `?target=preset-clash`.
2. Otherwise, a template whose name equals `?flag=`, or whose **User-Agent patterns** match the client, highest priority first.
3. Otherwise, the default template (**Make default**).

The OpenWeir apps identify themselves as `OpenWeir/<version>`, which the OpenWeir preset matches.

### Writing a template

**Add template** starts from a preset (**Start from template**) or a **Custom body**; **Duplicate template** copies one. A template has:

- a name
- a body in [Liquid](https://shopify.github.io/liquid/), up to 128 KiB
- a format: text, YAML or JSON
- the content type and file name sent with it
- up to 32 User-Agent patterns: case-insensitive regular expressions
- a priority from −1000 to 1000

The body can use these variables:

- `nodes`
- `user`
- `site`
- `routing`, with ready-made `routing.mihomo`, `routing.singbox`, `routing.surge`, `routing.loon`, `routing.quanx`, `routing.shadowrocket` and `routing.openweir`
- `params`
- `client`

`include`, `render` and `layout` tags and unknown variables are refused. **Preview delivery** shows the output for a user before you save. The OpenWeir preset and the current default template cannot be deleted.

### Link parameters

Customers and clients can add these to a subscription link:

| Parameter | Effect |
| --- | --- |
| `target` | A template ID, as above |
| `flag` | A template name or client name, as above |
| `include` | Keep only nodes whose name matches this regular expression |
| `exclude` | Leave out nodes whose name matches this regular expression |
| `rename` | `pattern@replacement`, applied to node names |
| `sort` | `name` to sort by name, `ratio` by traffic multiplier |
