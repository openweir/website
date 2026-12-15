// Home page copy, laid out like the public-site home board (design/app/Site-home).
import type { Lang } from './site';

const en = {
  title: ['Run your proxy service', 'on OpenWeir'],
  lead: 'One hosted service for proxy providers: the panel your customers buy from, the nodes that carry their traffic, and apps for every device they own.',
  products: {
    eyebrow: 'Three products, one licence',
    heading: 'Everything between you and your customers',
    items: [
      { key: 'panel', title: 'Panel', text: 'An admin console for you and a site for your customers, hosted on your domains.', link: 'About the panel' },
      { key: 'nodes', title: 'Nodes', text: 'Landing and relay programs for your Linux servers. One command to install, upgrades on their own.', link: 'About the nodes' },
      { key: 'apps', title: 'Apps', text: 'iPhone, iPad, Mac, Windows, Linux, Android and OpenWrt routers. Customers sign in and connect.', link: 'About the apps' },
    ],
  },
  customers: {
    eyebrow: 'Customer site',
    heading: 'A site your customers sign in to',
    text: 'Sign-up, plans and checkout, then a user centre with their subscriptions, usage, orders, wallet, referrals and tickets, on your domain and in their language.',
    points: ['Subscription, data left and expiry at a glance', 'One-click import to every common client', 'Orders, balance, points and referrals', 'Tickets and your help centre'],
  },
  nodes: {
    eyebrow: 'Nodes',
    heading: 'Add a server, copy one command',
    text: 'The command works once and for an hour. The node checks its download, starts, reports to the panel and keeps itself on the version you choose.',
    points: ['Landing nodes serve customers; relay nodes carry traffic the way you choose', 'Linux on x86-64 or ARM64, systemd or OpenRC', 'Usage, online devices and load back in the panel', 'Released under GPL-3.0 with full source'],
    more: 'How the nodes work',
  },
  cta: 'Contact sales',
  apps: 'Download the apps',
  regions: { hk: 'Hong Kong', jp: 'Japan', sg: 'Singapore', us: 'United States' },
  steps: {
    eyebrow: 'Getting started',
    heading: 'Live in three steps',
    items: [
      { title: 'Tell us about your service', text: 'We set up your panel on your own domains, usually within a day.' },
      { title: 'Set plans and payments', text: 'Publish plans, connect a payment channel and choose how customers sign in.' },
      { title: 'Add servers and open', text: 'Run one command on each server and the nodes are serving your customers.' },
    ],
  },
  features: {
    eyebrow: 'Why OpenWeir',
    heading: 'Everything the service needs',
    items: [
      { icon: 'panel', title: 'A panel we run for you', text: 'Admin console, customer site and subscription addresses on your domains. Nothing to deploy or upgrade.' },
      { icon: 'node', title: 'Nodes that look after themselves', text: 'Landing and relay nodes install with one command, report usage and upgrade themselves.' },
      { icon: 'device', title: 'Apps on every platform', text: 'iPhone, iPad, Mac, Windows, Linux, Android and OpenWrt routers. Customers sign in and are connected.' },
      { icon: 'route', title: 'Every client works', text: 'Subscriptions for Clash and mihomo, sing-box, Surge, Loon, Quantumult X and Shadowrocket.' },
      { icon: 'card', title: 'Payments and renewals', text: 'Stripe, EPay, Cryptomus and GMPay, codes, trials, levels and referrals.' },
      { icon: 'chat', title: 'Support built in', text: 'Tickets, announcements by email and Telegram, help centre and site policies.' },
    ],
  },
  panel: {
    eyebrow: 'The panel',
    heading: 'Your whole business on one screen',
    text: 'What needs you today, servers that went offline, and how sales are going, the moment you sign in.',
    points: ['Users, subscriptions, orders and funds', 'Plans, codes, levels and referrals', 'Landing and relay servers, protocols and outbound routing', 'Ten languages, with machine translation'],
    more: 'Everything in the panel',
  },
  platforms: {
    eyebrow: 'Apps',
    heading: 'One subscription, every device',
    text: 'Your customers sign in to your service in the app, or once on the router for the whole home, and everything is set up for them.',
    more: 'All app features',
    names: { windows: 'Windows', macos: 'macOS', linux: 'Linux', ios: 'iPhone, iPad', android: 'Android', openwrt: 'OpenWrt' },
  },
  resources: {
    docs: 'Documentation',
    legal: 'Support and policies',
    all: 'View all',
    docItems: [
      { href: '/guide/getting-started/', label: 'Getting started with the apps' },
      { href: '/operate/getting-started/', label: 'Running your service on OpenWeir' },
      { href: '/operate/nodes/', label: 'Installing and upgrading nodes' },
    ],
    legalItems: [
      { href: '/support/', label: 'Contact support' },
      { href: '/privacy/', label: 'Privacy policy' },
      { href: '/terms/', label: 'Terms of use' },
    ],
  },
  faq: { eyebrow: 'FAQ', heading: 'Questions', text: 'Ask us anything before you decide.', more: 'Contact sales' },
  band: { heading: 'Start with a quote', text: 'Tell us about your service and we reply within one business day.', primary: 'Contact sales', secondary: 'See pricing' },
  shotAlt: {
    mac: 'The OpenWeir app on a Mac, connected, with the node list and the map',
    ios: 'The OpenWeir app on an iPhone, connected to Tokyo 03',
    admin: 'The admin console overview: things waiting for you, servers and this month’s business',
  },
};

type Home = typeof en;

const zh: Home = {
  title: ['用 OpenWeir', '运营你的代理服务'],
  lead: '给代理服务商的一整套托管服务：客户下单的面板、承载流量的节点，以及客户每台设备上的应用。',
  products: {
    eyebrow: '三个产品，一个授权',
    heading: '你和客户之间的一切',
    items: [
      { key: 'panel', title: '面板', text: '给你的管理端和给客户的用户端，用你的域名，由我们托管。', link: '了解面板' },
      { key: 'nodes', title: '节点', text: '跑在你 Linux 服务器上的落地和中转程序，一条命令安装，自己升级。', link: '了解节点' },
      { key: 'apps', title: '应用', text: 'iPhone、iPad、Mac、Windows、Linux、Android 和 OpenWrt 路由器，客户登录就能连接。', link: '了解应用' },
    ],
  },
  customers: {
    eyebrow: '用户端',
    heading: '客户登录的网站',
    text: '注册、选购和结账，然后是用户中心：订阅、用量、订单、钱包、邀请和工单，用你的域名，按客户的语言显示。',
    points: ['订阅、剩余流量和到期一目了然', '一键导入到常见客户端', '订单、余额、积分和邀请返利', '工单和你的帮助中心'],
  },
  nodes: {
    eyebrow: '节点',
    heading: '添加服务器，复制一条命令',
    text: '命令只能用一次，一小时内有效。节点校验下载、启动、向面板上报，并保持在你选定的版本。',
    points: ['落地节点为客户服务，中转节点让流量走你选的出口', 'x86-64 或 ARM64 的 Linux，systemd 或 OpenRC', '用量、在线设备和负载都回到面板', '以 GPL-3.0 发布，附完整源码'],
    more: '节点怎么工作',
  },
  cta: '联系购买',
  apps: '下载应用',
  regions: { hk: '香港', jp: '日本', sg: '新加坡', us: '美国' },
  steps: {
    eyebrow: '开始使用',
    heading: '三步就能上线',
    items: [
      { title: '告诉我们你的服务', text: '我们用你自己的域名开好面板，通常一天内完成。' },
      { title: '设置套餐和收款', text: '发布套餐、接好支付渠道，选择客户的登录方式。' },
      { title: '添加服务器并开业', text: '每台服务器运行一条命令，节点就开始为客户服务。' },
    ],
  },
  features: {
    eyebrow: '为什么选择 OpenWeir',
    heading: '服务需要的都在这里',
    items: [
      { icon: 'panel', title: '面板由我们运行', text: '管理端、用户端和订阅地址都用你的域名，不用部署，也不用升级。' },
      { icon: 'node', title: '节点自己照看自己', text: '落地和中转节点一条命令装好，自动上报用量、自动升级。' },
      { icon: 'device', title: '全平台应用', text: 'iPhone、iPad、Mac、Windows、Linux、Android 和 OpenWrt 路由器，客户登录就能连上。' },
      { icon: 'route', title: '常见客户端都能用', text: '为 Clash 和 mihomo、sing-box、Surge、Loon、Quantumult X、Shadowrocket 输出订阅。' },
      { icon: 'card', title: '收款与续费', text: 'Stripe、易支付、Cryptomus 和 GMPay，券码、试用、会员等级和邀请返佣。' },
      { icon: 'chat', title: '自带客服', text: '工单，邮件和 Telegram 公告，帮助中心和站点政策。' },
    ],
  },
  panel: {
    eyebrow: '面板',
    heading: '整个生意，一屏看清',
    text: '一登录就看到今天要处理的事、离线的服务器和经营概况。',
    points: ['用户、订阅、订单和资金', '套餐、券码、会员等级和邀请返佣', '落地与中转主机、入站协议和出站路由', '十种语言，支持机器翻译'],
    more: '面板的全部功能',
  },
  platforms: {
    eyebrow: '应用',
    heading: '一个订阅，所有设备',
    text: '客户在应用里登录你的服务，或在路由器上登录一次让全家都用上，其余的都替他们配好。',
    more: '应用的全部功能',
    names: { windows: 'Windows', macos: 'macOS', linux: 'Linux', ios: 'iPhone、iPad', android: 'Android', openwrt: 'OpenWrt' },
  },
  resources: {
    docs: '文档中心',
    legal: '支持与政策',
    all: '查看全部',
    docItems: [
      { href: '/guide/getting-started/', label: '应用快速上手' },
      { href: '/operate/getting-started/', label: '在 OpenWeir 上运营你的服务' },
      { href: '/operate/nodes/', label: '安装和升级节点' },
    ],
    legalItems: [
      { href: '/support/', label: '联系支持' },
      { href: '/privacy/', label: '隐私政策' },
      { href: '/terms/', label: '使用条款' },
    ],
  },
  faq: { eyebrow: '常见问题', heading: '常见问题', text: '决定之前，有什么都可以问我们。', more: '联系购买' },
  band: { heading: '先要一份报价', text: '介绍一下你的服务，我们在一个工作日内回复。', primary: '联系购买', secondary: '查看价格' },
  shotAlt: {
    mac: 'Mac 上的 OpenWeir 应用：已连接，显示节点列表和地图',
    ios: 'iPhone 上的 OpenWeir 应用：已连接到东京 03',
    admin: '管理端概览：待处理事项、服务器和本月经营情况',
  },
};

export const home: Record<Lang, Home> = { 'en-US': en, 'zh-CN': zh };
