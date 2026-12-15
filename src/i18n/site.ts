// Copy for the product pages (home, products, pricing). Docs pages live in src/content/docs.
// Both languages share one shape so every page renders from either.

export type Lang = 'en-US' | 'zh-CN';

export const TELEGRAM = 'https://t.me/openweir_group';
export const SUPPORT = 'support@openweir.org';
export const APP_STORE = 'https://apps.apple.com/app/openweir/'; // set the numeric id once the app is live

export function base(lang: Lang) {
  return lang === 'zh-CN' ? '/zh-CN' : '';
}

export function other(lang: Lang): Lang {
  return lang === 'zh-CN' ? 'en-US' : 'zh-CN';
}

const en = {
  langLabel: 'English',
  switchTo: '简体中文',
  meta: {
    home: 'OpenWeir: run a proxy service from one hosted panel',
    homeDesc:
      'OpenWeir is a hosted SaaS for proxy service providers: the panel, landing and relay nodes, and apps for iOS, macOS, Windows, Linux and Android.',
  },
  nav: {
    panel: 'Panel',
    nodes: 'Nodes',
    apps: 'Apps',
    pricing: 'Pricing',
    docs: 'Docs',
    contact: 'Contact us',
    download: 'Download',
    support: 'Support',
    privacy: 'Privacy',
    terms: 'Terms',
    guide: 'App guide',
    operate: 'Operator docs',
  },
  hero: {
    title: 'Run your proxy service',
    lead:
      'OpenWeir is one hosted service: the panel your customers buy from, the nodes that carry their traffic, and apps for every device, routers included.',
    cta: 'Contact us',
    caption: 'A weir holds the river at a set level and lets it through in measured steps.',
  },
  panel: {
    heading: 'One panel runs the business',
    lead: 'Choose what the panel produces. Each one is generated from the same users, plans and nodes.',
    outputs: ['Subscription', 'Install command', 'Order', 'Announcement'],
    more: 'Everything in the panel',
  },
  nodes: {
    heading: 'Nodes in minutes',
    lead: 'Landing nodes serve your users. Relay nodes carry their traffic the way you choose. Both install from the panel with one command and keep themselves up to date.',
    stages: [
      { time: 'Ten seconds', text: 'Add the server in the admin console and copy its install command.' },
      { time: 'About a minute', text: 'Run it as root. The script checks the binary and starts the service.' },
      { time: 'Every day after', text: 'The node serves users, reports traffic and upgrades itself to the version you set.' },
    ],
    more: 'How the nodes work',
  },
  apps: {
    heading: 'Apps your users keep',
    blocks: [
      { title: 'Connect in one tap', text: 'The home screen shows the connection, the exit and the time connected. Widgets, the Control Center and Live Activities do the same on iPhone.', control: 'connect' },
      { title: 'Choose how traffic goes', text: 'Smart follows your routing rules; Global sends everything through one server; Direct turns the proxy off without disconnecting.', control: 'mode' },
      { title: 'Pick a region, not a hostname', text: 'Nodes are grouped by region with their flag and latency, so users choose a country and the app picks the best node in it.', control: 'region' },
      { title: 'In their language, day or night', text: 'Every app follows the system language and appearance, and both can be changed in Settings.', control: 'look' },
    ],
    platforms: 'iOS, iPadOS, macOS, Windows, Linux, Android, OpenWrt',
    more: 'All app features',
    ui: {
      connected: 'Connected',
      disconnected: 'Not connected',
      connect: 'Connect',
      disconnect: 'Disconnect',
      exit: 'Exit',
      time: 'Time',
      plan: 'Subscription',
      planName: 'Standard · 200 GB',
      used: '38.4 GB used',
      renews: 'Renews 12 Jan',
      modes: ['Smart', 'Global', 'Direct'],
      regions: ['Hong Kong', 'Japan', 'Singapore', 'United States'],
      look: ['Dark', 'Light'],
      langs: ['English', '中文'],
      lang: 'Language',
      appearance: 'Appearance',
    },
  },
  pricing: {
    heading: 'Pricing',
    licence: {
      name: 'Operator licence',
      for: 'For providers who sell proxy service under their own brand.',
      price: 'Quote',
      period: 'per month, by size',
      includes:
        'The hosted panel with your domains and branding, the landing and relay node programs for your servers, the OpenWeir apps for your users, upgrades, and support by email.',
      cta: 'Ask for a quote on Telegram',
    },
    apps: {
      name: 'Apps',
      for: 'For your users, on every platform.',
      price: 'Free',
      period: 'to download',
      includes: 'Users sign in to your service from the app and see their plan, usage and renewal date.',
      cta: 'Download',
    },
  },
  faq: {
    heading: 'Questions',
    items: [
      { q: 'Who hosts the panel?', a: 'We do. You get an admin console, a customer site and a subscription address on your own domains. There is nothing to deploy and nothing to upgrade.' },
      { q: 'Where do the nodes run?', a: 'On your own Linux servers, x86-64 or ARM64, with systemd or OpenRC. The panel gives each server a one-time install command; you can run as many landing and relay nodes as you need.' },
      { q: 'Which clients can my users use?', a: 'The OpenWeir apps, and the common third-party clients too: the panel serves subscriptions for Clash and mihomo, sing-box, Surge, Loon, Quantumult X and Shadowrocket.' },
      { q: 'How do payments work?', a: 'Customers pay you directly. The panel supports Stripe, EPay, Cryptomus and GMPay, with one settlement currency and automatic exchange rates.' },
      { q: 'Can I try it first?', a: 'Yes. Join our Telegram group, message an admin with the size of your service, and we will set up a trial panel.' },
      { q: 'Is the panel open source?', a: 'No. The panel is offered as a hosted service. The node programs are released under GPL-3.0 with their full source.' },
    ],
  },
  cta: {
    heading: 'Start with a quote',
    text: 'Tell us about your service. We reply within one business day with a price and a trial panel.',
    dialogTitle: 'Request a quote',
    nameLabel: 'Service name',
    namePlaceholder: 'Northwind Network',
    sizeLabel: 'Active users',
    sizes: ['Under 1,000', '1,000–10,000', 'Over 10,000'],
    send: 'Write to sales',
    subject: 'OpenWeir quote',
    body: (name: string, size: string) =>
      `Hello,\n\nWe would like a quote for OpenWeir.\n\nService: ${name}\nActive users: ${size}\n\n`,
  },
  footer: {
    product: 'Product',
    docs: 'Docs',
    legal: 'Legal',
    contact: 'Contact',
    telegram: 'Telegram group',
    admins: 'message an admin',
    support: 'Support',
    copyright: '© 2026 OpenWeir',
    tagline: 'The hosted platform for proxy service providers.',
  },
  home: {
    badge: 'Panel, nodes and apps in one licence',
    secondary: 'See the panel',
    works: 'Subscriptions for the clients your customers already use',
    stats: [
      { n: 16, label: 'proxy protocols' },
      { n: 8, label: 'subscription formats' },
      { n: 10, label: 'languages' },
      { n: 7, label: 'app platforms' },
    ],
    statsHeading: 'Built for the whole job',
  },
};

type Dict = typeof en;

const zh: Dict = {
  langLabel: '简体中文',
  switchTo: 'English',
  meta: {
    home: 'OpenWeir：用一个托管面板运营代理服务',
    homeDesc: 'OpenWeir 是面向代理服务商的托管 SaaS：面板、落地与中转节点，以及 iOS、macOS、Windows、Linux、Android 应用。',
  },
  nav: {
    panel: '面板',
    nodes: '节点',
    apps: '应用',
    pricing: '价格',
    docs: '文档',
    contact: '联系我们',
    download: '下载',
    support: '支持',
    privacy: '隐私',
    terms: '条款',
    guide: '应用指南',
    operate: '运维文档',
  },
  hero: {
    title: '运营你的代理服务',
    lead: 'OpenWeir 是一整套托管服务：客户下单的面板、承载流量的节点，以及覆盖各种设备（包括路由器）的应用。',
    cta: '联系我们',
    caption: '堰把河水稳在设定的水位，再一级一级放过去。',
  },
  panel: {
    heading: '一个面板管好生意',
    lead: '选一样面板产出的东西看看。它们都来自同一套用户、套餐和节点。',
    outputs: ['订阅', '安装命令', '订单', '公告'],
    more: '面板的全部功能',
  },
  nodes: {
    heading: '几分钟上线节点',
    lead: '落地节点为用户服务，中转节点让流量走你选的出口。两者都在面板里一条命令装好，之后自己保持最新。',
    stages: [
      { time: '十秒', text: '在管理端添加服务器，复制它的安装命令。' },
      { time: '一分钟左右', text: '以 root 运行。脚本校验程序后启动服务。' },
      { time: '之后每一天', text: '节点为用户服务、上报流量，并自动升级到你设定的版本。' },
    ],
    more: '节点怎么工作',
  },
  apps: {
    heading: '用户愿意留下的应用',
    blocks: [
      { title: '一下就连上', text: '首页显示连接状态、出口和已连接时长。在 iPhone 上，小组件、控制中心和实时活动也一样。', control: 'connect' },
      { title: '决定流量怎么走', text: '智能按你的分流规则走；全局把流量都交给一个节点；直连在不断开的情况下关掉代理。', control: 'mode' },
      { title: '选地区，不用选主机名', text: '节点按地区分组，带旗帜和延迟，用户选一个国家，应用挑出其中最好的节点。', control: 'region' },
      { title: '用自己的语言，白天黑夜都合适', text: '应用跟随系统的语言和外观，也可以在设置里改。', control: 'look' },
    ],
    platforms: 'iOS、iPadOS、macOS、Windows、Linux、Android、OpenWrt',
    more: '应用的全部功能',
    ui: {
      connected: '已连接',
      disconnected: '未连接',
      connect: '连接',
      disconnect: '断开',
      exit: '出口',
      time: '时长',
      plan: '订阅',
      planName: '标准 · 200 GB',
      used: '已用 38.4 GB',
      renews: '1 月 12 日续费',
      modes: ['智能', '全局', '直连'],
      regions: ['香港', '日本', '新加坡', '美国'],
      look: ['深色', '浅色'],
      langs: ['English', '中文'],
      lang: '语言',
      appearance: '外观',
    },
  },
  pricing: {
    heading: '价格',
    licence: {
      name: '服务商授权',
      for: '给用自己品牌销售代理服务的服务商。',
      price: '报价',
      period: '按月，按规模',
      includes: '托管面板（用你的域名和品牌）、部署在你服务器上的落地与中转节点程序、给用户的 OpenWeir 应用、持续升级和邮件支持。',
      cta: '在 Telegram 获取报价',
    },
    apps: {
      name: '应用',
      for: '给你的用户，全平台。',
      price: '免费',
      period: '下载',
      includes: '用户在应用里登录你的服务，就能看到套餐、用量和续费日期。',
      cta: '下载',
    },
  },
  faq: {
    heading: '常见问题',
    items: [
      { q: '面板由谁托管？', a: '由我们托管。你会得到用自己域名的管理端、用户端和订阅地址，不用部署，也不用升级。' },
      { q: '节点跑在哪里？', a: '跑在你自己的 Linux 服务器上，x86-64 或 ARM64，systemd 或 OpenRC 都可以。面板为每台服务器生成一次性的安装命令，落地和中转节点想加多少都行。' },
      { q: '用户能用哪些客户端？', a: '可以用 OpenWeir 应用，也可以用常见的第三方客户端：面板为 Clash 和 mihomo、sing-box、Surge、Loon、Quantumult X、Shadowrocket 输出订阅。' },
      { q: '怎么收款？', a: '客户直接付款给你。面板支持 Stripe、易支付、Cryptomus 和 GMPay，一种结算货币，自动汇率。' },
      { q: '可以先试用吗？', a: '可以。加入我们的 Telegram 群，联系管理员说明你的服务规模，我们给你开一个试用面板。' },
      { q: '面板开源吗？', a: '不开源，面板以托管服务的方式提供。节点程序按 GPL-3.0 发布，附完整源码。' },
    ],
  },
  cta: {
    heading: '先要一份报价',
    text: '介绍一下你的服务。我们在一个工作日内回复报价，并开好试用面板。',
    dialogTitle: '申请报价',
    nameLabel: '服务名称',
    namePlaceholder: '北风网络',
    sizeLabel: '活跃用户',
    sizes: ['1,000 以下', '1,000–10,000', '10,000 以上'],
    send: '写信给销售',
    subject: 'OpenWeir 报价',
    body: (name: string, size: string) => `你好，\n\n我们想了解 OpenWeir 的报价。\n\n服务名称：${name}\n活跃用户：${size}\n\n`,
  },
  footer: {
    product: '产品',
    docs: '文档',
    legal: '法律',
    contact: '联系',
    telegram: 'Telegram 群',
    admins: '联系管理员',
    support: '支持',
    copyright: '© 2026 OpenWeir',
    tagline: '面向代理服务商的托管平台。',
  },
  home: {
    badge: '面板、节点和应用，一个授权',
    secondary: '看看面板',
    works: '为客户已经在用的客户端输出订阅',
    stats: [
      { n: 16, label: '种代理协议' },
      { n: 8, label: '种订阅格式' },
      { n: 10, label: '种语言' },
      { n: 7, label: '个应用平台' },
    ],
    statsHeading: '整件事都替你想好了',
  },
};

export const dict: Record<Lang, Dict> = { 'en-US': en, 'zh-CN': zh };
export type { Dict };
