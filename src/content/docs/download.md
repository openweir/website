---
title: Download
description: Get the OpenWeir apps for iPhone, iPad, Mac, Windows, Linux, Android and OpenWrt.
---

The apps are free. Sign in to your provider in the app, or add a subscription link, to start.

| Platform | Get it | Requirements |
| --- | --- | --- |
| iPhone and iPad | App Store (coming soon) | iOS and iPadOS 18 or later |
| Mac | Coming soon | macOS |
| Windows | Coming soon | Windows |
| Linux | Coming soon | deb and rpm packages |
| Android | Coming soon | APK |
| OpenWrt routers | [GitHub releases](https://github.com/openweir/openwrt/releases/latest) | OpenWrt 23.05, 24.10 (`.ipk`) or 25.12 (`.apk`) |

## OpenWrt

Download the package for your router's architecture (`grep DISTRIB_ARCH /etc/openwrt_release`), check it against the release's SHA-256, then install it:

```sh
opkg install ./luci-app-openweir_*.ipk                           # 23.05 / 24.10
apk add --no-network --allow-untrusted ./luci-app-openweir-*.apk  # 25.12
```

Open **Services → OpenWeir** in LuCI to set it up. Later versions install from LuCI with **Check for updates**.

## Check a download

Every desktop and router release comes with a `SHA256SUMS` file. Check the files you downloaded with:

```sh
sha256sum --check --ignore-missing SHA256SUMS
```
