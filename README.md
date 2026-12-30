# Xgo Offline AI Starter

**Version:** v1000.0
**Suggested price:** A$20/month
**By:** Joel Garland / Xgo

A beginner-friendly, step-by-step guide to your first offline AI chat. Check your hardware, install Ollama from the official ollama.com site, download a Qwen3 model sized for your machine, chat with it, then prove it works with Wi-Fi switched off.

## What is inside

- **Hardware checker** — enter RAM, VRAM and free disk space; get a recommended Qwen3 size (0.6b / 1.7b / 4b / 8b / 14b / 32b) with matching copy-paste commands.
- **Install tabs** — Windows, Linux and Mac instructions. Every external link goes to the official ollama.com site only.
- **Copy-paste commands** — `ollama pull qwen3:<size>` and `ollama run qwen3:<size>` for every model size, with one-tap copy buttons.
- **First-chat test prompts** — six copyable prompts that each test something different.
- **Wi-Fi-off verification** — a step-by-step offline proof.
- **Troubleshooting** — model too big, slow replies, command not found, port 11434 already in use, stalled downloads.
- **Progress checklist** — saved locally in your browser (localStorage); nothing is sent anywhere.

## How to use

Open `index.html` in any modern browser. That is the whole app — a single file, no build step, no dependencies. It works offline once saved.

## Honest limits

- **No bundled model weights.** Models download from Ollama's library when you run `ollama pull`.
- **This page does not run AI itself.** It is a guide; Ollama on your machine does the work.
- **No network calls from the page.** The only links out are to official ollama.com pages, opened only when you tap them.
- **Small local models are not cloud models.** They can be wrong, do not know today's news, and cannot browse the web. In return: privacy, no per-message cost, and answers with no connection.
- **Sizing is a guide, not a guarantee.** Actual speed depends on your CPU/GPU. When in doubt, pick one size smaller.

Ollama and Qwen3 are third-party projects with their own licences and terms. This starter is an independent beginner guide, not affiliated with or endorsed by them. Always download software from the official site and check model licences for your intended use.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The complete single-file app (guide, checker, checklist) |
| `README.md` | This file |
| `LICENSE` | All Rights Reserved — Joel Garland / Xgo |
| `CODEOWNERS` | Code ownership |
| `CONTRIBUTING.md` | Ask-first, PR-only contribution rules |
| `BRANCH-PROTECTION.md` | Recommended branch protection settings |
| `CODE_OF_CONDUCT.md` | Community standards |
| `test.js` | Node test suite (80+ checks): `node test.js` |

Also included in this package: `.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `CHANGELOG.md` · `PRIVACY.md` · `SECURITY.md` · `SUPPORT.md` — support, privacy, security, licence and GitHub permission files where shown. Ask first / pull request only / only moelzy merges; never send passwords, card details or codes.

## Testing

```sh
node test.js
```

No dependencies; uses only Node's built-in `fs` and `path`.

## Licence

All Rights Reserved. Copyright (c) Joel Garland / Xgo. See `LICENSE`.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.



## Permission and merging

Ask first before using, copying or changing this package. Changes are pull-request only, need moelzy's approval, and only moelzy merges. All Rights Reserved — see LICENSE. This is an original Xgo demo/starter package with honest limits; it does not claim live services, real money handling or results it cannot prove. Buy/support via the Stripe link in the app where shown.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Offline AI Starter uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: This page does not run AI itself.
