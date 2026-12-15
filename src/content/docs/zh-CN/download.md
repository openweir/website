---
slug: zh-CN/download
title: 下载
description: 下载 iPhone、iPad、Mac、Windows、Linux、Android 和 OpenWrt 上的 OpenWeir 应用。
---

应用免费。在应用里登录你的服务商，或添加订阅链接，就可以开始使用。

| 平台 | 获取 | 要求 |
| --- | --- | --- |
| iPhone 和 iPad | App Store（即将上架） | iOS 和 iPadOS 18 或更高 |
| Mac | 即将推出 | macOS |
| Windows | 即将推出 | Windows |
| Linux | 即将推出 | deb 和 rpm 包 |
| Android | 即将推出 | APK |
| OpenWrt 路由器 | [GitHub Releases](https://github.com/openweir/openwrt/releases/latest) | OpenWrt 23.05、24.10（`.ipk`）或 25.12（`.apk`） |

## OpenWrt

按路由器的架构（`grep DISTRIB_ARCH /etc/openwrt_release`）下载对应的安装包，用发布页给出的 SHA-256 校验后安装：

```sh
opkg install ./luci-app-openweir_*.ipk                           # 23.05 / 24.10
apk add --no-network --allow-untrusted ./luci-app-openweir-*.apk  # 25.12
```

在 LuCI 里打开 **服务 → OpenWeir** 完成设置。之后的新版本在 LuCI 里用 **检查更新** 安装。

## 校验下载

桌面端和路由器的每个版本都附带 `SHA256SUMS` 文件。用下面的命令校验下载的文件：

```sh
sha256sum --check --ignore-missing SHA256SUMS
```
