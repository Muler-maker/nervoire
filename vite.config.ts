import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/*
  Brand fonts: Clash Display 500 and Satoshi 400/500/700, from Fontshare (see docs/FONTS.md).
  The font files are never committed to Git. VITE_FONT_SOURCE chooses how a build loads them:
    fontshare (default) — Fontshare's own hosted stylesheet; no font files in the repository or the build.
    self                — files placed locally in public/fonts/ (git-ignored), served with the site.
    none                — no brand faces; the bundled Familjen Grotesk / Figtree fallbacks only.
*/
declare const process: { env: Record<string, string | undefined> }; // Node global; avoids adding @types/node
const FONT_SOURCE = process.env.VITE_FONT_SOURCE ?? 'fontshare';
const FONTSHARE_CSS = 'https://api.fontshare.com/v2/css?f[]=clash-display@500&f[]=satoshi@400,500,700&display=swap';
const FACES: [family: string, file: string, weight: number][] = [
  ['Clash Display', 'ClashDisplay-Medium.woff2', 500],
  ['Satoshi', 'Satoshi-Regular.woff2', 400],
  ['Satoshi', 'Satoshi-Medium.woff2', 500],
  ['Satoshi', 'Satoshi-Bold.woff2', 700],
];

function brandFonts(): Plugin {
  return {
    name: 'nervoire-brand-fonts',
    async buildStart() {
      if (FONT_SOURCE !== 'self') return;
      const fsModule = 'node:fs';
      const { existsSync } = await import(fsModule);
      const missing = FACES.map((f) => f[1]).filter((f) => !existsSync(new URL(`./public/fonts/${f}`, import.meta.url)));
      if (missing.length) this.warn(`VITE_FONT_SOURCE=self but public/fonts is missing: ${missing.join(', ')}. The fallbacks will show.`);
    },
    transformIndexHtml() {
      if (FONT_SOURCE === 'fontshare') {
        return [
          { tag: 'link', attrs: { rel: 'preconnect', href: 'https://api.fontshare.com' }, injectTo: 'head' },
          { tag: 'link', attrs: { rel: 'preconnect', href: 'https://cdn.fontshare.com', crossorigin: '' }, injectTo: 'head' },
          { tag: 'link', attrs: { rel: 'stylesheet', href: FONTSHARE_CSS }, injectTo: 'head' },
        ];
      }
      if (FONT_SOURCE === 'self') {
        const css = FACES.map(([family, file, weight]) =>
          `@font-face{font-family:'${family}';src:url('fonts/${file}') format('woff2');font-weight:${weight};font-style:normal;font-display:swap}`).join('');
        return [
          ...FACES.map(([, file]) => ({ tag: 'link', attrs: { rel: 'preload', href: `fonts/${file}`, as: 'font', type: 'font/woff2', crossorigin: '' }, injectTo: 'head' as const })),
          { tag: 'style', children: css, injectTo: 'head' },
        ];
      }
      return [];
    },
  };
}

export default defineConfig({ plugins: [react(), brandFonts()], base: './', server: { host: true, port: 5173 } });
