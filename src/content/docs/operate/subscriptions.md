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
- **Routing policy**: the routing your customers' clients receive; see [Routing and subscription templates](/operate/routing-and-templates/)
- **Subscription templates**: the configuration each client format gets, editable
- **Subscription preview**: see exactly what a given user and client receive

Node names come from a template under Infrastructure → Nodes → Node naming.

## Formats

The panel picks the format from the client that asks, or from `?target=` with a template ID in the link ([how a template is chosen](/operate/routing-and-templates/#which-template-a-request-gets)):

- Clash and mihomo (also used by Stash)
- sing-box 1.12 and later
- Surge, Loon, Quantumult X and Shadowrocket
- A plain list of share links
- The OpenWeir apps

Nodes a client cannot use are left out of that client's configuration.

## One-click import

The customer site has buttons that open OpenWeir, Clash Verge Rev and Clash Party, Shadowrocket, Surge, Stash, sing-box and Hiddify with the subscription filled in. A button appears when the customer's subscription is usable and has a link, and the client is in your client download list (Settings → Site → Client downloads) under one of those names. The OpenWeir button opens an [`openweir://install-config` link](/guide/links/) with your site name.

## Customers' subscriptions

Customers & billing → Subscriptions. Grant or edit a subscription, reset its link, see its traffic, devices, recent link access and the nodes it was given, and move users off a server.
