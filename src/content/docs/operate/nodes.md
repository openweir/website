---
title: Nodes
description: Install, upgrade and look after landing and relay nodes on your servers.
sidebar:
  order: 4
---

Nodes are two programs that run on your own Linux servers:

- **openweir-proxy**, the landing node, serves your customers' connections.
- **openweir-relay**, the relay node, forwards traffic to landing nodes, directly or through an encrypted exit tunnel.

## Requirements

Linux on x86-64 (amd64) or ARM64 (aarch64), with systemd or OpenRC, `curl`, and root access.

## Install

1. In the admin console, open Infrastructure → **Landing servers** (or **Relay servers**) and add the server.
2. On the server's page, copy the install command.
3. Run it on the server as root:

```sh
curl -fsSL https://<server address>/api/v1/node/<proxy|relay>/install.sh | sh -s -- --token <token>
```

The token works once and only for one hour; making a new command cancels the old one. The command contains no other secret. The script:

1. exchanges the token for the node's configuration
2. downloads the program from GitHub or your mirror and checks it against `SHA256SUMS`
3. on landing nodes, downloads GeoIP and GeoSite data
4. writes the configuration and a systemd or OpenRC service, then starts it

The server's page switches to its running state as soon as the node reports in. Running the command again reinstalls or upgrades the node.

## Upgrades

Each server has a target version. Set it to a version, or to **latest** to follow new releases. The node downloads, checks and swaps its own program and restarts. Under Infrastructure → Runtime & upkeep you can refresh the latest version and upgrade every outdated server at once. Staff are alerted if an upgrade has not finished after 30 minutes.

## Servers that cannot reach GitHub

The install script always comes from your panel. Only the program download needs GitHub; set a mirror in the panel's proxy settings and it comes from there. A mirror must keep the `download/<program>-v<version>/<file>` layout.

## On the server

Run the program with no arguments for a menu in English or Chinese, or use its commands:

```sh
openweir-proxy status        # also: start, stop, restart, enable, disable
openweir-proxy log -n 200 -f # follow the log
openweir-proxy version
```

Logs: `journalctl -u openweir-proxy -e --no-pager` on systemd, `/var/log/openweir-proxy.log` on OpenRC. Use `openweir-relay` for relay nodes.

| | Landing node | Relay node |
| --- | --- | --- |
| Program | `/usr/local/bin/openweir-proxy` | `/usr/local/bin/openweir-relay` |
| Configuration | `/etc/openweir/proxy.yml` | `/etc/openweir/relay/relay.env` |
| Service | `openweir-proxy` | `openweir-relay` |

## Uninstall

```sh
curl -fsSL https://<server address>/api/v1/node/<proxy|relay>/install.sh | sh -s -- --uninstall
```

This removes the service, the program, its configuration and data.

## Protocols and routing

Infrastructure → **Protocols** sets what landing nodes serve: VLESS, VMess, Trojan, Shadowsocks (including 2022), ShadowsocksR, AnyTLS, Hysteria2, TUIC, Naive, HTTP, HTTPS, SOCKS5, Snell, Mieru, NW3 and MTProxy, over TCP, WebSocket, HTTPUpgrade, gRPC or XHTTP, with TLS or REALITY. **Outbound routing** sets outbounds, DNS resolvers and block rules. **Domain management** keeps the servers' DNS records.

## Licence

Both programs are released under GPL-3.0. Each release on [GitHub](https://github.com/openweir/openweir/releases) includes the complete source of that version and its third-party notices.
