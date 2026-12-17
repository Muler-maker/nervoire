# Nervoire — brand fonts

Brandbook v1.0 typefaces: **Clash Display Medium 500** (editorial display) and **Satoshi Regular 400, Medium 500, Bold 700** (body, interface, labels, controls). Both are published by the Indian Type Foundry on [Fontshare](https://www.fontshare.com) — [Clash Display](https://www.fontshare.com/fonts/clash-display), [Satoshi](https://www.fontshare.com/fonts/satoshi).

## Licence (ITF Free Font License — texts in `docs/font-licenses/`)

Reviewed 2026-12-17 from the licence files supplied with the fonts. In summary (the licence text governs):

- Use on our own websites is permitted, including **self-hosting** with CSS `@font-face`; the licence recommends self-hosting. The Fontshare API is optional.
- **Not permitted:** redistributing the files (explicitly including repositories and publicly accessible servers offering them for download), making them available to third parties as a selectable font, or **modifying** them — including subsetting, format conversion or renaming font metadata. Use the WOFF2 files exactly as supplied.
- Fontshare does not guarantee the API's availability, which favours self-hosting for production.

## Rules

- Font binaries are **never committed** to this repository (it may be public). `public/fonts/*.woff2|woff|ttf|otf|zip` is git-ignored.
- Never subset, convert or rename the font files; use them as supplied.
- Re-check the licence on Fontshare before any production release (Brandbook 06D lists licensing as an open acceptance gate).
- Fallbacks (Familjen Grotesk 500 and Figtree 400/500/700, bundled via @fontsource) are a controlled fallback, not a visual approval.

## How the site loads them

The build decides, through `VITE_FONT_SOURCE` (see `vite.config.ts`):

| Value | What the built page does | Use for |
|---|---|---|
| `fontshare` (default) | Links Fontshare's hosted stylesheet (`api.fontshare.com`, files from `cdn.fontshare.com`). No font files in the repository or the build output. | Production when the build has no access to the files. Compliant; depends on Fontshare's API availability. |
| `self` | Injects `@font-face` rules for `fonts/*.woff2` and preloads them; the files must be in `public/fonts/`. | Local work, the private preview, and **recommended for production**: the deployment supplies the files from private storage (not Git) before building. The files are copied into `dist/` at build time only. |
| `none` | No brand faces; fallbacks only. | Diagnostics. |

### Production deployment

Recommended — self-hosted: have the deployment pipeline copy the four WOFF2 files from private storage (for example the host's protected build files or a private bucket) into `public/fonts/`, then build with `VITE_FONT_SOURCE=self npm run build`. The served site then contains the fonts only for rendering our own pages, which the licence permits.

Alternative — Fontshare API: build with the default `npm run build`, then:

1. Nothing to copy; the page links Fontshare's stylesheet.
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

- Loading mechanism: implemented (`vite.config.ts`); both modes tested.
- Actual faces: **verified 2026-12-17** in Chromium with the supplied files (self-hosted build): Clash Display 500 and Satoshi 400/500/700 all load, rendered glyphs come from the brand faces (no fallback), no layout overflow at 360–1440 px.
- Open: verification in Safari and Firefox and on physical devices; reassessment of mobile headline size and display tracking by the team.
