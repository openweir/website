---
title: Template and rule syntax
description: How to write rules, strategy groups and subscription templates.
sidebar:
  order: 7
---

This page is the reference for what you write by hand under Infrastructure → Subscription delivery: rules, in rule groups and additional rules, and subscription templates. [Routing and subscription templates](/operate/routing-and-templates/) explains where each one fits.

## Rules

One rule per line:

```text
TYPE,value
TYPE,value,no-resolve    # a comment on this rule
```

- A rule has no policy. The strategy group that uses the rule group decides where its traffic goes, so one rule group can serve several groups. Any third field other than `no-resolve` is refused.
- Type names are not case-sensitive. A value is at most 253 characters.
- A line that starts with `#`, `;` or `//` is a comment. Text after a space and `#` is a comment on that rule. Comments are kept in text and YAML output.
- Repeated rules are dropped.

| Type | Matches | Example |
| --- | --- | --- |
| `DOMAIN` | Exactly this domain | `DOMAIN,www.example.com` |
| `DOMAIN-SUFFIX` | The domain and all its subdomains | `DOMAIN-SUFFIX,example.com` |
| `DOMAIN-KEYWORD` | Any domain that contains the word | `DOMAIN-KEYWORD,example` |
| `DOMAIN-REGEX` | Any domain the regular expression matches | `DOMAIN-REGEX,^ads?\.example\.` |
| `IP-CIDR` | An IPv4 range | `IP-CIDR,192.168.0.0/16,no-resolve` |
| `IP-CIDR6` | An IPv6 range | `IP-CIDR6,2001:db8::/32` |
| `GEOIP` | Addresses in a country (two-letter code) or a GeoIP list | `GEOIP,CN` |
| `GEOSITE` | A domain list from the geosite database | `GEOSITE,google` |
| `PROCESS-NAME` | Traffic from a program, on desktop | `PROCESS-NAME,Telegram.exe` |
| `DST-PORT` | A destination port or range, 1 to 65535 | `DST-PORT,22` or `DST-PORT,6881-6889` |

`no-resolve` works with `IP-CIDR`, `IP-CIDR6` and `GEOIP` only. The rule then matches only connections that already use an IP address; the client does not look up a domain name to check it. Domains in `DOMAIN` and `DOMAIN-SUFFIX` cannot contain spaces, `/`, `#`, `:` or `=`. GEOIP and GEOSITE names use letters, digits, `_`, `-`, `!` and `@`.

### Pasting other formats

A rule group's content can also be pasted as:

- Quantumult X filter lines: `host`, `host-suffix`, `host-keyword`, `ip-cidr`, `ip6-cidr` and `geoip`. A policy of `direct`, `proxy` or `reject` is dropped, as in `host-suffix,example.com,proxy`.
- Surge and Loon's `DEST-PORT`, read as `DST-PORT`.
- A mihomo rule provider: YAML with a `payload:` list of rules. Its comments are kept.
- JSON with a `rules` array. Each entry is either `{"type": "domain_suffix", "value": "example.com"}` or a sing-box rule with one condition, such as `{"domain_suffix": ["example.com", "example.org"]}`. Rules that combine several conditions are refused.

A rule group holds up to 768 KiB and 20,000 lines.

### What each client receives

Every client gets the rules it supports; the rest are left out, and **Subscription preview** lists them.

| Client | Left out |
| --- | --- |
| mihomo (Clash), OpenWeir | Nothing |
| sing-box | Nothing. `GEOIP` and `GEOSITE` become rule sets from MetaCubeX's meta-rules-dat; the rule link for sing-box leaves them out |
| Surge | `GEOSITE`, `DOMAIN-REGEX`, and `GEOIP` other than a country code |
| Loon | As Surge, and `PROCESS-NAME` |
| Shadowrocket | As Surge, and port ranges |
| Quantumult X | Everything except `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `IP-CIDR`, `IP-CIDR6` and `GEOIP` with a country code |

### Additional rules

Additional rules use the same lines, written in the strategy group they send traffic to. `MATCH` on its own catches every connection no other rule matched: there is one, and it comes after all other rules in **Rule order**.

### Strategy groups

- A name has up to 64 characters and none of `,` `=` `[` `]` `#` `"` `'`. `DIRECT` and `REJECT` are reserved.
- Besides the delivered nodes, a group can offer other groups, `DIRECT` and `REJECT`, as long as no group ends up inside itself.
- url-test and fallback groups test each choice with a request to an `http://` or `https://` address, every 60 seconds to once a day.

## Subscription templates

Templates are written in [Liquid](https://liquidjs.com/), the template language Shopify created:

- `{{ ... }}` writes a value, such as `{{ site.name }}`.
- `{% ... %}` runs a tag: `for`, `if`, `elsif`, `else`, `unless`, `case`, `assign` or `capture`.
- A `-` inside the braces, as in `{%-` or `-%}`, removes the whitespace and line breaks on that side.

When you save, the panel checks the syntax and refuses `include`, `render`, `layout` and any top-level name other than the six variables below. A template is at most 131,072 characters, and rendering stops after half a second. If the template's format is YAML or JSON, **Preview delivery** also checks that the output is valid.

### Filters

All of Liquid's standard filters work, such as `map`, `where`, `compact`, `size`, `join`, `replace`, `plus`, `divided_by`, `round`, `date` and `default`. The panel adds three:

| Filter | Writes |
| --- | --- |
| `to_json` | The value as JSON on one line |
| `to_yaml` | The value as YAML |
| `base64` | The text encoded in Base64 |

### Variables

#### `nodes`

The list of nodes this subscription delivers, after node rules and the link parameters. Each node has:

| Field | Value |
| --- | --- |
| `name` | Its name from the node name template, such as `Tokyo 03` |
| `id` | Its id |
| `protocol` | Protocol type, such as `vless` |
| `address`, `port` | Where clients connect |
| `params` | The protocol parameters clients need, without server secrets |
| `ratio` | Traffic multiplier |
| `tags` | Its tags, such as `region:Tokyo` or `source:relay` |
| `source` | `direct` or `relay` |
| `server_id` | The landing server's id |
| `relay_server_id` | The entry relay's id; relay nodes only |
| `uri` | Its share link, or null for protocols without one |
| `outbound` | Raw parameters to build a client entry yourself: `type`, `tag`, `server`, `server_port`, `uuid`, `password`, `username` and `secret` (the credential the server checks) |
| `clash` | A mihomo proxy object |
| `singbox` | A sing-box outbound object |
| `openweir` | An OpenWeir mihomo proxy object, which adds Naive, AnyTLS with REALITY and Nowhere NW3 |
| `surge`, `loon`, `quanx` | `name` and `line`: the whole line for that client |

A client format is null when that client cannot use the node. Leave those out, because one entry a client does not understand can make it reject the whole configuration: `nodes | map: "clash" | compact` keeps only the nodes mihomo can use.

#### `user`

| Field | Value |
| --- | --- |
| `uuid`, `password` | The subscription's credentials |
| `uid` | The subscription's id, as servers see it |
| `upload`, `download` | Bytes used this period |
| `total` | Traffic limit in bytes; 0 when unlimited |
| `expire` | Expiry in Unix seconds; 0 when it never expires |
| `url` | The subscription link; empty in previews |

#### `routing`

The routing policy, ready for each client:

| Field | Contains | Write it with |
| --- | --- | --- |
| `routing.mihomo`, `routing.openweir` | `groups`, `providers` and `rules` | `to_json`, as YAML accepts JSON |
| `routing.singbox` | `outbounds`, `rules`, `rule_sets`, `final`, and `proxy`: the group DNS goes through, or null | `to_json` |
| `routing.surge`, `routing.loon`, `routing.shadowrocket` | `groups` and `rules` as text | As it is, under `[Proxy Group]` and `[Rule]` |
| `routing.quanx` | `groups`, `remote` and `rules` as text | As it is |

`routing.groups`, `routing.items`, `routing.sources` and `routing.rules` hold the policy as it is set in the panel, and `routing.sources` has each rule group's link for every client format.

#### `site`, `params` and `client`

| Field | Value |
| --- | --- |
| `site.name` | The site's name |
| `params.target`, `params.flag`, `params.include`, `params.exclude`, `params.rename` | The link parameters as given |
| `params.sort` | `none`, `name` or `ratio` |
| `params.emoji` | `0` or `1` |
| `client.asn`, `client.isp` | The visitor's network number and network name |
| `client.country` | The visitor's two-letter country code |
| `client.user_agent` | The client's User-Agent |

### Examples

The default **URI list** template: every share link, one per line, encoded in Base64.

```liquid
{%- capture links -%}
{%- for node in nodes -%}{%- if node.uri -%}{{ node.uri }}
{% endif -%}{%- endfor -%}
{%- endcapture -%}
{{ links | base64 }}
```

A short mihomo configuration with the nodes mihomo can use and the routing policy:

```liquid
{%- assign proxies = nodes | map: "clash" | compact -%}
# {{ site.name }}
mixed-port: 7890
mode: rule
proxies:{% if proxies.size == 0 %} []{% endif %}
{%- for proxy in proxies %}
  - {{ proxy | to_json }}
{%- endfor %}
proxy-groups: {{ routing.mihomo.groups | to_json }}
rule-providers: {{ routing.mihomo.providers | to_json }}
rules: {{ routing.mihomo.rules | to_json }}
```

A usage line in GB, as the Shadowrocket template shows it:

```liquid
{%- assign gib = 1073741824.0 -%}
{%- assign used = user.upload | plus: user.download | divided_by: gib | round: 2 -%}
Used {{ used }} GB{% if user.total > 0 %} of {{ user.total | divided_by: gib | round: 2 }} GB{% endif %}
{%- if user.expire > 0 %}, until {{ user.expire | date: "%Y-%m-%d" }}{% endif %}
```

Only the relay nodes, as share links:

```liquid
{%- assign relays = nodes | where: "source", "relay" -%}
{%- for node in relays %}{% if node.uri %}{{ node.uri }}
{% endif %}{% endfor %}
```
