---
title: Site and sign-in
description: Brand, addresses, languages, sign-in methods, captcha and notifications.
sidebar:
  order: 2
---

## Brand and home page

Settings → Site:

- **General**: name, time zone, description and keywords
- **Brand assets**: logo and share image
- **Display sections**: the blocks on your home page, such as features, steps, statistics, comparisons and contact, in the order you choose
- **Client downloads**: the apps your customers see on the download page

## Domains and addresses

Settings → Domains and addresses sets the customer site, admin console, subscription, server, payment-callback and Telegram addresses, the subscription path, and whether subscription links can be fetched by anyone with the link, only by signed-in apps, or both.

## Languages

Settings → Language & translation. Turn on any of ten languages: English, Simplified and Traditional Chinese, Japanese, Korean, German, French, Spanish, Italian and Portuguese. Business content is written once and translated by the AI provider you configure under Settings → AI providers; you can review every translation.

## Sign-in methods

Settings → Sign-in & security → Sign-in methods. Turn on and order the methods your customers can use:

- Email and password, or username
- Email code and magic link (need an email channel)
- Phone code (needs an SMS channel)
- Passkeys and two-factor authentication
- Telegram, Google, Apple, GitHub, Microsoft, Discord and many more social providers
- Any OpenID Connect provider

At least one method that works on its own must stay on.

## Captcha

Settings → Sign-in & security → Captcha. Choose Cloudflare Turnstile, Google reCAPTCHA or hCaptcha, then turn it on for each place it should appear: sign-up, sign-in, password reset, sending codes, magic links, guest tickets and code redemption.

## Notifications

Settings → Notifications:

- **Email channels**: SMTP, Resend, SendGrid, Mailgun, Amazon SES, Plunk, Mailtrap, Maileroo, Lettermint or JMAP; add more than one for failover
- **SMS channels**: Twilio, Vonage, Amazon SNS, Aliyun or Tencent Cloud
- **Telegram**: a bot for notifications, sign-in and support
- **Message templates** and **Email layout**: the wording and look of every message

Failed sends are listed under Logs → Jobs, where you can retry them.
