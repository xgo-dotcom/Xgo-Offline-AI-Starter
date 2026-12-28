# Xgo Offline AI Starter

**Version:** v1000.0
**Suggested price:** US$19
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

## Testing

```sh
node test.js
```

No dependencies; uses only Node's built-in `fs` and `path`.

## Licence

All Rights Reserved. Copyright (c) Joel Garland / Xgo. See `LICENSE`.
