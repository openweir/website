# openweir.org

English · [简体中文](README.zh-CN.md)

The OpenWeir website and documentation, built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build) and served as static files by a Cloudflare Worker.

| Path | Contents |
| --- | --- |
| `src/pages/` | Product pages: home, panel, nodes, apps, pricing (`/` in English, `/zh-CN/` in Chinese) |
| `src/components/`, `src/layouts/`, `src/styles/site.css` | The product pages' layout and styles, following the Foundations brand layer in the design repo |
| `src/content/docs/` | Docs: app guide, operator docs, support, privacy policy, terms, download (`zh-CN/` for Chinese) |
| `src/i18n/` | Copy for the product pages in both languages |
| `public/shots/` | Screenshots rendered from the design boards and the OpenWrt repository |
| `docs/app-store.md` | What to enter in App Store Connect (not published) |

## Develop

```sh
mise install
bun install
bun run dev      # http://localhost:4321
bun run build    # static site in dist/, with link checks
```

## Deploy

Cloudflare Workers Builds deploys `main` to the `openweir-website` Worker (`npx wrangler deploy` reads `wrangler.jsonc`). Only `main` is built; there are no preview deployments. The custom domains `openweir.org` and `www.openweir.org` are bound in the Cloudflare dashboard, not in this repository.

## Licence

The site's code is MIT; its text and screenshots are CC BY 4.0. See [LICENSE](LICENSE).
