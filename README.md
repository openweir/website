# openweir.org

English · [简体中文](README.zh-CN.md)

The OpenWeir website and documentation, built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build) and served by a Cloudflare Worker: static files, plus the download proxy under `/dl/`.

| Path | Contents |
| --- | --- |
| `src/pages/` | Product pages: home, panel, nodes, apps, pricing, download (`/` in English, `/zh-CN/` in Chinese) |
| `src/components/`, `src/layouts/`, `src/styles/site.css` | The product pages' layout and styles, following the Foundations brand layer in the design repo |
| `src/content/docs/` | Docs: app guide, operator docs, support, privacy policy, terms (`zh-CN/` for Chinese) |
| `src/i18n/` | Copy for the product pages in both languages; `download.ts` also lists the download files |
| `worker/index.ts` | The Worker: serves `/dl/` and hands every other path to the static files |
| `src/data/releases.json` | Snapshot of the GitHub releases and stars the site shows and serves; written by `scripts/release-data.mjs` |
| `public/shots/` | Screenshots rendered from the design boards and the OpenWrt repository |
| `docs/app-store.md` | What to enter in App Store Connect (not published) |

## Develop

```sh
mise install
bun install
bun run dev      # http://localhost:4321
bun run build    # static site in dist/, with link checks
npx wrangler dev # the built site with the Worker, http://localhost:8787
node scripts/release-data.mjs # refresh src/data/releases.json (GITHUB_TOKEN optional)
```

## Downloads

The download page links to `/dl/<repo>/latest/<file>`, which the Worker redirects to the newest release that has that file. What exists comes from `src/data/releases.json`, which the site is built with; the Worker never calls GitHub's API.

The `Release data` workflow refreshes that file every 15 minutes and commits it to `main` when a release or the star count changed, and that commit deploys the site. A new release is on the site within about 20 minutes, with no change here; while its files are still being uploaded, the previous release is offered. Run the workflow by hand (`gh workflow run release-data.yml`) to publish sooner. Edit `src/i18n/download.ts` only when file names, platforms or system requirements change.

| Path | Answer |
| --- | --- |
| `/dl/releases.json` | The latest release of each repository: version, date, files with sizes and SHA-256, stars |
| `/dl/<repo>/latest/<file>` | A redirect to the versioned path. `<file>` is the release file's name with the version taken out, e.g. `OpenWeir-macos-arm64.dmg` |
| `/dl/<repo>/<tag>/<file>` | The release file itself, from Cloudflare's cache (fetched from GitHub on the first request), with its name, size, SHA-256 ETag and Range requests. Releases older than the five in the snapshot redirect to GitHub |

Only the public release files of `openweir/app-native` and `openweir/openwrt` are served; any other path is a 404. Files over 500 MB are passed through from GitHub without caching.

## Deploy

Cloudflare Workers Builds deploys `main` to the `openweir-website` Worker (`npx wrangler deploy` reads `wrangler.jsonc`). Only `main` is built, and there is no preview environment: check changes locally with `npx wrangler dev`. The custom domains `openweir.org` and `www.openweir.org` are bound in the Cloudflare dashboard, not in this repository.

## Licence

The site's code is MIT; its text and screenshots are CC BY 4.0. See [LICENSE](LICENSE).
