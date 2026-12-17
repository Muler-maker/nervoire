# Nervoire — website hero

A reusable React hero section with the live "From scattered to structured" animation built in (no video file, no player).

## Run
    npm install
    npm run dev      # http://localhost:5173
    npm run build    # static build in dist/

## Use in your site
    import { Hero } from './components/hero/Hero';
    <Hero wordmark="Your name" primary={{ label: 'Discuss your challenge', href: '/contact' }} />

Props: `wordmark`, `headline` ([line1, line2]), `lede`, `primary`, `secondary`, and `animation`:
- `speed` — 1.45 (default) is the ~21 s hero cut; 1 is the ~30 s extended version.
- `autoPlay` — default true. Ignored when the visitor prefers reduced motion: the finished dashboard is shown still, with a Play control.
- `captions` / `grid` — the film's own stage captions and grid; off by default because the hero supplies the headline and a continuous grid.
- `crop`, `posterTime`, `label` (accessible description).

The animation pauses itself when scrolled out of view or when the tab is hidden, and loops cleanly through an empty porcelain frame.

## Brand fonts
Add the licensed Fontshare files to `public/fonts/` (names in public/fonts/README.md). Until then, the bundled Familjen Grotesk and Figtree stand in. The animation uses the same tokens, so it switches too.

## Files
- `src/components/hero/Hero.tsx`, `Hero.css` — the section.
- `src/components/hero/ScatteredToStructured.tsx` — the animation component (play/pause, replay, stage index).
- `src/components/hero/film/` — the film's scenes, styles and a small time-based runtime.
- `src/styles/tokens.css` — palette and type tokens.

## Brand assets
- `src/assets/nervoire-full.svg` — full lockup with slogan (used in the hero header by default, `lockup="full"`).
- `src/assets/nervoire-header.svg` — compact logo without slogan (`lockup="header"`, slogan then set as live text). Use this once a navigation bar is added.
- `public/favicon.svg`, `favicon-32.png`, `favicon-16.png`, `apple-touch-icon.png` — favicons.
- `public/og-nervoire.png` — social preview image. Set `og:image` in index.html to its absolute URL once the domain is known.
