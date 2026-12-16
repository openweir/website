---
slug: zh-CN/operate/template-syntax
title: 模板与规则语法
description: 规则、策略组和订阅模板怎么写。
sidebar:
  order: 7
---

这一页是 节点与线路 → 订阅下发 里需要手写的内容的参考：规则（写在规则组和附加规则里）和订阅模板。它们各自用在哪里，见[分流与订阅模板](/zh-CN/operate/routing-and-templates/)。

## 规则

每行一条：

```text
TYPE,value
TYPE,value,no-resolve    # 这条规则的注释
```

- 规则不带策略。引用这个规则组的策略组决定流量去哪，所以一个规则组可以给多个策略组用。第三段只能是 `no-resolve`，其他内容会被拒绝。
- 类型名不区分大小写。值最长 253 个字符。
- 以 `#`、`;` 或 `//` 开头的行是注释；空格加 `#` 之后的文字是这条规则的注释。文本和 YAML 输出里注释会保留。
- 重复的规则会被去掉。

| 类型 | 匹配 | 例子 |
| --- | --- | --- |
| `DOMAIN` | 只匹配这个域名 | `DOMAIN,www.example.com` |
| `DOMAIN-SUFFIX` | 这个域名和它的所有子域名 | `DOMAIN-SUFFIX,example.com` |
| `DOMAIN-KEYWORD` | 含有这个词的域名 | `DOMAIN-KEYWORD,example` |
| `DOMAIN-REGEX` | 正则表达式匹配的域名 | `DOMAIN-REGEX,^ads?\.example\.` |
| `IP-CIDR` | 一个 IPv4 网段 | `IP-CIDR,192.168.0.0/16,no-resolve` |
| `IP-CIDR6` | 一个 IPv6 网段 | `IP-CIDR6,2001:db8::/32` |
| `GEOIP` | 某个国家或地区（两位代码）或某个 GeoIP 列表的地址 | `GEOIP,CN` |
| `GEOSITE` | geosite 数据库里的一个域名列表 | `GEOSITE,google` |
| `PROCESS-NAME` | 某个程序的流量（桌面端） | `PROCESS-NAME,Telegram.exe` |
| `DST-PORT` | 目标端口或端口范围，1 到 65535 | `DST-PORT,22` 或 `DST-PORT,6881-6889` |

`no-resolve` 只能用于 `IP-CIDR`、`IP-CIDR6` 和 `GEOIP`：这条规则只匹配本来就是 IP 地址的连接，客户端不会为它去解析域名。`DOMAIN` 和 `DOMAIN-SUFFIX` 的域名不能含空格、`/`、`#`、`:` 或 `=`。GEOIP 和 GEOSITE 的名称只能用字母、数字和 `_`、`-`、`!`、`@`。

### 粘贴其他格式

规则组的内容也可以粘贴成：

- Quantumult X 的分流行：`host`、`host-suffix`、`host-keyword`、`ip-cidr`、`ip6-cidr` 和 `geoip`。行里的 `direct`、`proxy`、`reject` 策略会被去掉，比如 `host-suffix,example.com,proxy`。
- Surge 和 Loon 的 `DEST-PORT`，按 `DST-PORT` 读取。
- mihomo 规则集：带 `payload:` 列表的 YAML，注释会保留。
- 带 `rules` 数组的 JSON。每一项是 `{"type": "domain_suffix", "value": "example.com"}`，或只有一个条件的 sing-box 规则，比如 `{"domain_suffix": ["example.com", "example.org"]}`。组合了多个条件的规则会被拒绝。

一个规则组最多 768 KiB、20,000 行。

### 各客户端收到什么

每个客户端只收到它支持的规则，其余的被略过，**订阅预览** 会列出它们。

| 客户端 | 略过 |
| --- | --- |
| mihomo（Clash）、OpenWeir | 无 |
| sing-box | 无。`GEOIP` 和 `GEOSITE` 换成 MetaCubeX meta-rules-dat 的规则集；sing-box 格式的规则链接不含这两类 |
| Surge | `GEOSITE`、`DOMAIN-REGEX`，以及不是国家代码的 `GEOIP` |
| Loon | 同 Surge，另加 `PROCESS-NAME` |
| Shadowrocket | 同 Surge，另加端口范围 |
| Quantumult X | 除 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`IP-CIDR`、`IP-CIDR6` 和国家代码 `GEOIP` 以外的全部 |

### 附加规则

附加规则的写法相同，写在流量要去的那个策略组里。单独一个 `MATCH` 接住其他规则都不匹配的连接：只能有一条，并且在 **规则排序** 里排在所有规则之后。

### 策略组

- 名称最多 64 个字符，不能含 `,` `=` `[` `]` `#` `"` `'`。`DIRECT` 和 `REJECT` 是保留名称。
- 除了下发的节点，策略组还可以加入其他策略组、`DIRECT` 和 `REJECT`，但不能让某个策略组最终包含它自己。
- url-test 和 fallback 策略组用一个 `http://` 或 `https://` 地址测试每个选项，间隔 60 秒到一天。

## 订阅模板

模板用 [Liquid](https://liquidjs.com/) 编写，这是 Shopify 创造的模板语言：

- `{{ ... }}` 输出一个值，比如 `{{ site.name }}`。
- `{% ... %}` 执行一个标签：`for`、`if`、`elsif`、`else`、`unless`、`case`、`assign` 或 `capture`。
- 括号内侧加 `-`，比如 `{%-` 或 `-%}`，会去掉那一侧的空白和换行。

保存时面板检查语法，并拒绝 `include`、`render`、`layout` 标签，以及下面六个变量以外的顶层名称。模板最多 131,072 个字符，渲染超过半秒会停止。模板格式是 YAML 或 JSON 时，**预览交付结果** 还会检查输出是否有效。

### 过滤器

Liquid 的标准过滤器都能用，比如 `map`、`where`、`compact`、`size`、`join`、`replace`、`plus`、`divided_by`、`round`、`date` 和 `default`。面板另加三个：

| 过滤器 | 输出 |
| --- | --- |
| `to_json` | 单行 JSON |
| `to_yaml` | YAML |
| `base64` | Base64 编码的文本 |

### 变量

#### `nodes`

这个订阅经过节点规则和链接参数之后下发的节点列表。每个节点有：

| 字段 | 值 |
| --- | --- |
| `name` | 按节点名称模板生成的名字，比如 `东京 03` |
| `id` | 节点 id |
| `protocol` | 协议类型，比如 `vless` |
| `address`、`port` | 客户端连接的地址和端口 |
| `params` | 客户端需要的协议参数，不含服务端密钥 |
| `ratio` | 流量倍率 |
| `tags` | 标签，比如 `region:东京`、`source:relay` |
| `source` | `direct`（直连）或 `relay`（中转） |
| `server_id` | 落地服务器 id |
| `relay_server_id` | 入口中转服务器 id，仅中转节点有 |
| `uri` | 分享链接；协议没有通用格式时为 null |
| `outbound` | 用来自己拼客户端配置的原始参数：`type`、`tag`、`server`、`server_port`、`uuid`、`password`、`username` 和 `secret`（服务端实际校验的凭据） |
| `clash` | mihomo 代理对象 |
| `singbox` | sing-box 出站对象 |
| `openweir` | OpenWeir 的 mihomo 代理对象，另支持 Naive、AnyTLS + REALITY 和 Nowhere NW3 |
| `surge`、`loon`、`quanx` | `name` 和 `line`：这个客户端的整行配置 |

客户端用不了某个节点时，对应格式为 null。要把它们去掉，因为客户端遇到一个不认识的条目，可能整份配置都加载失败：`nodes | map: "clash" | compact` 只保留 mihomo 能用的节点。

#### `user`

| 字段 | 值 |
| --- | --- |
| `uuid`、`password` | 订阅的凭据 |
| `uid` | 订阅 id，即服务器看到的 uid |
| `upload`、`download` | 本周期用掉的字节数 |
| `total` | 流量上限（字节），不限为 0 |
| `expire` | 到期时间（Unix 秒），永不到期为 0 |
| `url` | 订阅链接，预览时为空 |

#### `routing`

为每种客户端生成好的分流策略：

| 字段 | 内容 | 写法 |
| --- | --- | --- |
| `routing.mihomo`、`routing.openweir` | `groups`、`providers` 和 `rules` | `to_json`（YAML 接受 JSON） |
| `routing.singbox` | `outbounds`、`rules`、`rule_sets`、`final`，以及 `proxy`：DNS 经过的策略组，没有时为 null | `to_json` |
| `routing.surge`、`routing.loon`、`routing.shadowrocket` | 文本形式的 `groups` 和 `rules` | 原样写在 `[Proxy Group]` 和 `[Rule]` 下 |
| `routing.quanx` | 文本形式的 `groups`、`remote` 和 `rules` | 原样写入 |

`routing.groups`、`routing.items`、`routing.sources` 和 `routing.rules` 是面板里设置的原始策略；`routing.sources` 里有每个规则组在各客户端格式下的链接。

#### `site`、`params` 和 `client`

| 字段 | 值 |
| --- | --- |
| `site.name` | 站点名称 |
| `params.target`、`params.flag`、`params.include`、`params.exclude`、`params.rename` | 链接里给出的参数 |
| `params.sort` | `none`、`name` 或 `ratio` |
| `params.emoji` | `0` 或 `1` |
| `client.asn`、`client.isp` | 访问者的网络编号和网络名称 |
| `client.country` | 访问者的两位国家或地区代码 |
| `client.user_agent` | 客户端的 User-Agent |

### 例子

默认的 **URI 列表** 模板：每行一个分享链接，整体用 Base64 编码。

```liquid
{%- capture links -%}
{%- for node in nodes -%}{%- if node.uri -%}{{ node.uri }}
{% endif -%}{%- endfor -%}
{%- endcapture -%}
{{ links | base64 }}
```

一份简短的 mihomo 配置，含 mihomo 能用的节点和分流策略：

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

以 GB 显示用量的一行，Shadowrocket 模板就是这样写的：

```liquid
{%- assign gib = 1073741824.0 -%}
{%- assign used = user.upload | plus: user.download | divided_by: gib | round: 2 -%}
已用 {{ used }} GB{% if user.total > 0 %}，共 {{ user.total | divided_by: gib | round: 2 }} GB{% endif %}
{%- if user.expire > 0 %}，{{ user.expire | date: "%Y-%m-%d" }} 到期{% endif %}
```

只输出中转节点的分享链接：

```liquid
{%- assign relays = nodes | where: "source", "relay" -%}
{%- for node in relays %}{% if node.uri %}{{ node.uri }}
{% endif %}{% endfor %}
```
