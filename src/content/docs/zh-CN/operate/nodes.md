---
slug: zh-CN/operate/nodes
title: 节点
description: 在你的服务器上安装、升级和维护落地与中转节点。
sidebar:
  order: 4
---

节点是运行在你自己 Linux 服务器上的两个程序：

- **openweir-proxy**，落地节点，承载客户的连接。
- **openweir-relay**，中转节点，把流量直接或经加密出口隧道转给落地节点。

## 运行环境

x86-64（amd64）或 ARM64（aarch64）的 Linux，systemd 或 OpenRC，`curl`，以及 root 权限。

## 安装

1. 在管理端打开 节点与线路 → **落地主机**（或 **中转主机**），添加服务器。
2. 在服务器页面复制安装命令。
3. 在服务器上以 root 运行：

```sh
curl -fsSL https://<服务器地址>/api/v1/node/<proxy|relay>/install.sh | sh -s -- --token <令牌>
```

令牌只能用一次，一小时内有效；生成新命令后旧命令立即失效。命令里没有其他密钥。脚本会：

1. 用令牌换取节点配置
2. 从 GitHub 或你的镜像下载程序，并用 `SHA256SUMS` 校验
3. 落地节点会下载 GeoIP 和 GeoSite 数据
4. 写入配置和 systemd 或 OpenRC 服务，然后启动

节点一上报，服务器页面就会切换到运行状态。再次运行命令会重新安装或升级节点。

## 升级

每台服务器有一个目标版本。设成具体版本，或设成 **latest** 跟随新版本。节点会自己下载、校验、替换程序并重启。在 节点与线路 → 运行维护 里可以刷新最新版本，并一次升级所有旧版本的服务器。升级 30 分钟还没完成时会提醒员工。

## 连不上 GitHub 的服务器

安装脚本始终来自你的面板，只有下载程序需要 GitHub。在面板的代理设置里设置镜像，程序就从镜像下载。镜像必须保持 `download/<程序>-v<版本>/<文件>` 的路径结构。

## 在服务器上

不带参数运行程序会出现中英文菜单，也可以直接用命令：

```sh
openweir-proxy status        # 还有 start、stop、restart、enable、disable
openweir-proxy log -n 200 -f # 跟踪日志
openweir-proxy version
```

日志：systemd 用 `journalctl -u openweir-proxy -e --no-pager`，OpenRC 在 `/var/log/openweir-proxy.log`。中转节点把命令换成 `openweir-relay`。

| | 落地节点 | 中转节点 |
| --- | --- | --- |
| 程序 | `/usr/local/bin/openweir-proxy` | `/usr/local/bin/openweir-relay` |
| 配置 | `/etc/openweir/proxy.yml` | `/etc/openweir/relay/relay.env` |
| 服务 | `openweir-proxy` | `openweir-relay` |

## 卸载

```sh
curl -fsSL https://<服务器地址>/api/v1/node/<proxy|relay>/install.sh | sh -s -- --uninstall
```

会删除服务、程序、配置和数据。

## 协议与路由

节点与线路 → **入站协议** 设置落地节点提供的协议：VLESS、VMess、Trojan、Shadowsocks（含 2022）、ShadowsocksR、AnyTLS、Hysteria2、TUIC、Naive、HTTP、HTTPS、SOCKS5、Snell、Mieru、NW3 和 MTProxy，传输可选 TCP、WebSocket、HTTPUpgrade、gRPC 或 XHTTP，安全层可选 TLS 或 REALITY。**出站路由** 设置出站目标、DNS 解析和拦截规则。**域名管理** 维护服务器的 DNS 记录。

## 许可

两个程序都以 GPL-3.0 发布。[GitHub](https://github.com/openweir/openweir/releases) 上的每个版本都附带该版本的完整源码和第三方声明。
