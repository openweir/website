# openweir.org

[English](README.md) · 简体中文

OpenWeir 的官网和文档，用 [Astro](https://astro.build) 和 [Starlight](https://starlight.astro.build) 构建，由 Cloudflare Worker 以静态文件提供。

| 路径 | 内容 |
| --- | --- |
| `src/pages/` | 产品页：首页、面板、节点、应用、价格（英文在 `/`，中文在 `/zh-CN/`） |
| `src/components/`、`src/layouts/`、`src/styles/site.css` | 产品页的布局和样式，遵循设计仓库里的「统一规范 · 品牌层」 |
| `src/content/docs/` | 文档：应用指南、运维文档、支持、隐私政策、使用条款、下载（中文在 `zh-CN/`） |
| `src/i18n/` | 产品页的中英文文案 |
| `public/shots/` | 从设计画板和 OpenWrt 仓库渲染的截图 |
| `docs/app-store.md` | App Store Connect 里要填的内容（不发布） |

## 开发

```sh
mise install
bun install
bun run dev      # http://localhost:4321
bun run build    # 生成 dist/ 静态站点并检查链接
```

## 部署

Cloudflare Workers Builds 把 `main` 部署到 Worker `openweir-website`（`npx wrangler deploy` 读取 `wrangler.jsonc`）。只构建 `main`，没有预览部署。自定义域名 `openweir.org` 和 `www.openweir.org` 在 Cloudflare 控制台绑定，不写在仓库里。

## 许可

站点代码使用 MIT，文字和截图使用 CC BY 4.0，见 [LICENSE](LICENSE)。
