---
title: Rules and routing
description: Decide which traffic goes through a server and which goes direct.
sidebar:
  order: 4
---

In **Smart** mode, the routing rules decide where each connection goes. Most people never need to change them.

## The subscription's own rules

A subscription usually comes with its own rules and server groups, and the app uses them as they are. If a subscription has none, the app uses a built-in set.

## Your own plans

On the rules page you can make your own routing plans: sets of rules and server groups, by hand, by name or per region. Test a domain or address to see which rule it matches and where it would go.

## Exits and networks

- **Cloudflare WARP** can be used as an exit on its own or after a server.
- **Tailscale** networks can be added as rule targets, to reach devices on your own network.
- On desktop, **VPN Gate**, **ZeroTier** and **EasyTier** are available too.

## DNS

The settings page lets you choose the DNS servers and how names are resolved. The defaults work for most people.
