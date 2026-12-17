# Nervoire — brand fonts

Brandbook v1.0 typefaces: **Clash Display Medium 500** (editorial display) and **Satoshi Regular 400, Medium 500, Bold 700** (body, interface, labels, controls). Both are published by the Indian Type Foundry on [Fontshare](https://www.fontshare.com) — [Clash Display](https://www.fontshare.com/fonts/clash-display), [Satoshi](https://www.fontshare.com/fonts/satoshi).

## Rules

- Font binaries are **never committed** to this repository (it may be public). `public/fonts/*.woff2|woff|ttf|otf|zip` is git-ignored.
- Use only a loading method allowed by the current Fontshare licence terms. Re-check the terms on Fontshare before any production release (Brandbook 06D lists licensing as an open acceptance gate).
- Fallbacks (Familjen Grotesk 500 and Figtree 400/500/700, bundled via @fontsource) are a controlled fallback, not a visual approval.

## How the site loads them

The build decides, through `VITE_FONT_SOURCE` (see `vite.config.ts`):

| Value | What the built page does | Use for |
|---|---|---|
| `fontshare` (default) | Links Fontshare's hosted stylesheet (`api.fontshare.com`, files from `cdn.fontshare.com`). No font files in the repository or the build output. | **Production.** The licensing-compliant default: fonts are served by Fontshare itself. |
| `self` | Injects `@font-face` rules for `fonts/*.woff2` and preloads them; the files must be in `public/fonts/`. | Local work, offline previews, or a deployment that self-hosts the files if the Fontshare terms allow it. The files are copied into `dist/` at build time only. |
| `none` | No brand faces; fallbacks only. | Diagnostics. |

### Production deployment

1. Build with the default: `npm run build` (equivalent to `VITE_FONT_SOURCE=fontshare npm run build`).
2. If the host sets a Content Security Policy, allow `style-src https://api.fontshare.com` and `font-src https://cdn.fontshare.com`.
3. Verify in a real browser: DevTools → Network shows the four faces loading, and Computed → Rendered Fonts shows Clash Display / Satoshi (not Familjen Grotesk / Figtree).

### Local installation (self-hosted)

1. Download Clash Display and Satoshi from Fontshare (the family zip includes WOFF2 under `Fonts/WEB/fonts/`).
2. Copy and rename into `public/fonts/`: `ClashDisplay-Medium.woff2`, `Satoshi-Regular.woff2`, `Satoshi-Medium.woff2`, `Satoshi-Bold.woff2`.
3. Run `VITE_FONT_SOURCE=self npm run dev` (or `… npm run build`). The build warns if any file is missing.
4. Confirm `git status` does not list the font files.

### Private preview (claude.ai artifact)

The preview's security policy blocks Fontshare, so it can only show the real faces when a `self` build is uploaded with the four files as the artifact's own (private) files. It is never shared publicly without that being re-checked against the licence.

## Status

- Loading mechanism: implemented (this document, `vite.config.ts`).
- Actual faces: **not yet verified in a browser** — the build environment could not reach Fontshare. Mobile typography is to be reassessed once the real faces render.
