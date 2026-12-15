// Feature content for /products/*. Every item is checked against the code (panel, nodes, apps).
import type { Lang } from './site';
import type { ImageMetadata } from 'astro';

export interface Band { src: ImageMetadata; alt: string; caption: string }

export interface Chapter {
  id: string;
  heading: string;
  lead: string;
  items: { title: string; text: string }[];
}
export interface Product {
  title: string;
  description: string;
  h1: [string, string];
  lead: string;
  chapters: Chapter[];
}
type Products = { panel: Product; nodes: Product; apps: Product };

const en: Products = {
  panel: {
    title: 'Panel · OpenWeir',
    description: 'The hosted OpenWeir panel: plans and payments, subscriptions for every client, sign-in, support, analytics and staff roles.',
    h1: ['One panel', 'runs it all'],
    lead: 'We host it on your domains. Your customers sign up, pay and get their subscription there; your staff run the rest from the admin console.',
    chapters: [
      {
        id: 'sell',
        heading: 'Sell',
        lead: 'Plans, payments and the things that bring customers back.',
        items: [
          { title: 'Plans and traffic packs', text: 'Subscription plans priced per period, one-time traffic packs, stock, purchase limits, member-level visibility and featured plans.' },
          { title: 'Checkout that adds up', text: 'Level discount, discount code, credit for the unused part of the old plan, points and balance are applied in a fixed order. Guests can buy with just an email address.' },
          { title: 'Payments', text: 'Stripe, EPay, Cryptomus and GMPay, each with its own currency. One settlement currency for the site, with automatic exchange rates, a markup and manual overrides.' },
          { title: 'Renewals and trials', text: 'Auto-renew from balance, free trials of any plan, and plan changes that credit what is left.' },
          { title: 'Codes, points and levels', text: 'Discount and redemption codes in batches, points rules, and member levels earned by spending or paid days.' },
          { title: 'Referrals', text: 'Eight-character referral codes, commission by user, level or default, a hold period, and withdrawals your staff approve.' },
        ],
      },
      {
        id: 'serve',
        heading: 'Serve',
        lead: 'Every customer gets subscriptions that work in the client they already use.',
        items: [
          { title: 'Subscriptions', text: 'Several per user, each with its own link, traffic, expiry and device limit. Users see recent link access, so sharing is easy to spot, and can reset the link.' },
          { title: 'Every common client', text: 'Clash and mihomo, Stash, sing-box, Surge, Loon, Quantumult X, Shadowrocket and a plain link list, picked by the client automatically. Templates are editable.' },
          { title: 'One-click import', text: 'Buttons that open OpenWeir, Clash, Shadowrocket, Surge, Stash, sing-box and Hiddify with the subscription filled in.' },
          { title: 'Your addresses', text: 'Separate domains for the customer site, the admin console and subscriptions, a custom subscription path, and links that only signed-in apps can fetch if you want.' },
          { title: 'Node rules', text: 'Decide which plans see which nodes, fix users to nodes, and set the routing policy and node names from templates.' },
          { title: 'Protocols', text: 'VLESS, VMess, Trojan, Shadowsocks and 2022, ShadowsocksR, AnyTLS, Hysteria2, TUIC, Naive, HTTP, HTTPS, SOCKS5, Snell, Mieru, NW3 and MTProxy, over TCP, WebSocket, HTTPUpgrade, gRPC or XHTTP, with TLS or REALITY.' },
        ],
      },
      {
        id: 'sign-in',
        heading: 'Sign in',
        lead: 'Turn on the methods your customers expect, in the order you want.',
        items: [
          { title: 'Without passwords', text: 'Email code, magic link, SMS code and passkeys, next to email or username with a password.' },
          { title: 'Two-factor authentication', text: 'Any account can add an authenticator app.' },
          { title: 'Social and company sign-in', text: 'Telegram, Google, Apple, GitHub, Microsoft, Discord and dozens more, plus any OpenID Connect provider.' },
          { title: 'Captcha where it matters', text: 'Cloudflare Turnstile, reCAPTCHA or hCaptcha, switched on separately for sign-up, sign-in, password reset, codes, guest tickets and redemption.' },
        ],
      },
      {
        id: 'support',
        heading: 'Support and content',
        lead: 'Answer customers and tell them what changed, from the same place.',
        items: [
          { title: 'Tickets', text: 'From accounts and from guests by email, with images, internal notes and assignment. Optional machine translation, and an optional Telegram support group.' },
          { title: 'Help centre and blog', text: 'Documents, FAQ and blog posts on your customer site.' },
          { title: 'Announcements', text: 'Post on the site and send by email or Telegram to everyone, signed-in users, active subscribers, or those expiring, expired or at the end of a trial.' },
          { title: 'Site policies', text: 'Terms, acceptable use, service agreement, privacy and refund policies, published from the console.' },
        ],
      },
      {
        id: 'run',
        heading: 'Run the business',
        lead: 'See how it is going and decide who can change what.',
        items: [
          { title: 'Analytics', text: 'Sales, cash in, refunds, payouts, trial conversion, renewals and churn, recurring revenue, referrals and abandoned orders, over 7 to 90 days.' },
          { title: 'Staff and roles', text: 'Invite staff and give each role exactly the modules and actions it needs. Every change is in the audit log.' },
          { title: 'Ten languages', text: 'English, Simplified and Traditional Chinese, Japanese, Korean, German, French, Spanish, Italian and Portuguese. Write content once and let machine translation fill the rest.' },
          { title: 'Messages', text: 'Ten email services, five SMS services and Telegram, with failover between accounts and editable templates. Failed jobs can be retried.' },
          { title: 'Your brand', text: 'Logo, share image, home page sections and client download links are all set in the console.' },
        ],
      },
    ],
  },
  nodes: {
    title: 'Nodes · OpenWeir',
    description: 'The OpenWeir landing and relay node programs: install with one command, upgrade themselves, GPL-3.0 with full source.',
    h1: ['Nodes that', 'run themselves'],
    lead: 'Two small programs for your Linux servers. Landing nodes serve your customers; relay nodes carry the traffic the way you choose.',
    chapters: [
      {
        id: 'landing',
        heading: 'Landing nodes',
        lead: 'openweir-proxy serves your customers’ connections.',
        items: [
          { title: 'Every protocol the panel offers', text: 'The node runs the protocols, transports and TLS or REALITY settings you configure in the panel.' },
          { title: 'Device limits across nodes', text: 'A subscription’s device limit holds across all your nodes, not node by node.' },
          { title: 'Traffic and online reports', text: 'Usage and online devices go back to the panel, so customers and staff see the same numbers.' },
          { title: 'Changes without dropping users', text: 'Configuration reloads in place, letting open connections finish first.' },
          { title: 'Routing on the node', text: 'Outbound routing, DNS resolvers and block rules, with GeoIP and GeoSite data.' },
          { title: 'Certificates', text: 'Certificates issued automatically, or self-signed when you prefer.' },
        ],
      },
      {
        id: 'relay',
        heading: 'Relay nodes',
        lead: 'openweir-relay forwards traffic to your landing nodes.',
        items: [
          { title: 'Direct forwarding', text: 'TCP and UDP listeners that forward to landing nodes in turn, moving on when one fails.' },
          { title: 'Exit tunnels', text: 'Or forward through an encrypted tunnel, over TLS 1.3 or WebSocket over TLS 1.3, to up to four exits with failover. Each rule has its own token and a pinned certificate.' },
          { title: 'Real client addresses', text: 'The relay passes the customer’s address on, so the landing node sees who is really connecting.' },
          { title: 'Ports that sort themselves out', text: 'When a port is taken, the relay reports it and the panel assigns another.' },
        ],
      },
      {
        id: 'install',
        heading: 'Install and upgrade',
        lead: 'Nothing to copy by hand, nothing to remember.',
        items: [
          { title: 'One command', text: 'Add the server in the console, copy its command and run it as root. The token in it works once and for one hour.' },
          { title: 'Checked downloads', text: 'The script downloads the program, checks it against SHA256SUMS, writes the configuration and starts the service.' },
          { title: 'Where it runs', text: 'Linux on x86-64 or ARM64, with systemd or OpenRC.' },
          { title: 'Upgrades on their own', text: 'Set a version per server, or follow the latest release. The node downloads, checks and restarts itself, and staff are alerted if an upgrade stalls.' },
          { title: 'Servers without GitHub', text: 'The script comes from your panel. Point the panel at a mirror and the program comes from there too.' },
          { title: 'A menu on the server', text: 'Run the program with no arguments for status, logs, restart and uninstall, in English or Chinese.' },
        ],
      },
      {
        id: 'source',
        heading: 'Open source',
        lead: 'Both programs are GPL-3.0.',
        items: [
          { title: 'Full source with every release', text: 'Each release on GitHub includes the complete source of that version and its third-party notices.' },
          { title: 'Fixed release files', text: 'Files never change after release, and each version has a fixed address.' },
        ],
      },
    ],
  },
  apps: {
    title: 'Apps · OpenWeir',
    description: 'OpenWeir apps for iPhone, iPad, Mac, Windows, Linux, Android and OpenWrt routers: one-tap connect, regions, routing, widgets and Live Activities.',
    h1: ['Apps your users', 'keep using'],
    lead: 'Free apps for iOS, iPadOS, macOS, Windows, Linux and Android, and a LuCI app for OpenWrt routers. Your customers sign in to your service and everything else is set up for them.',
    chapters: [
      {
        id: 'everyday',
        heading: 'Every day',
        lead: 'The things people do every time they open the app.',
        items: [
          { title: 'Connect in one tap', text: 'The home screen shows the connection, the exit and the time connected.' },
          { title: 'Modes', text: 'Smart, Global and Direct.' },
          { title: 'Regions', text: 'Nodes grouped by region with their flag and latency.' },
          { title: 'Their plan', text: 'After signing in to your service, users see their plan, usage, renewal date and devices. Purchases open your site in the browser.' },
        ],
      },
      {
        id: 'import',
        heading: 'Import',
        lead: 'Any subscription, any way it arrives.',
        items: [
          { title: 'Links and deep links', text: 'Paste a link, or open openweir://, clash://, mihomo:// and clashmeta:// links. The app always asks before downloading.' },
          { title: 'QR codes', text: 'Scan with the camera or pick a picture.' },
          { title: 'Files', text: 'Import and export subscriptions and backups as files.' },
        ],
      },
      {
        id: 'routing',
        heading: 'Routing',
        lead: 'For the people who want to decide where every request goes.',
        items: [
          { title: 'Plans and rules', text: 'Edit routing plans and rules, or keep the subscription’s own.' },
          { title: 'DNS', text: 'Choose resolvers and how names are resolved.' },
          { title: 'Exits and networks', text: 'Cloudflare WARP as an exit and Tailscale networks; on desktop, VPN Gate, ZeroTier and EasyTier as well.' },
        ],
      },
      {
        id: 'iphone',
        heading: 'iPhone and iPad',
        lead: 'Built into the system, not only the app.',
        items: [
          { title: 'Widgets', text: 'Home Screen widgets in small and medium sizes, and Lock Screen widgets.' },
          { title: 'Live Activity', text: 'The exit and the time connected on the Lock Screen and in the Dynamic Island.' },
          { title: 'Control Center and Shortcuts', text: 'A Control Center toggle, and Shortcuts actions to connect, disconnect, toggle, set the mode or use a subscription.' },
          { title: 'Connect On Demand', text: 'Connect automatically, with rules for Wi-Fi networks.' },
          { title: 'iCloud backup', text: 'Back up to your own iCloud when you turn it on.' },
        ],
      },
      {
        id: 'desktop',
        heading: 'Desktop',
        lead: 'Mac, Windows and Linux, always within reach.',
        items: [
          { title: 'Menu bar and tray', text: 'Connect, switch mode and see the status without opening the window.' },
          { title: 'A system service', text: 'The tunnel runs as a system service, so it reconnects after a restart.' },
          { title: 'Backups', text: 'To iCloud on the Mac, or to Google Drive.' },
          { title: 'Updates', text: 'Checked automatically and verified before installing; you can turn the check off.' },
        ],
      },
      {
        id: 'router',
        heading: 'OpenWrt routers',
        lead: 'One sign-in on the router covers every device at home.',
        items: [
          { title: 'Transparent proxy for the whole network', text: 'A LuCI app for OpenWrt 23.05, 24.10 and 25.12 on x86, ARM, MIPS, RISC-V 64 and LoongArch64. TProxy or TUN is chosen automatically, with IPv6.' },
          { title: 'Provider sign-in on the router', text: 'Sign in by password, email code or two-factor and see the plan, usage, renewal and devices, or add subscription links and files.' },
          { title: 'Per-device routes', text: 'Choose a route for each device and see each one’s traffic for the day, proxied and direct.' },
          { title: 'Safe by default', text: 'Falls back to direct when the proxy fails, restores its firewall rules if they are wiped, and stopping or uninstalling always restores the network.' },
          { title: 'Updates from LuCI', text: 'Check for updates in the router’s own pages; downloads of the core are verified and can roll back.' },
        ],
      },
      {
        id: 'privacy',
        heading: 'Private by design',
        lead: 'The apps have no analytics, no ads and no tracking.',
        items: [
          { title: 'Nothing sent to us', text: 'OpenWeir has no server that receives data from the apps. Requests go to your service and to the places listed in the privacy policy.' },
          { title: 'Secrets in the keychain', text: 'Sign-in tokens are kept in the system keychain or credential store.' },
        ],
      },
    ],
  },
};

const zh: Products = {
  panel: {
    title: '面板 · OpenWeir',
    description: 'OpenWeir 托管面板：套餐与收款、适配各客户端的订阅、登录、工单、数据分析和员工权限。',
    h1: ['一个面板', '管好整个服务'],
    lead: '我们用你的域名托管它。客户在这里注册、付款、拿到订阅；其余的事，你的员工在管理端完成。',
    chapters: [
      {
        id: 'sell',
        heading: '销售',
        lead: '套餐、收款，以及让客户回来的那些东西。',
        items: [
          { title: '套餐和流量包', text: '按周期定价的订阅套餐、一次性流量包、库存、限购、按会员等级可见、推荐套餐。' },
          { title: '算得清楚的结账', text: '等级折扣、优惠码、旧套餐剩余价值抵扣、积分和余额按固定顺序扣减。访客只填邮箱就能购买。' },
          { title: '收款', text: 'Stripe、易支付、Cryptomus 和 GMPay，各用各的币种。全站一种结算货币，自动汇率，可加价，也可手动覆盖。' },
          { title: '续费和试用', text: '余额自动续费、任意套餐免费试用，换套餐时把剩余部分折算进去。' },
          { title: '券码、积分和等级', text: '批量生成优惠码和兑换码、积分规则，会员等级按消费或付费天数获得。' },
          { title: '邀请返佣', text: '八位邀请码，佣金按用户、等级或默认比例计算，有冻结期，提现由员工审核。' },
        ],
      },
      {
        id: 'serve',
        heading: '交付',
        lead: '每个客户拿到的订阅，在他们已经在用的客户端里就能用。',
        items: [
          { title: '订阅', text: '每个用户可以有多份订阅，各自有链接、流量、到期时间和设备上限。用户能看到最近的链接访问，共享一目了然，也能自己重置链接。' },
          { title: '常见客户端都支持', text: 'Clash 和 mihomo、Stash、sing-box、Surge、Loon、Quantumult X、Shadowrocket，以及纯链接列表，按客户端自动选择。模板可以修改。' },
          { title: '一键导入', text: '按钮直接打开 OpenWeir、Clash、Shadowrocket、Surge、Stash、sing-box 和 Hiddify，并填好订阅。' },
          { title: '你自己的地址', text: '用户端、管理端和订阅各用各的域名，订阅路径可自定义；需要的话，可以只允许登录后的应用拉取订阅。' },
          { title: '节点规则', text: '决定哪些套餐能看到哪些节点、把用户固定到节点上，用模板设置分流策略和节点命名。' },
          { title: '协议', text: 'VLESS、VMess、Trojan、Shadowsocks 与 2022、ShadowsocksR、AnyTLS、Hysteria2、TUIC、Naive、HTTP、HTTPS、SOCKS5、Snell、Mieru、NW3 和 MTProxy，传输可选 TCP、WebSocket、HTTPUpgrade、gRPC、XHTTP，安全层可选 TLS 或 REALITY。' },
        ],
      },
      {
        id: 'sign-in',
        heading: '登录',
        lead: '打开客户习惯的登录方式，按你想要的顺序排列。',
        items: [
          { title: '不用密码', text: '邮箱验证码、魔法链接、短信验证码和通行密钥，也可以用邮箱或用户名加密码。' },
          { title: '两步验证', text: '任何账户都可以绑定身份验证器应用。' },
          { title: '社交与企业登录', text: 'Telegram、Google、Apple、GitHub、Microsoft、Discord 等几十种，以及任何 OpenID Connect 服务。' },
          { title: '该拦的地方拦', text: 'Cloudflare Turnstile、reCAPTCHA 或 hCaptcha，可以对注册、登录、重置密码、发验证码、访客工单和兑换分别开启。' },
        ],
      },
      {
        id: 'support',
        heading: '支持与内容',
        lead: '在同一个地方回答客户，并告诉他们有什么变化。',
        items: [
          { title: '工单', text: '来自账户，也来自只留邮箱的访客；支持图片、内部备注和指派。可选机器翻译，可选同步到 Telegram 客服群。' },
          { title: '帮助中心和博客', text: '文档、常见问题和博客文章，显示在你的用户端。' },
          { title: '公告', text: '在站内发布，并通过邮件或 Telegram 发给所有人、已登录用户、有效订阅用户，或即将到期、已到期、试用结束的用户。' },
          { title: '站点政策', text: '服务条款、使用规范、服务协议、隐私政策和退款政策，在管理端发布。' },
        ],
      },
      {
        id: 'run',
        heading: '经营',
        lead: '看清经营状况，决定谁能改什么。',
        items: [
          { title: '数据分析', text: '销售额、实收、退款、提现、试用转化、续费与流失、经常性收入、邀请和未支付订单，时间范围 7 到 90 天。' },
          { title: '员工与角色', text: '邀请员工，给每个角色恰好需要的模块和操作。每次改动都记在审计日志里。' },
          { title: '十种语言', text: '英语、简体中文、繁体中文、日语、韩语、德语、法语、西班牙语、意大利语和葡萄牙语。内容写一次，其余语言交给机器翻译。' },
          { title: '消息', text: '十种邮件服务、五种短信服务和 Telegram，多账户故障切换，模板可修改。发送失败的任务可以重试。' },
          { title: '你的品牌', text: '标志、分享图、首页模块和客户端下载链接都在管理端设置。' },
        ],
      },
    ],
  },
  nodes: {
    title: '节点 · OpenWeir',
    description: 'OpenWeir 落地与中转节点程序：一条命令安装，自动升级，GPL-3.0 并附完整源码。',
    h1: ['自己照看', '自己的节点'],
    lead: '两个小程序，跑在你的 Linux 服务器上。落地节点为客户服务，中转节点让流量走你选的出口。',
    chapters: [
      {
        id: 'landing',
        heading: '落地节点',
        lead: 'openweir-proxy 承载客户的连接。',
        items: [
          { title: '面板里的协议都能跑', text: '节点按你在面板里的设置运行协议、传输方式以及 TLS 或 REALITY。' },
          { title: '跨节点的设备上限', text: '一份订阅的设备上限对所有节点一起生效，而不是每个节点各算各的。' },
          { title: '流量和在线上报', text: '用量和在线设备回传面板，客户和员工看到的是同一组数字。' },
          { title: '改配置不断用户', text: '配置原地重载，已有连接先走完。' },
          { title: '节点上的分流', text: '出站路由、DNS 解析和拦截规则，支持 GeoIP 和 GeoSite 数据。' },
          { title: '证书', text: '自动签发证书，也可以用自签证书。' },
        ],
      },
      {
        id: 'relay',
        heading: '中转节点',
        lead: 'openweir-relay 把流量转给你的落地节点。',
        items: [
          { title: '直接转发', text: 'TCP 和 UDP 监听，轮流转给落地节点，某个不通就换下一个。' },
          { title: '出口隧道', text: '也可以经加密隧道转发，走 TLS 1.3 或基于 TLS 1.3 的 WebSocket，最多四个出口，自动故障切换。每条规则有自己的令牌和固定的证书指纹。' },
          { title: '真实的客户地址', text: '中转会把客户的地址传下去，落地节点能看到真正连接的是谁。' },
          { title: '端口冲突自动处理', text: '端口被占用时，中转会上报，面板自动换一个。' },
        ],
      },
      {
        id: 'install',
        heading: '安装与升级',
        lead: '不用手抄配置，也不用记命令。',
        items: [
          { title: '一条命令', text: '在管理端添加服务器，复制它的命令，以 root 运行。命令里的令牌只能用一次，一小时内有效。' },
          { title: '下载有校验', text: '脚本下载程序，用 SHA256SUMS 校验，写好配置并启动服务。' },
          { title: '运行环境', text: 'x86-64 或 ARM64 的 Linux，systemd 或 OpenRC。' },
          { title: '自己升级', text: '可以给每台服务器设定版本，也可以跟随最新版。节点自己下载、校验、重启；升级卡住时会提醒员工。' },
          { title: '连不上 GitHub 的服务器', text: '脚本来自你的面板。给面板设置一个镜像，程序也从镜像下载。' },
          { title: '服务器上的菜单', text: '不带参数运行程序，就能查看状态、日志、重启和卸载，中英文都有。' },
        ],
      },
      {
        id: 'source',
        heading: '开源',
        lead: '两个程序都以 GPL-3.0 发布。',
        items: [
          { title: '每次发布都附完整源码', text: 'GitHub 上的每个版本都附带这个版本的完整源码和第三方声明。' },
          { title: '发布文件不会变', text: '文件发布后不再改动，每个版本都有固定的下载地址。' },
        ],
      },
    ],
  },
  apps: {
    title: '应用 · OpenWeir',
    description: 'OpenWeir 应用支持 iPhone、iPad、Mac、Windows、Linux、Android 和 OpenWrt 路由器：一键连接、按地区选节点、分流、小组件和实时活动。',
    h1: ['用户愿意', '一直用的应用'],
    lead: 'iOS、iPadOS、macOS、Windows、Linux 和 Android 的免费应用，以及 OpenWrt 路由器上的 LuCI 插件。客户登录你的服务，其余的都替他们配好。',
    chapters: [
      {
        id: 'everyday',
        heading: '每天都用',
        lead: '每次打开应用都会做的事。',
        items: [
          { title: '一下就连上', text: '首页显示连接状态、出口和已连接时长。' },
          { title: '模式', text: '智能、全局和直连。' },
          { title: '地区', text: '节点按地区分组，带旗帜和延迟。' },
          { title: '他们的套餐', text: '登录你的服务后，用户能看到套餐、用量、续费日期和设备。购买会在浏览器里打开你的网站。' },
        ],
      },
      {
        id: 'import',
        heading: '导入',
        lead: '什么订阅、怎么来的都行。',
        items: [
          { title: '链接与深链', text: '粘贴链接，或打开 openweir://、clash://、mihomo://、clashmeta:// 链接。下载前总会先问用户。' },
          { title: '二维码', text: '用相机扫描，或选一张图片。' },
          { title: '文件', text: '以文件导入、导出订阅和备份。' },
        ],
      },
      {
        id: 'routing',
        heading: '分流',
        lead: '给想决定每个请求怎么走的人。',
        items: [
          { title: '方案与规则', text: '编辑分流方案和规则，或沿用订阅自带的规则。' },
          { title: 'DNS', text: '选择解析服务器和解析方式。' },
          { title: '出口与组网', text: 'Cloudflare WARP 出口和 Tailscale 组网；桌面端另有 VPN Gate、ZeroTier 和 EasyTier。' },
        ],
      },
      {
        id: 'iphone',
        heading: 'iPhone 和 iPad',
        lead: '融进系统，不只是一个应用。',
        items: [
          { title: '小组件', text: '小号和中号的主屏幕小组件，以及锁定屏幕小组件。' },
          { title: '实时活动', text: '在锁定屏幕和灵动岛上显示出口和已连接时长。' },
          { title: '控制中心与快捷指令', text: '控制中心开关，以及连接、断开、切换、设置模式、使用某份订阅的快捷指令操作。' },
          { title: '按需连接', text: '自动连接，可按 Wi-Fi 网络设置规则。' },
          { title: 'iCloud 备份', text: '开启后备份到你自己的 iCloud。' },
        ],
      },
      {
        id: 'desktop',
        heading: '桌面端',
        lead: 'Mac、Windows 和 Linux，随手可及。',
        items: [
          { title: '菜单栏与托盘', text: '不打开窗口也能连接、切换模式、查看状态。' },
          { title: '系统服务', text: '隧道作为系统服务运行，重启后自动恢复连接。' },
          { title: '备份', text: 'Mac 上可备份到 iCloud，也可以备份到 Google Drive。' },
          { title: '更新', text: '自动检查，安装前校验；检查可以关闭。' },
        ],
      },
      {
        id: 'router',
        heading: 'OpenWrt 路由器',
        lead: '在路由器上登录一次，家里所有设备都用上。',
        items: [
          { title: '全网透明代理', text: 'OpenWrt 23.05、24.10 和 25.12 上的 LuCI 插件，支持 x86、ARM、MIPS、RISC-V 64 和 LoongArch64。自动选择 TProxy 或 TUN，支持 IPv6。' },
          { title: '在路由器上登录服务商', text: '用密码、邮箱验证码或两步验证登录，查看套餐、用量、续费和设备；也可以添加订阅链接和文件。' },
          { title: '按设备分流', text: '给每台设备选择走向，查看每台设备当天的代理和直连流量。' },
          { title: '默认就安全', text: '代理出问题时回到直连，防火墙规则被清掉会自动恢复，停止或卸载总会恢复网络。' },
          { title: '在 LuCI 里更新', text: '在路由器自己的页面里检查更新；内核下载经过校验，可以回滚。' },
        ],
      },
      {
        id: 'privacy',
        heading: '隐私',
        lead: '应用里没有统计、广告和追踪。',
        items: [
          { title: '不向我们发送任何数据', text: 'OpenWeir 没有接收应用数据的服务器。请求只发往你的服务，以及隐私政策里列出的地方。' },
          { title: '凭据放在钥匙串', text: '登录令牌保存在系统钥匙串或凭据库里。' },
        ],
      },
    ],
  },
};

export const products: Record<Lang, Products> = { 'en-US': en, 'zh-CN': zh };
