# App Store Connect

What to enter for the iOS and iPadOS app (`org.openweir.app`). Not published on the site.

## URLs

| Field | Value |
| --- | --- |
| Privacy Policy URL | https://openweir.org/privacy/ |
| Support URL | https://openweir.org/support/ |
| Marketing URL | https://openweir.org/ |

The app should link only to these three pages and /terms/, never to /pricing/ or the Telegram group.

## App Privacy

**Data Not Collected.** The developer does not receive any data from the app: there is no OpenWeir account, no analytics, no advertising, no crash reporting and no tracking.

Requests the app makes to third parties for its own features are described in the privacy policy. Two need a decision before submission:

- **freeipapi.com**: at launch and while disconnected, the app sends a request from the device to look up the approximate location of its IP address for the home map. Nothing is retained by the app; check freeipapi.com's terms, or remove the lookup, if you want to be certain the label stays "Data Not Collected".
- **Cloudflare WARP** registration is made directly from the device on iOS.

## Review notes (draft)

> OpenWeir is a network proxy client. It does not sell anything and has no account system of its own; users add a subscription from their provider (sign in to the provider, or paste a subscription link) and connect through the Network Extension.
>
> To test: open Subscriptions → Add → paste the link below, then tap Connect on the home screen and allow the VPN configuration.
>
> Test subscription: <paste the review subscription link here, only in App Store Connect>
>
> The test server is in <region>. Widgets, the Live Activity, the Control Center control and Shortcuts actions become available after the first connection.

Prepare a dedicated test subscription (one server, limited traffic) and disable it after review. Do not commit the link to this repository.
