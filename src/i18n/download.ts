// The download page: which release files each platform offers, and the copy in both languages.
// File keys are release asset names without their version, as /dl/<repo>/latest/<key> serves them
// (OpenWeir-1.1.0-macos-arm64.dmg → OpenWeir-macos-arm64.dmg).

import type { Lang } from './site';

export const GITHUB = 'https://github.com/openweir';
export const APP_REPO = `${GITHUB}/app-native`;
export const ROUTER_REPO = `${GITHUB}/openwrt`;
/** The GitHub mark, 24×24. */
export const GITHUB_MARK = 'M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3';

export type PlatformId = 'macos' | 'windows' | 'linux' | 'android' | 'ios' | 'openwrt';

export interface File { key: string; format: string }
/** `abi` is the Android ABI a row's APK is built for, shown beside its format; `alt` is the row the
 *  featured download offers instead, by default the first other row. */
export interface Row { id: string; files: File[]; abi?: string; alt?: string }

/** Download rows per desktop and Android platform; ids match the detected system (os-arch). */
export const rows: Record<'macos' | 'windows' | 'linux' | 'android', Row[]> = {
  macos: [
    { id: 'macos-arm64', files: [{ key: 'OpenWeir-macos-arm64.dmg', format: 'DMG' }] },
    { id: 'macos-x64', files: [{ key: 'OpenWeir-macos-x64.dmg', format: 'DMG' }] },
  ],
  windows: [
    { id: 'windows-x64', files: [{ key: 'OpenWeir-windows-x64.msi', format: 'MSI' }] },
    { id: 'windows-arm64', files: [{ key: 'OpenWeir-windows-arm64.msi', format: 'MSI' }] },
  ],
  linux: [
    { id: 'linux-x64', files: [{ key: 'OpenWeir-linux-x64.deb', format: 'DEB' }, { key: 'OpenWeir-linux-x64.rpm', format: 'RPM' }] },
    { id: 'linux-arm64', files: [{ key: 'OpenWeir-linux-arm64.deb', format: 'DEB' }, { key: 'OpenWeir-linux-arm64.rpm', format: 'RPM' }] },
  ],
  android: [
    { id: 'android-arm64', abi: 'arm64-v8a', files: [{ key: 'OpenWeir-android-arm64-v8a.apk', format: 'APK' }], alt: 'android' },
    { id: 'android-arm', abi: 'armeabi-v7a', files: [{ key: 'OpenWeir-android-armeabi-v7a.apk', format: 'APK' }], alt: 'android' },
    { id: 'android-x64', abi: 'x86_64', files: [{ key: 'OpenWeir-android-x86_64.apk', format: 'APK' }], alt: 'android' },
    { id: 'android', files: [{ key: 'OpenWeir-android.apk', format: 'APK' }], alt: 'android-arm64' },
  ],
};

export function latest(repo: 'app-native' | 'openwrt', key: string) {
  return `/dl/${repo}/latest/${key}`;
}

const en = {
  title: 'Download OpenWeir',
  description: 'Free OpenWeir apps for Mac, Windows, Linux, Android, iPhone and iPad, and OpenWrt routers, downloaded straight from openweir.org.',
  h1: 'Download OpenWeir',
  lead: 'Free apps for Mac, Windows, Linux and Android, and for iPhone, iPad and OpenWrt routers. Sign in to your provider or add a subscription link to start.',
  pick: 'Choose your platform below.',
  seeAll: 'All platforms',
  forYou: 'For this device',
  downloadFor: (name: string) => `Download for ${name}`,
  alsoFor: (label: string) => `Download the ${label} version instead`,
  version: (v: string) => `Version ${v}`,
  released: 'Released',
  notes: 'Release notes',
  openSource: 'Open source on GitHub',
  star: 'Star',
  stars: (n: string) => `${n} stars`,
  platformsHeading: 'Every platform',
  platformsLead: 'Every file comes from the apps’ public GitHub releases and is delivered from openweir.org, so it downloads quickly wherever you are.',
  download: 'Download',
  unavailable: 'Not built yet',
  sha: 'SHA-256',
  copy: 'Copy',
  copied: 'Copied',
  names: { macos: 'Mac', windows: 'Windows', linux: 'Linux', android: 'Android', ios: 'iPhone and iPad', openwrt: 'OpenWrt routers' } satisfies Record<PlatformId, string>,
  short: { macos: 'Mac', windows: 'Windows', linux: 'Linux', android: 'Android', ios: 'iPhone', openwrt: 'OpenWrt' } satisfies Record<PlatformId, string>,
  rowLabel: {
    'macos-arm64': 'Apple silicon',
    'macos-x64': 'Intel',
    'windows-x64': 'x64',
    'windows-arm64': 'Arm64',
    'linux-x64': 'x64',
    'linux-arm64': 'Arm64',
    'android-arm64': 'Arm64',
    'android-arm': 'Arm32',
    'android-x64': 'x64',
    android: 'Universal',
  } as Record<string, string>,
  featuredLabel: {
    'macos-arm64': 'Mac with Apple silicon',
    'macos-x64': 'Mac with Intel',
    'windows-x64': 'Windows x64',
    'windows-arm64': 'Windows on Arm',
    'linux-x64': 'Linux x64',
    'linux-arm64': 'Linux Arm64',
    'android-arm64': 'Android Arm64',
    'android-arm': 'Android Arm32',
    'android-x64': 'Android x64',
    android: 'Android',
  } as Record<string, string>,
  requires: {
    macos: 'macOS 26 or later',
    windows: 'Windows 10 version 1809 or later',
    linux: 'GTK 4.14 and systemd, as in Ubuntu 24.04, Debian 13, Fedora 40 and later',
    android: 'Android 8.0 or later. Most phones take Arm64; if you are not sure, the universal APK installs on any of them.',
    ios: 'iOS and iPadOS 18 or later',
    openwrt: 'OpenWrt 23.05–24.10 (.ipk), or 25.12 and later (.apk)',
  } satisfies Record<PlatformId, string>,
  ios: {
    status: 'Coming soon to the App Store',
    text: 'The App Store link will appear here when the app is live.',
  },
  router: {
    release: 'OpenWrt release',
    releases: [
      { id: 'ipk', label: '23.05–24.10', ext: 'ipk' },
      { id: 'apk', label: '25.12 and later', ext: 'apk' },
    ],
    arch: 'Router architecture',
    generic: 'Generic',
    archHint: 'Find it with grep DISTRIB_ARCH /etc/openwrt_release',
    all: 'All packages on GitHub',
  },
  install: {
    heading: 'Install and check',
    lead: 'Each app updates itself after the first install: the desktop apps from inside the app, routers from LuCI.',
    steps: {
      macos: 'Open the DMG and drag OpenWeir to Applications, then open it from there. The first time you connect, allow its network extension in System Settings → General → Login Items & Extensions.',
      windows: 'Run the MSI. It installs OpenWeir for everyone on the computer, with a background service for the connection, so Windows asks for administrator permission.',
      linux: 'Install the .deb on Debian and Ubuntu, or the .rpm on Fedora:',
      android: 'Open the APK on your phone and allow your browser to install apps when Android asks.',
      openwrt: 'Download the package for your router’s architecture, then install it:',
      openwrtAfter: 'Open Services → OpenWeir in LuCI to set it up. Later versions install from LuCI with Check for updates.',
    },
    check: 'Check a download',
    checkText: 'Compare the file’s SHA-256 with the one shown next to its download. OpenWrt releases also come with a SHA256SUMS file.',
    checkCmds: { macos: 'Mac', windows: 'Windows (PowerShell)', linux: 'Linux' },
  },
  source: {
    heading: 'Open source',
    text: 'The apps for Mac, Windows, Linux and Android and the OpenWrt package are developed in the open under GPL-3.0. Read the code, follow the releases and report problems on GitHub.',
    app: 'Apps for Mac, Windows, Linux and Android',
    router: 'OpenWrt package',
    guide: 'Read the app guide',
  },
};

type Copy = typeof en;

const zh: Copy = {
  title: '下载 OpenWeir',
  description: '免费的 OpenWeir 应用，支持 Mac、Windows、Linux、Android、iPhone 和 iPad，以及 OpenWrt 路由器，直接从 openweir.org 下载。',
  h1: '下载 OpenWeir',
  lead: '免费应用，支持 Mac、Windows、Linux 和 Android，也支持 iPhone、iPad 和 OpenWrt 路由器。登录你的服务商，或添加订阅链接，就可以开始使用。',
  pick: '在下面选择你的平台。',
  seeAll: '全部平台',
  forYou: '适合这台设备',
  downloadFor: (name: string) => `下载 ${name} 版`,
  // A space only where Chinese meets Latin: 改为下载 Intel 版, 改为下载 Apple 芯片版
  alsoFor: (label: string) => `改为下载${/^[A-Za-z0-9]/.test(label) ? ' ' : ''}${label}${/[A-Za-z0-9]$/.test(label) ? ' ' : ''}版`,
  version: (v: string) => `版本 ${v}`,
  released: '发布于',
  notes: '更新说明',
  openSource: '在 GitHub 上开源',
  star: 'Star',
  stars: (n: string) => `${n} 个 Star`,
  platformsHeading: '全部平台',
  platformsLead: '所有文件都来自应用在 GitHub 上公开发布的版本，经 openweir.org 分发，在哪里下载都快。',
  download: '下载',
  unavailable: '尚未构建',
  sha: 'SHA-256',
  copy: '复制',
  copied: '已复制',
  names: { macos: 'Mac', windows: 'Windows', linux: 'Linux', android: 'Android', ios: 'iPhone 和 iPad', openwrt: 'OpenWrt 路由器' },
  short: { macos: 'Mac', windows: 'Windows', linux: 'Linux', android: 'Android', ios: 'iPhone', openwrt: 'OpenWrt' },
  rowLabel: {
    'macos-arm64': 'Apple 芯片',
    'macos-x64': 'Intel',
    'windows-x64': 'x64',
    'windows-arm64': 'Arm64',
    'linux-x64': 'x64',
    'linux-arm64': 'Arm64',
    'android-arm64': 'Arm64',
    'android-arm': 'Arm32',
    'android-x64': 'x64',
    android: '通用',
  },
  featuredLabel: {
    'macos-arm64': '搭载 Apple 芯片的 Mac',
    'macos-x64': '搭载 Intel 处理器的 Mac',
    'windows-x64': 'Windows x64',
    'windows-arm64': 'Windows Arm 版',
    'linux-x64': 'Linux x64',
    'linux-arm64': 'Linux Arm64',
    'android-arm64': 'Android Arm64',
    'android-arm': 'Android Arm32',
    'android-x64': 'Android x64',
    android: 'Android',
  },
  requires: {
    macos: 'macOS 26 或更高',
    windows: 'Windows 10 1809 或更高',
    linux: '需要 GTK 4.14 和 systemd，例如 Ubuntu 24.04、Debian 13、Fedora 40 及更新版本',
    android: 'Android 8.0 或更高。大多数手机用 Arm64；拿不准就下载通用版，哪种设备都能装。',
    ios: 'iOS 和 iPadOS 18 或更高',
    openwrt: 'OpenWrt 23.05–24.10（.ipk），或 25.12 及更高（.apk）',
  },
  ios: {
    status: 'App Store 即将上架',
    text: '应用上架后，这里会给出 App Store 链接。',
  },
  router: {
    release: 'OpenWrt 版本',
    releases: [
      { id: 'ipk', label: '23.05–24.10', ext: 'ipk' },
      { id: 'apk', label: '25.12 及更高', ext: 'apk' },
    ],
    arch: '路由器架构',
    generic: '通用',
    archHint: '用 grep DISTRIB_ARCH /etc/openwrt_release 查看',
    all: '在 GitHub 上查看全部安装包',
  },
  install: {
    heading: '安装与校验',
    lead: '首次安装之后，应用会自己更新：桌面端在应用里更新，路由器在 LuCI 里更新。',
    steps: {
      macos: '打开 DMG，把 OpenWeir 拖到“应用程序”，再从那里打开。第一次连接时，在“系统设置 → 通用 → 登录项与扩展”里允许它的网络扩展。',
      windows: '运行 MSI。它为这台电脑的所有用户安装 OpenWeir，并装一个负责连接的后台服务，所以 Windows 会请求管理员权限。',
      linux: 'Debian 和 Ubuntu 装 .deb，Fedora 装 .rpm：',
      android: '在手机上打开 APK；Android 询问时，允许浏览器安装应用。',
      openwrt: '按路由器的架构下载安装包，然后安装：',
      openwrtAfter: '在 LuCI 里打开 服务 → OpenWeir 完成设置。之后的新版本在 LuCI 里用 检查更新 安装。',
    },
    check: '校验下载',
    checkText: '把文件的 SHA-256 和下载按钮旁给出的值对比。OpenWrt 的每个版本还附带 SHA256SUMS 文件。',
    checkCmds: { macos: 'Mac', windows: 'Windows（PowerShell）', linux: 'Linux' },
  },
  source: {
    heading: '开源',
    text: 'Mac、Windows、Linux、Android 应用和 OpenWrt 插件都按 GPL-3.0 公开开发。可以在 GitHub 上阅读代码、关注新版本、反馈问题。',
    app: 'Mac、Windows、Linux 和 Android 应用',
    router: 'OpenWrt 插件',
    guide: '阅读应用指南',
  },
};

export const copy: Record<Lang, Copy> = { 'en-US': en, 'zh-CN': zh };
export type { Copy };
