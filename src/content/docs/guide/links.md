---
title: Links and URL schemes
description: Open OpenWeir from a web page, another app or an automation tool to add a subscription, sign in to a provider, or connect.
sidebar:
  order: 7
---

OpenWeir opens links that start with `openweir://`. To work with buttons written for Clash clients, it also opens subscription import links that start with `clash://`, `mihomo://` or `clashmeta://`. The apps on iPhone, iPad, Mac, Windows, Linux and Android all register these schemes when they are installed. On a Mac with more than one app for the same scheme, macOS decides which one opens the link.

Settings → About → **URL Scheme** lists the links; select one to copy it.

| Link | What it does |
| --- | --- |
| `openweir://install-config?url=…&name=…` | Opens **Add Subscription** with the link filled in |
| `openweir://provider?url=https://…` | Opens the sign-in for that provider |
| `openweir://connect` | Connects |
| `openweir://disconnect` | Disconnects |
| `openweir://toggle` | Switches between connected and disconnected |

## Add a subscription

```text
openweir://install-config?url=<subscription link>&name=<name>
```

`clash://install-config`, `mihomo://install-config` and `clashmeta://install-config` work the same way.

- `url` is the subscription link, starting with `https://` or `http://`. Percent-encode it (`encodeURIComponent` in JavaScript): an unencoded `&` in the link ends it early.
- `name` is optional and percent-encoded too. On a computer it fills in the name; on a phone the app uses the name the subscription gives. Control and invisible characters are removed and the name is cut to 100 characters.

The app opens the add screen with the link filled in and downloads nothing until you choose **Import**. Automatic updates start at every 6 hours; change them on the same screen.

For example, a button for `https://example.com/sub?token=abc&flag=meta` named *Northwind*:

```text
openweir://install-config?url=https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dabc%26flag%3Dmeta&name=Northwind
```

## Sign in to a provider

```text
openweir://provider?url=https://panel.example.com
```

`url` is the provider's address: `https://`, a host name and an optional port, with no path, query or fragment. On a computer it opens the provider sign-in with the address filled in; on a phone it opens the list of providers. Nothing is sent until you sign in.

## Connect and disconnect

`openweir://connect`, `openweir://disconnect` and `openweir://toggle` act at once, without asking: they are meant for Shortcuts, launchers and other automation. Connecting when already connected, or disconnecting when not connected, does nothing. The system may still ask to allow the VPN or network extension the first time.

These three work only with `openweir://`.

## Rules for every link

- The scheme and the action (`install-config`, `provider`, …) are not case-sensitive, and a `/` after the action is allowed: `openweir://install-config/?url=…`.
- Parameters are read as a form query: `+` stands for a space. Empty parameters and unknown parameters are ignored; a link with two `url` values is ignored.
- Anything after `#` is ignored, and line breaks and tabs are removed.
- Links longer than 8,192 characters are ignored.
- Other forms, such as `openweir://import` or `clash://connect`, are ignored.

## For providers

The OpenWeir customer site shows an **Open in OpenWeir** button on the subscription page. It builds `openweir://install-config` with the subscription link and your site name, as described in [operator docs](/operate/subscriptions/#one-click-import). On your own pages, use the same form and encode both values.
