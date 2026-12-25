---
title: Privacy policy
description: What the OpenWeir apps send, to whom, and what they keep on your device.
---

**Effective 25 December 2026.**

This policy covers the OpenWeir apps for iPhone, iPad, Android, Mac, Windows, Linux and OpenWrt routers. The website openweir.org sets no cookies and runs no analytics. Its downloads are copies of the apps’ public GitHub releases, delivered through Cloudflare; OpenWeir keeps no record of who downloads what.

## In short

- OpenWeir has no account system of its own and runs no server that receives data from the apps.
- The apps contain no analytics, advertising or tracking code, and they send no crash reports or logs.
- Your internet traffic goes from your device to the proxy servers in the subscription you add. OpenWeir does not see it.
- The apps contact a few public services on their own: to download what a subscription needs, to show flags, your location and where your servers' traffic leaves, and for features you turn on. Each one is listed below.

## Providers are separate from OpenWeir

A *provider* is a company that sells proxy service and gives you a subscription. Providers often use the OpenWeir panel, but they are not OpenWeir. Signing in to a provider is optional. When you do, the app talks only to the address you entered, and the provider's own privacy policy applies to what it receives. Purchases, payments and account changes happen on the provider's website in your browser, never in the app.

## Your internet traffic

When you connect, the system VPN (on iPhone, iPad and Mac a Network Extension; on Android a VPN service; on Windows and Linux a system service) passes your traffic to the OpenWeir engine on your device. The engine applies your routing rules and sends the traffic either directly or through the proxy servers in your subscription. Those servers, and whoever runs them, can see the traffic they carry, as with any proxy or VPN. OpenWeir does not receive any of it.

Domain names are resolved with the DNS settings of your subscription or of the app. When neither sets them, the defaults are the encrypted DNS services of Alibaba (AliDNS), Tencent (DNSPod), Cloudflare and Google, which see the names being looked up.

## What leaves your device

Every request below carries your IP address, as any internet request does, unless it goes through a proxy server, in which case the service sees the server's address instead.

| When | Sent to | What is sent | Platforms |
| --- | --- | --- | --- |
| Adding or updating a subscription | The server in the subscription link | An ordinary download request with the link (which often contains a token) and the User-Agent `OpenWeir/<version> (<system>) clash.meta`. Automatic updates are off by default; when you turn them on, subscriptions update every 6 hours unless you change it, while the app is running. | All |
| Rule sets and GeoIP/GeoSite data your configuration uses | jsDelivr and its mirrors (`cdn.jsdelivr.net`, `fastly.jsdelivr.net`, `gcore.jsdelivr.net`, `testingcf.jsdelivr.net`, `cdn.jsdmirror.com`, `cdn.jsdmirror.cn`), GitHub (`github.com`, `raw.githubusercontent.com`) and its mirror `gh-proxy.com`, or the addresses in your configuration | A request for the public file. Rule sets are requested with the engine's User-Agent (`openweir-packet-engine/<version>` on iPhone and iPad, `clash.meta/<version>` elsewhere) and refresh daily by default. GeoIP/GeoSite data refreshes daily on Mac, Windows and Linux and weekly on Android; on iPhone and iPad it comes as rule sets. No subscription content is sent. | All |
| Routing template | The same jsDelivr hosts and GitHub | A request for the public routing template and its region table, with no subscription content, at most every six hours and after a subscription updates. On iPhone and iPad the template is built into the app: only the region table is checked, and the template is downloaded when you choose **Check for Template Update**. | All |
| Showing a region's flag the first time | The same jsDelivr hosts and GitHub | A request for that region's flag image. Each flag is downloaded once and then kept on the device. | All |
| Showing your location on the home page | Cloudflare (`1.1.1.1`, `1.0.0.1` or `openweir.org`, where Cloudflare's network answers the request) and ip-api.com | Requests from your device, not through a proxy, made when the app starts and after you disconnect, at most once a minute. Cloudflare replies with your IP address and country, ip-api.com with its city. The replies are kept in memory only and are used only for the home page. | All |
| Showing where your servers' traffic leaves | Cloudflare (`cp.cloudflare.com` or `openweir.org`) and ip-api.com | Requests sent through the servers, so these services see the servers' exit addresses, not yours. They are made for the servers in use when you connect or switch, and, after a latency test or a subscription update, for servers whose names do not show a region. One request to ip-api.com may list the exit addresses of up to 100 servers. Server names, server addresses and credentials are never sent. | All |
| Latency tests | The test address in your configuration or settings, by default `www.gstatic.com` (Google), through each proxy server | A small request through each server to measure its latency. If you choose the TCP or ICMP method in settings, your device contacts each server directly instead. | All |
| Opening the provider sign-in | jsDelivr and its mirrors or GitHub (`raw.githubusercontent.com`), then the address of each listed provider's logo | A download of the public provider list from the openweir/assets repository, then each provider's logo. While you are signed in to a provider, the list and logos are downloaded once each time the app runs. | All |
| Signed in to a provider | That provider only (the address you entered) | See "Provider accounts" below. | All |
| Cloudflare WARP exit, when your configuration uses it | Cloudflare (`api.cloudflareclient.com`) | To register: a newly generated public key, a random device identifier, the time, and a device type and language (`en-US`) that are the same for everyone. The request goes through the proxy server or group you choose. Traffic through the WARP exit is then handled by Cloudflare under its privacy policy. | All |
| VPN Gate exit, when you turn it on | VPN Gate (`www.vpngate.net`) and its volunteer servers | The public server list is downloaded through the proxy server you choose. Traffic through this exit is then carried by volunteer-run servers. | Mac, Windows, Linux, Android |
| Mesh networks, when you add one | The network's control server (Tailscale on all platforms; ZeroTier and EasyTier on Mac, Windows, Linux and Android) and the other devices in it | What that network needs to connect your device, under that service's privacy policy. | All |
| iCloud backup, when you turn it on | Apple (CloudKit), in your own iCloud account's private database | A snapshot of your subscriptions, provider accounts (address, name and account name, without sign-in tokens), overrides, routing plans, mesh networks and settings, and a short description of it (size, time, app version, system, counts). Backups run shortly after changes. The app also checks whether iCloud is available. | iPhone, iPad, Mac |
| Checking for updates | GitHub (`github.com`) and its mirror `gh-proxy.com`; on iPhone and iPad, Apple (`itunes.apple.com`) | A request without any account information, once a day. Installers are downloaded from the same GitHub addresses. On Mac, Windows and Linux you can choose weekly checks or turn them off. On iPhone and iPad the request names the app and your device's region, and updates are installed from the App Store. | All |

GitHub, jsDelivr, their mirrors, ip-api.com, Google, Cloudflare, VPN Gate, mesh network services, Apple and providers handle what they receive under their own privacy policies.

## Provider accounts

Only after you choose to sign in does the app contact the provider at the address you enter:

- **Signing in.** The app first reads the provider's public site information, sign-in methods and captcha settings, then sends the email or username and password, or email code, and a two-factor code if you use one.
- **Every request** carries your IP address, a User-Agent naming the app version and system, the language of the app (such as `en-US`), a header naming the platform, and, once signed in, your sign-in token. The token is sent only to that provider's address and never follows redirects.
- **Syncing.** The app reads your subscriptions and their status (plan, usage, expiry, devices) and downloads their configuration, at least every 30 minutes while it runs and when you open the app or its account pages.
- **Signing out** asks the provider to end the session and deletes the token from your device.

The app cannot buy anything. Renewals, purchases, payments, password changes and two-factor settings open the provider's website in your browser.

## What stays on your device

The apps keep the following on your device. On iPhone, iPad and Android it is in the app's own storage, which other apps cannot read; on iPhone and iPad that includes an App Group shared only with the app's own extensions and widgets. On Mac, Windows and Linux it is in the app's folder in your user account and in the folder of its system extension or service.

- **Subscriptions, routing plans, overrides and settings**, in a local database. Provider accounts you signed in to are stored here too: the address, site name, account name (often an email address), the provider's user id and the last synced subscription status. So are the exit address, country and city found for your servers.
- **Secrets** such as provider sign-in tokens, WARP accounts, mesh network keys and the password of the shared local proxy, in the system keychain or credential store (Keychain on Apple platforms, Credential Manager on Windows, Secret Service on Linux, storage encrypted with the Android Keystore on Android).
- **Subscription content and, on iPhone and iPad, the active configuration**, including the credentials they use, such as those of the servers in your subscription, so the tunnel can reconnect after a restart or on demand.
- **Downloaded public files**: rule sets, GeoIP/GeoSite data, flags and provider logos.
- **Diagnostic records**: the engine's warnings and errors, such as connections that failed and their destinations, in a log file on iPhone and iPad and in memory only elsewhere; and recently resolved domain names, used to map addresses back to names (up to 2,048 on iPhone and iPad). The detailed "Record connections and logs" option is off by default and keeps what it records in memory only.
- **Crash reports** of the engine on Mac, Windows, Linux and Android: up to 20, for 30 days. They are never sent; you can export or clear them in settings.
- **Files you export**, such as backups and logs, go where you save them. Backups are not encrypted, so keep them somewhere safe.

On iPhone and iPad, widgets, the Live Activity and the Control Center show your connection state, region or server name and subscription name, which can be visible on the Lock Screen.

On iPhone, iPad and Android, deleting the app deletes all of this, except that iOS and iPadOS may keep the app's keychain items; sign out of your providers first to remove their sign-in tokens. On Mac, Windows and Linux, uninstalling the app leaves its folders and saved credentials on the computer until you delete them. Backups you made to iCloud or files stay where you put them until you delete them.


## The OpenWrt router app

The router app runs on your router and is managed from its LuCI pages in your browser. It contacts:

- **Subscription servers**, at the links you add, with the User-Agent `clash`. Automatic updates are off by default; when you turn them on, they run every 6 hours unless you change it. After you sign in, also **your provider**, with the User-Agent `OpenWeir/<version> (OpenWrt)` and your sign-in token.
- **jsDelivr and GitHub**, or their mirrors listed above, for the routing template (`openweir/subconv`, every 6 hours), the mainland China lists (weekly) and rule sets and GeoIP/GeoSite data when your rules need them. Every file is checked before it is used.
- **GitHub** (`api.github.com`, `github.com`) or its mirror `gh-proxy.com` for the proxy core (when it is first installed) and for updates of the core and the app (only when you choose **Check for updates**).
- **Cloudflare and ip-api.com** to show the router's location while the pages are open, at most once a minute. When the proxy is not running, the router asks both directly and they see its IP address. When it is running, only Cloudflare is asked, following your routing rules, and it sees the address your traffic leaves from.
- **Cloudflare and ip-api.com** also to find where your servers' traffic leaves, whether or not the pages are open. These requests go through the servers, as described in the table above.
- **Google** (`www.gstatic.com`) through each server for latency tests, and a few well-known sites (Baidu, NetEase Music, Google, YouTube, GitHub) when you run the checks.
- **The provider list** from jsDelivr or GitHub when a page offers provider sign-in. Provider logos and region flags are loaded by your browser, not the router.
- **WARP, VPN Gate, Tailscale, ZeroTier or EasyTier** only when you turn them on.

On the router it keeps, under `/etc/openweir` with access limited to root: your subscription links and provider sign-in tokens, WARP and mesh network keys, the active configuration, the exit address, country and city found for your servers, the names and results of background tasks, and downloaded public files. Each device's traffic (bytes up and down by MAC address, without destinations) is kept for 26 hours.

Connection recording is on by default on the router. It keeps the latest 512 connections (device address, destination, rule, exit, traffic and time), and you can clear them or turn **Record connections** off. The log keeps up to 512 events. Both are in memory only, are lost when the service restarts and are never uploaded; a diagnostics file is made only when you export one.

Removing the package keeps the files for the next installation. To delete everything, remove the package, then delete the `/etc/openweir` folder and the settings file `/etc/config/openweir`.

## Permissions

- **VPN configuration**, to run the tunnel. The system asks you once.
- **Camera** (iPhone, iPad and Android), only when you scan a QR code to import a subscription or server.
- **Photos** (iPhone, iPad and Android): picking a picture with a QR code uses the system picker, which gives the app only the picture you choose.
- **Notifications** (Mac, Windows and Linux), to tell you when a connection fails while the app is in the background. You can turn this off in settings. On Android the VPN shows its status and lost connections as notifications, if you allow them in the system settings.
- **Installed apps** (Android): the app reads the list of apps you can open so you can choose which ones use the VPN. The list stays on your device.
- **Installing updates** (Android), only when you install an update downloaded by the app.

The apps do not request your location or contacts, and on iPhone and iPad they do not request notification permission.

## Children

The apps are not directed to children and we do not knowingly receive any data from anyone, including children.

## Changes

We will update this page when the apps change what they send or keep, and change the effective date at the top. Significant changes will also be noted in the app's release notes.

## Contact

Questions about privacy: [support@openweir.org](mailto:support@openweir.org).
