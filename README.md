# MARS PCrypto Generator

A sleek, enterprise cybersecurity-themed web application for generating **MARS-compatible
encrypted database passwords** using the official **PCrypto** algorithm (the in-house "Square"
block cipher in CBC mode).

The encryption runs **entirely in the browser** — no password, plaintext, or output ever leaves
your device. It is a faithful, bit-for-bit port of the reference [`pcrypto.py`](../pcrypto.py) and
the Java `PCrypto.encrypt(…)`.

> Example
> `encrypt("m@rs$oftpak1")` → `0000000c27a1982f470a3268d69c2a877e878626`

## Tech stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **TailwindCSS** for the dark-first, glassmorphism design system
- **Framer Motion** for enterprise-grade animations
- **Lucide** icons

## Features

- 🔐 Interactive generator with **live, on-input encryption** — output updates as you type
- 🎲 Cryptographically-secure random password generator (Web Crypto)
- 🧭 Animated "How it works" encryption pipeline
- 🔬 Interactive output-format explainer (length prefix vs ciphertext)
- 🧩 MARS integration guide (`application.yml` / `.properties` / CLI) with copy buttons
- ✅ Known-answer self-test (PASS/FAIL) against the canonical vector
- 📚 Collapsible technical documentation
- 🕘 Session-only generation history (never persisted)
- 🌑 Dark-only enterprise theme, keyboard shortcuts, responsive + reduced-motion aware

## Getting started

```bash
cd web
npm install
npm run dev          # http://localhost:3000
```

Build for production:

```bash
npm run build
npm run start
```

Verify the crypto port against the known-answer vector:

```bash
npm run test:crypto
# self-test: PASS
```

## Keyboard shortcuts

Encryption is **live** — the output updates on every keystroke. The remaining shortcuts:

| Shortcut            | Action               |
| ------------------- | -------------------- |
| `Ctrl/⌘ + K`        | Copy output          |
| `Esc`               | Reset                |

## Security notes

- Encryption is deterministic — same input + fixed key → same output every time.
- The PCrypto value protects the password **at rest** in config files; it does not protect access
  to the file itself. Store config in a secured repository or vault.
- If `CryptoConstants.ENCRYPTION_KEY` changes in the MARS Java code, the embedded round keys in
  [`lib/pcrypto.ts`](./lib/pcrypto.ts) must be regenerated to stay compatible.

## Project layout

```
web/
├── app/                 # Next.js App Router (layout, page, globals)
├── components/          # UI sections + reusable pieces (components/ui)
├── lib/
│   ├── pcrypto.ts       # The Square/CBC PCrypto port (core)
│   └── password.ts      # Strength heuristics + secure random
└── scripts/verify.mjs   # Standalone known-answer test
```
