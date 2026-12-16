# openweir.org

[English](README.md) · 简体中文

OpenWeir 的官网和文档，用 [Astro](https://astro.build) 和 [Starlight](https://starlight.astro.build) 构建，由 Cloudflare Worker 提供：静态文件，加上 `/dl/` 下的下载代理。

| 路径 | 内容 |
| --- | --- |
| `src/pages/` | 产品页：首页、面板、节点、应用、价格、下载（英文在 `/`，中文在 `/zh-CN/`） |
| `src/components/`、`src/layouts/`、`src/styles/site.css` | 产品页的布局和样式，遵循设计仓库里的「统一规范 · 品牌层」 |
| `src/content/docs/` | 文档：应用指南、运维文档、支持、隐私政策、使用条款（中文在 `zh-CN/`） |
| `src/i18n/` | 产品页的中英文文案；`download.ts` 还列出了下载文件 |
| `worker/index.ts` | Worker：处理 `/dl/`，其余路径交给静态文件 |
| `src/data/releases.json` | 站点展示和提供下载所用的 GitHub 发布与 Star 数快照，由 `scripts/release-data.mjs` 生成 |
| `public/shots/` | 从设计画板和 OpenWrt 仓库渲染的截图 |
| `docs/app-store.md` | App Store Connect 里要填的内容（不发布） |

## 开发

```sh
mise install
bun install
bun run dev      # http://localhost:4321
bun run build    # 生成 dist/ 静态站点并检查链接
npx wrangler dev # 带 Worker 运行构建好的站点，http://localhost:8787
node scripts/release-data.mjs # 更新 src/data/releases.json（GITHUB_TOKEN 可选）
```

## 下载

下载页链接到 `/dl/<repo>/latest/<file>`，Worker 把它重定向到含有该文件的最新版本。有哪些文件来自构建时的 `src/data/releases.json`，Worker 不调用 GitHub API。

`Release data` 工作流每 15 分钟更新一次这个文件，有新版本或 Star 数变化时提交到 `main`，这次提交会部署官网。新版本发布后约 20 分钟内出现在官网上，这里不用改；文件还在上传时，提供上一个版本。想更快上线，可以手动运行工作流（`gh workflow run release-data.yml`）。只有文件名、平台或系统要求变化时，才需要修改 `src/i18n/download.ts`。

| 路径 | 返回 |
| --- | --- |
| `/dl/releases.json` | 每个仓库的最新版本：版本号、日期、文件及其大小和 SHA-256、Star 数 |
| `/dl/<repo>/latest/<file>` | 重定向到带版本号的路径。`<file>` 是去掉版本号的发布文件名，比如 `OpenWeir-macos-arm64.dmg` |
| `/dl/<repo>/<tag>/<file>` | 发布文件本身，来自 Cloudflare 缓存（第一次请求时从 GitHub 取），带文件名、大小、SHA-256 ETag，支持 Range 请求。比快照里五个版本更早的版本重定向到 GitHub |

只提供 `openweir/app-native` 和 `openweir/openwrt` 的公开发布文件，其他路径一律 404。超过 500 MB 的文件直接从 GitHub 转发，不缓存。

## 部署

Cloudflare Workers Builds 把 `main` 部署到 Worker `openweir-website`（`npx wrangler deploy` 读取 `wrangler.jsonc`）。只构建 `main`，没有预览环境：改动在本地用 `npx wrangler dev` 检查。自定义域名 `openweir.org` 和 `www.openweir.org` 在 Cloudflare 控制台绑定，不写在仓库里。

## 许可

站点代码使用 MIT，文字和截图使用 CC BY 4.0，见 [LICENSE](LICENSE)。
