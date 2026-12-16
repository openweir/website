---
slug: zh-CN/guide/links
title: 链接与 URL Scheme
description: 从网页、其他应用或自动化工具打开 OpenWeir，添加订阅、登录服务商或连接。
sidebar:
  order: 7
---

OpenWeir 能打开以 `openweir://` 开头的链接。为了兼容给 Clash 客户端写的按钮，它也能打开以 `clash://`、`mihomo://` 或 `clashmeta://` 开头的订阅导入链接。iPhone、iPad、Mac、Windows、Linux 和 Android 上的应用安装后都会注册这些 scheme。Mac 上有多个应用注册了同一个 scheme 时，由 macOS 决定用哪个打开。

设置 → 关于 → **URL Scheme** 列出了这些链接，点一下即可复制。

| 链接 | 作用 |
| --- | --- |
| `openweir://install-config?url=…&name=…` | 打开「添加订阅」并填好链接 |
| `openweir://provider?url=https://…` | 打开这个服务商的登录 |
| `openweir://connect` | 连接 |
| `openweir://disconnect` | 断开 |
| `openweir://toggle` | 在连接与断开之间切换 |

## 添加订阅

```text
openweir://install-config?url=<订阅链接>&name=<名称>
```

`clash://install-config`、`mihomo://install-config` 和 `clashmeta://install-config` 用法相同。

- `url` 是订阅链接，以 `https://` 或 `http://` 开头。需要做百分号编码（JavaScript 用 `encodeURIComponent`）：链接里没编码的 `&` 会把它截断。
- `name` 可选，同样要编码。电脑上会填进名称；手机上应用使用订阅自己给出的名称。控制字符和不可见字符会被去掉，名称最长 100 个字符。

应用会打开添加界面并填好链接，在你点 **导入** 之前不会下载任何东西。自动更新默认每 6 小时一次，可以在同一界面修改。

例如，给 `https://example.com/sub?token=abc&flag=meta` 做一个名为 *北风* 的按钮：

```text
openweir://install-config?url=https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dabc%26flag%3Dmeta&name=%E5%8C%97%E9%A3%8E
```

## 登录服务商

```text
openweir://provider?url=https://panel.example.com
```

`url` 是服务商的地址：`https://`、主机名和可选的端口，不能带路径、查询参数或 `#` 片段。电脑上会打开服务商登录并填好地址；手机上会打开服务商列表。在你登录之前不会发送任何东西。

## 连接与断开

`openweir://connect`、`openweir://disconnect` 和 `openweir://toggle` 会立即执行，不再询问，供快捷指令、启动器和其他自动化工具使用。已连接时再连接、未连接时再断开，都不会有任何动作。第一次连接时，系统仍可能请你允许 VPN 或网络扩展。

这三个链接只支持 `openweir://`。

## 所有链接的规则

- scheme 和动作（`install-config`、`provider` 等）不区分大小写，动作后面可以带 `/`：`openweir://install-config/?url=…`。
- 参数按表单查询解析：`+` 表示空格。空参数和不认识的参数会被忽略；带两个 `url` 的链接整个被忽略。
- `#` 之后的内容会被忽略，换行和制表符会被去掉。
- 超过 8,192 个字符的链接会被忽略。
- 其他形式，比如 `openweir://import` 或 `clash://connect`，会被忽略。

## 给服务商

OpenWeir 用户端的订阅页有 **在 OpenWeir 中打开** 按钮。它用订阅链接和你的站点名称生成 `openweir://install-config`，见[运维文档](/zh-CN/operate/subscriptions/#一键导入)。在你自己的页面上也用同样的格式，并对两个值做编码。
