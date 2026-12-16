---
title: Privacy policy
description: What the OpenWeir apps send, to whom, and what they keep on your device.
---

**Effective 15 December 2026.**

This policy covers the OpenWeir apps for iPhone, iPad, Mac, Windows, Linux and OpenWrt routers. The website openweir.org sets no cookies and runs no analytics. Its downloads are copies of the apps’ public GitHub releases, delivered through Cloudflare; OpenWeir keeps no record of who downloads what.

## In short

- OpenWeir has no account system of its own and runs no server that receives data from the apps.
- The apps contain no analytics, advertising, tracking or crash-reporting code.
- Your internet traffic goes from your device to the proxy servers in the subscription you add. OpenWeir does not see it.
- The apps contact a few public services on their own: to download what a subscription needs, to show flags and your location on the map, and for features you turn on. Each one is listed below.

## Providers are separate from OpenWeir

A *provider* is a company that sells proxy service and gives you a subscription. Providers often use the OpenWeir panel, but they are not OpenWeir. Signing in to a provider is optional. When you do, the app talks only to the address you entered, and the provider's own privacy policy applies to what it receives. Purchases, payments and account changes happen on the provider's website in your browser, never in the app.

## Your internet traffic

When you connect, the system VPN (on iPhone, iPad and Mac a Network Extension; on Windows and Linux a system service) passes your traffic to the OpenWeir engine on your device. The engine applies your routing rules and sends the traffic either directly or through the proxy servers in your subscription. Those servers, and whoever runs them, can see the traffic they carry, as with any proxy or VPN. OpenWeir does not receive any of it.

Domain names are resolved with the DNS settings of your subscription or of the app. When neither sets them, the defaults are the encrypted DNS services of Alibaba (AliDNS), Tencent (DNSPod), Cloudflare and Google, which see the names being looked up.

## What leaves your device

Every request below carries your IP address, as any internet request does, unless it goes through a proxy server, in which case the service sees the server's address instead.

| When | Sent to | What is sent | Platforms |
| --- | --- | --- | --- |
| Adding or updating a subscription | The server in the subscription link | An ordinary download request with the link (which often contains a token) and the User-Agent `OpenWeir/<version> (<system>) clash.meta`. Subscriptions update every 12 hours by default, or as the provider suggests, while the app is open. | All |
| Rule sets and GeoIP/GeoSite data your configuration uses | jsDelivr and its mirrors (`cdn.jsdmirror.com`, `cdn.jsdelivr.net`, `fastly.jsdelivr.net`, `gcore.jsdelivr.net`, `testingcf.jsdelivr.net`), GitHub (`github.com`, `raw.githubusercontent.com`), or the addresses in your configuration | A request for the public file, with the User-Agent `openweir-packet-engine/<version>`. Rule sets refresh daily and GeoIP/GeoSite data weekly. No subscription content is sent. | All |
| Routing template | The same jsDelivr hosts and GitHub | At most every six hours, a request for the public routing template, with no subscription content. On iPhone and iPad the template is built into the app instead. | Mac, Windows, Linux |
| Showing a region's flag the first time | The same jsDelivr hosts and GitHub | A request for that region's flag image. Each flag is downloaded once and then kept on the device. | All |
| Showing your location on the home map | freeipapi.com (`free.freeipapi.com`) | A request from your device, not through a proxy, made when the app starts and while it is not connected. The service replies with the approximate location and network of your IP address. The reply is kept in memory only and is used only to draw the map. | All |
| Latency tests | The test address in your configuration, by default `www.gstatic.com` (Google), through each proxy server | A small request through each server to measure its latency. | All |
| Opening the provider sign-in | GitHub (`raw.githubusercontent.com`), or jsDelivr and its mirrors, then each listed provider's website | A download of the public provider list from the openweir/assets repository, then each provider's logo. While you are signed in to a provider, the list and logos are downloaded once each time the app runs. | All |
| Signed in to a provider | That provider only (the address you entered) | See "Provider accounts" below. | All |
| Cloudflare WARP exit, when your configuration uses it | Cloudflare (`api.cloudflareclient.com`) | To register: a newly generated public key, a random device identifier, the time and the language `en-US`. On iPhone and iPad this request is made from your device directly; on desktop it goes through the proxy server you choose. Traffic through the WARP exit is then handled by Cloudflare under its privacy policy. | All |
| VPN Gate exit, when you turn it on | VPN Gate (`www.vpngate.net`) and its volunteer servers | The public server list is downloaded through the proxy server you choose. Traffic through this exit is then carried by volunteer-run servers. | Mac, Windows, Linux |
| Mesh networks, when you add one | The network's control server (Tailscale on all platforms; ZeroTier and EasyTier on desktop) and the other devices in it | What that network needs to connect your device, under that service's privacy policy. | All |
| iCloud backup, when you turn it on | Apple (CloudKit), in your own iCloud account's private database | A snapshot of your subscriptions, routing plans and settings, and a short description of it (size, time, app version, system, counts). Backups run shortly after changes. The app also checks whether iCloud is available. | iPhone, iPad, Mac |
| Google Drive backup, when you sign in | Google (`accounts.google.com`, `oauth2.googleapis.com`, `www.googleapis.com`) | The same snapshot, stored in a hidden folder of your own Google Drive that only this app can see. Signing out revokes the app's access. | Mac, Windows, Linux |
| Checking for updates | GitHub (`api.github.com`, `github.com`) | A request without any account information. Installers and their checksums are downloaded from GitHub. You can turn automatic checks off. On iPhone and iPad updates come from the App Store. | Mac, Windows, Linux |

GitHub, jsDelivr and its mirrors, freeipapi.com, Google, Cloudflare, VPN Gate, mesh network services, Apple and providers handle what they receive under their own privacy policies.

## Provider accounts

Only after you choose to sign in does the app contact the provider at the address you enter:

- **Signing in.** The app first reads the provider's public site information, sign-in methods and captcha settings, then sends the email or username and password, or email code, and a two-factor code if you use one.
- **Every request** carries your IP address, a User-Agent naming the app version and system, the language of the app (`en-US` or `zh-CN`), a header naming the platform, and, once signed in, your sign-in token. The token is sent only to that provider's address and never follows redirects.
- **Syncing.** The app reads your subscriptions and their status (plan, usage, expiry, devices) and downloads their configuration, at least every 30 minutes while it runs and when you open the app or its account pages.
- **Signing out** asks the provider to end the session and deletes the token from your device.

The app cannot buy anything. Renewals, purchases, payments, password changes and two-factor settings open the provider's website in your browser.

## What stays on your device

The apps keep the following on your device, inside storage that only OpenWeir and the system can read. On iPhone and iPad that is the app's own container and an App Group shared only with the app's own extensions and widgets.

- **Subscriptions, routing plans, overrides and settings**, in a local database. Provider accounts you signed in to are stored here too: the address, site name, account name (often an email address), the provider's user id and the last synced subscription status.
- **Secrets** such as provider sign-in tokens, WARP accounts and mesh network keys, in the system keychain or credential store (Keychain on Apple platforms, Credential Manager on Windows, Secret Service on Linux). Passwords you set for the app's local proxy and mesh settings are also written to the tunnel's settings file in the app container so the tunnel can start without the app.
- **The active configuration**, including server credentials from your subscription, so the tunnel can reconnect after a restart or on demand.
- **Downloaded public files**: rule sets, GeoIP/GeoSite data, flags and provider logos.
- **Diagnostic files**: the engine's log, which records warnings and errors such as connections that failed and their destinations, and a list of up to 2,048 recently resolved domain names used to map addresses back to names. The detailed "Record connections and logs" option is off by default and keeps what it records in memory only.
- **Files you export**, such as backups and logs, go where you save them. Backups are not encrypted, so keep them somewhere safe.

On iPhone and iPad, widgets, the Live Activity and the Control Center show your connection state, region or server name and subscription name, which can be visible on the Lock Screen.

Deleting the app deletes all of this. Backups you made to iCloud, Google Drive or files stay where you put them until you delete them.


## The OpenWrt router app

The router app runs on your router and is managed from its LuCI pages in your browser. It contacts:

- **Subscription servers**, at the links you add (every 6 hours by default), and **your provider** after you sign in, with the User-Agent `OpenWeir/<version> (OpenWrt)` and your sign-in token.
- **GitHub and jsDelivr** for the routing template (`openweir/subconv`), the mainland China lists (weekly) and GeoIP/GeoSite data when your rules need them. Downloads from GitHub may go through the download mirrors listed in the app's settings, which then see the address being fetched; every file is checked against its hash.
- **GitHub** for the proxy core (when it is first installed, and when you open the versions page) and for the app's own updates (only when you choose **Check for updates**).
- **Cloudflare** (`www.cloudflare.com/cdn-cgi/trace`), through the proxy, to show the exit IP address and country while the pages are open.
- **Google** (`www.gstatic.com`) through each server for latency tests, and a few well-known sites (Baidu, NetEase Music, Google, YouTube, GitHub) when you run the checks.
- **The provider list** from GitHub when you open the sign-in page. Provider logos are loaded by your browser, not the router.
- **WARP, VPN Gate, Tailscale, ZeroTier or EasyTier** only when you turn them on.

On the router it keeps, under `/etc/openweir` with access limited to root: your subscription links and provider sign-in tokens, WARP and mesh network keys, the active configuration and downloaded public files. Each device's traffic (bytes up and down by device, without destinations) is kept for 26 hours. Connection records are kept in memory only and are lost when the service restarts. Removing the package and running `openweird purge` deletes it all.

## Permissions

- **VPN configuration**, to run the tunnel. The system asks you once.
- **Camera**, only when you scan a QR code to import a subscription or server.
- **Photos**: picking a picture with a QR code uses the system picker, which gives the app only the picture you choose.

The apps do not request your location, contacts or notification permission.

## Children

The apps are not directed to children and we do not knowingly receive any data from anyone, including children.

## Changes

We will update this page when the apps change what they send or keep, and change the effective date at the top. Significant changes will also be noted in the app's release notes.

## Contact

Questions about privacy: [support@openweir.org](mailto:support@openweir.org).
