---
slug: zh-CN/operate/routing-and-templates
title: 分流与订阅模板
description: 客户的客户端收到哪些策略组和规则，以及每种客户端的配置怎么生成。
sidebar:
  order: 6
---

两者都在 节点与线路 → 订阅下发：

- **分流策略** 决定每个客户端收到哪些策略组和规则。
- **订阅模板** 决定订阅以什么格式写给每种客户端。

在 **订阅预览** 里可以查看某个用户在某个客户端上收到的结果。

## 分流策略

新面板的起点，是和应用[内置分流模板](/zh-CN/guide/routing/#分流模板)相同的 27 个策略组和规则。在这里修改后，所有客户端格式都会跟着变。

- **策略组** 是客户在客户端里选择的对象，比如 🚀 Proxy 或 🎥 Netflix。每个策略组都包含这次订阅下发的全部节点，也可以再加入其他策略组、DIRECT 和 REJECT。类型有手动选择（select）、延迟最低（url-test）和第一个可用（fallback），可以设置测试地址和间隔（一分钟到一天）。
- **规则组** 存放匹配条件，每个规则组把命中的流量交给一个策略组。
- **附加规则** 直接写在策略组里。`MATCH`（接住其他规则都不匹配的流量）也是附加规则，并且总在最后执行。
- **规则排序** 决定规则的匹配顺序。它和策略组的顺序无关，后者只是列表里的显示顺序。

每个客户能拿到哪些节点，仍由节点规则决定，分流策略不能扩大这个范围。

### 官方规则组

预置的规则组来自 [openweir/subconv](https://github.com/openweir/subconv) 的 `rules` 分支。面板每天 UTC 02:00 左右同步：

- 每个文件都按该分支的清单核对大小和 SHA-256。
- 不会退回到更旧的版本。
- 同步失败时保留原来的内容，并显示原因。

官方规则组是只读的。用 **复制为本地规则组** 得到一份可编辑的副本。

### 自己的规则组

在策略组里点 **新建规则组**，二选一：

- 粘贴规则：每行一条、带 `rules` 数组的 JSON，或 YAML 的 `payload:` 列表。最多 768 KiB、20,000 条，`#` 注释会保留。
- 填写 **上游链接**：`raw.githubusercontent.com`、`cdn.jsdelivr.net`、`fastly.jsdelivr.net`、`testingcf.jsdelivr.net` 或 `ghproxy.net` 上的 `https://` 地址，每天同步，只读。

规则类型有 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-REGEX`、`IP-CIDR`、`IP-CIDR6`、`GEOIP`、`GEOSITE`、`PROCESS-NAME` 和 `DST-PORT`。新建的规则组排在官方规则组之前，在 **规则排序** 里拖动可以调整。

### 规则链接

每个规则组都发布在你的订阅域名下，路径跟随订阅路径前缀：

```text
https://<订阅域名>/api/v1/app/proxy/subscriptions/rulesets/<id>/<format>
```

`<format>` 可以是 `platform`、`mihomo`、`sing-box`、`surge`、`loon`、`quanx` 或 `shadowrocket`。支持远程规则的客户端引用这些链接，不必把所有规则都放进订阅。文件里只有匹配条件，没有节点、账号或订阅凭据。

## 订阅模板

模板把节点和分流策略写成某一种客户端能读的内容。面板预置了这些模板：

- URI 列表（默认）
- Clash（mihomo）
- sing-box
- Surge
- Loon
- Quantumult X
- Shadowrocket
- OpenWeir

OpenWeir 模板跟随官方定义：官方更新它时，你对它的修改会被替换。

### 请求用哪个模板

1. `?target=<模板 ID>`，比如 `?target=preset-clash`。
2. 否则，名称等于 `?flag=` 的模板，或 **User-Agent 匹配规则** 命中客户端的模板，优先级高的先用。
3. 否则，用默认模板（**设为默认**）。

OpenWeir 应用的 User-Agent 以 `OpenWeir/<版本>` 开头，正好命中 OpenWeir 模板。

### 编写模板

**添加模板** 可以从预置模板开始（**起始模板**），也可以用 **自定义正文**；**复制为新模板** 复制一份已有的。一个模板包括：

- 名称
- 用 [Liquid](https://shopify.github.io/liquid/) 写的正文，最多 128 KiB
- 格式：文本、YAML 或 JSON
- 随它发送的内容类型和文件名
- 最多 32 条 User-Agent 匹配规则：不区分大小写的正则表达式
- 优先级，范围 −1000 到 1000

正文里可以用这些变量：

- `nodes`
- `user`
- `site`
- `routing`，含现成的 `routing.mihomo`、`routing.singbox`、`routing.surge`、`routing.loon`、`routing.quanx`、`routing.shadowrocket` 和 `routing.openweir`
- `params`
- `client`

不允许 `include`、`render`、`layout` 标签和未知变量。**预览交付结果** 在保存前显示某个用户会收到的内容。OpenWeir 模板和当前的默认模板不能删除。

### 链接参数

客户和客户端可以在订阅链接后加这些参数：

| 参数 | 作用 |
| --- | --- |
| `target` | 模板 ID，见上文 |
| `flag` | 模板名称或客户端名称，见上文 |
| `include` | 只保留名称匹配这个正则表达式的节点 |
| `exclude` | 去掉名称匹配这个正则表达式的节点 |
| `rename` | `匹配@替换`，改写节点名称 |
| `sort` | `name` 按名称排序，`ratio` 按流量倍率排序 |
