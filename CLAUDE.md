# openweir.org

Static site with one Worker (`worker/index.ts`): every page is fixed content in this repository; the Worker only serves `/dl/`, a cached proxy for the public GitHub release files of openweir/app-native and openweir/openwrt. Versions, sizes, SHA-256 and stars come from `src/data/releases.json`, which the `Release data` workflow refreshes and commits; neither the Worker nor the pages call GitHub's API. Keep that whitelist to public repositories. There is no preview environment: `main` is the live site. Product pages are Astro pages in `src/pages` (copy in `src/i18n`); docs are Starlight Markdown in `src/content/docs`. English is the default (`/`), Chinese is under `/zh-CN/`; every page exists in both.

Rules:
- Follow the Foundations brand layer in the design repo (`design/foundations/Foundations.dc.html`): Kumo tokens, light and dark following the system, brand blue #365FF5, weights 400/500/600 (700 only for large headings), cards 12px, buttons 8px, line icons. Gradients, glow and the world map only on the home hero and closing card.
- Screenshots in `public/shots` are rendered from the latest design boards (clients/MacDark, MacLightSheet, iOSHomeDark, iOSLightSheet; app/Admin-overview2, Admin-host-overview-new, Admin-host-overview-ok) and the OpenWrt repo's screenshots. Do not draw mock interfaces.
- Never name the signing company and never link to private repositories.
- Use the Foundations terms: modes Smart / Global / Direct (智能 / 全局 / 直连); no 翻墙, 科学上网, 线路 or 机场 in copy (admin menu names are quoted as they are).
- The privacy policy must match what the apps actually send and store; check the code before changing it, and update it when the apps change.
- The apps must link only to /support/, /privacy/ and /terms/, never to /pricing/ (App Store guideline 3.1).
