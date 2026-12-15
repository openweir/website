# Screenshots

`public/shots/` holds screens rendered from the design boards (the `design` repository) and the OpenWrt repository. They are images, not drawings: when a board changes, render it again.

| File | Board | Crop (board pixels, before 2× scale) |
| --- | --- | --- |
| `mac-{dark,light}-*` | `clients/MacDark`, `clients/MacLightSheet` | first frame, 1080 × 700 |
| `ios-{dark,light}-*` | `clients/iOSHomeDark`, `clients/iOSLightSheet` | first frame, 390 × 844 |
| `admin-overview-*` | `app/Admin-overview2` | 1440 × 1016 from the top |
| `admin-install-*` | `app/Admin-host-overview-new` | 1440 × 620 |
| `admin-host-dark-*` | `app/Admin-host-overview-ok` | 1440 × 720 |
| `user-center-*` | `app/User-shell` | 1440 × 1200 |
| `router-home-*` | `openwrt/docs/screenshots/{en,zh}/home.jpg` | resized to 1600 wide |

## How they are made

1. Serve a folder that links the design repository's `_runtime`, `assets`, `app` and `clients` folders, so the boards load their components.
2. Render each board with headless Chrome at `--force-device-scale-factor=2` and a `--virtual-time-budget` of 30 s, then crop with `sharp` and save as WebP.
3. The boards are drawn in Chinese. For the `-en` versions, copy the board and add `<script src="/translate.js" data-map="client|admin"></script>` before `</body>`. It replaces each Chinese string after render:
   - `maps.json` (generated, not kept here) pairs the products' own catalogs: `admin-web/src/i18n/messages/{zh-CN,en-US}.json` for the admin and customer sites (`admin`), and app-native's `crates/i18n/{zh,en}.ftl` plus the `zh`/`en` tables in `app/shared` for the apps (`client`);
   - `extra.json` holds sample data and strings the catalogs do not have, and patterns for counts and dates.
   The script leaves a hidden `#missing` list in the page; render with `--dump-dom` to check it is empty for the area you crop.
