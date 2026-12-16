---
title: Rules and routing
description: Decide which traffic goes through a server and which goes direct.
sidebar:
  order: 4
---

In **Smart** mode, the routing plan in use decides where each connection goes. Most people never need to change it.

## Routing plans

The rules page lists your **Routing Plans**. One is in use at a time.

- **Default** follows the built-in routing template. It cannot be deleted. **Restore Default…** returns it to the newest template, and your changes to it are lost.
- A subscription that comes with usable rules of its own appears as a read-only plan, tagged **Subscription**, and changes when the subscription updates. Duplicate it to edit a copy.
- **New Plan…** starts from the built-in routing template, a blank plan or one of your plans. **Duplicate Plan…** copies the selected one.

Type a website or an IP address into **Test Routing** to see which rule it matches and where it goes.

## The routing template

The built-in template sends traffic like this:

- Ads go to **🛑 AdBlock**.
- Each well-known service goes to its own group, among them Netflix, YouTube, Spotify, Telegram, Discord, AI Suite, the Apple and Microsoft services, Steam and TikTok.
- Mainland China sites and addresses go to **🎯 Domestic**, which goes direct by default.
- SSH (port 22) and local networks always go direct.
- Everything else goes to **🐟 Others**.

**🚀 Proxy** is the main choice of server. **♻️ Auto** picks the node with the lowest latency.

The template is a set of rules and groups. Its rule sets are published daily in the `rules` branch of [openweir/subconv](https://github.com/openweir/subconv). The apps ship with a copy, so routing works on first launch and offline. They download the rule sets the rules refer to when they first need them and refresh them daily. **Check for Template Update** on the rules page fetches a newer template. Each download is checked against the branch's manifest. A new template replaces the Default plan unless you have changed it.

Providers who use the OpenWeir panel start from the same groups, so a provider's subscription and the built-in template usually look alike.

## Rules and groups

Rules match from the top, and the first that matches wins. **Everything else**, the rule for traffic no other rule matches, stays last.

| Rule | Matches |
| --- | --- |
| Rule Set | One of the template's rule sets |
| Domain Suffix | A domain and all its subdomains |
| Domain | Only that domain |
| Domain Keyword | Any domain containing the text |
| IP Range | An IPv4 or IPv6 range, such as `10.0.0.0/8` |
| Country IPs | Addresses of a country or region, by its two-letter code |
| Destination Port | A port, or a range such as `8000-8100` |
| Process Name | The file name of the program that made the connection (desktop) |

| Group | Chooses |
| --- | --- |
| Manual | The node you pick among the nodes on Home |
| Fastest | The member with the lowest latency, tested regularly |
| Fallback | The first member that works, in order |
| Load Balance | Spreads connections over the members |

Each group uses its first member until you choose another on Home.

## Exits and networks

- **Cloudflare WARP** can be used as an exit on its own or after a server.
- **Tailscale** networks can be added as rule targets, to reach devices on your own network.
- On desktop, **VPN Gate**, **ZeroTier** and **EasyTier** are available too.

## DNS

The settings page lets you choose the DNS servers and how names are resolved. The defaults work for most people.
