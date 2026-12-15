---
title: Subscriptions
description: Which servers each plan gets, subscription formats and one-click import.
sidebar:
  order: 5
---

## Who gets which servers

Infrastructure → Subscription delivery:

- **Node rules**: which plans and users see which nodes. The preset rule gives every plan all nodes; narrow it per plan
- **Fixed allocation**: tie users to particular servers, with a limit per server
- **Routing policy**: the routing your customers' clients receive
- **Subscription templates**: the configuration each client format gets, editable
- **Subscription preview**: see exactly what a given user and client receive

Node names come from a template under Infrastructure → Nodes → Node naming.

## Formats

The panel picks the format from the client that asks, or from `?target=` in the link:

- Clash and mihomo (also used by Stash)
- sing-box 1.12 and later
- Surge, Loon, Quantumult X and Shadowrocket
- A plain list of share links
- The OpenWeir apps

Nodes a client cannot use are left out of that client's configuration.

## One-click import

The customer site has buttons that open OpenWeir, Clash Verge Rev and Clash Party, Shadowrocket, Surge, Stash, sing-box and Hiddify with the subscription filled in.

## Customers' subscriptions

Customers & billing → Subscriptions. Grant or edit a subscription, reset its link, see its traffic, devices, recent link access and the nodes it was given, and move users off a server.
