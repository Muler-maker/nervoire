import { useCallback, useRef } from 'react';
import { ScatteredToStructured, type FilmGeometry, type ScatteredToStructuredProps } from './ScatteredToStructured';
import './Hero.css';
import headerLogo from '../../assets/nervoire-header.svg';
import fullLogo from '../../assets/nervoire-full.svg';

type Action = { label: string; href: string };
type Logo = { src: string; alt: string; width: number; height: number };

export type HeroProps = {
  /** The brand logo. Pass null to fall back to the text wordmark. */
  logo?: Logo | null;
  /** 'header': compact logo with the slogan set as live text beneath it. 'full': the full lockup artwork, slogan included. */
  lockup?: 'header' | 'full';
  /** Text wordmark, used when there is no logo. */
  wordmark?: string;
  /** Brand line set under the logo. Pass an empty string to hide it. */
  slogan?: string;
  headline?: [string, string];
  lede?: string;
  primary?: Action;
  secondary?: Action;
  animation?: ScatteredToStructuredProps;
};

export function Hero({
  logo,
  lockup = 'full',
  wordmark = 'Wordmark',
  slogan = 'From signals to action.',
  headline = ['Business is complex enough.', 'The way you work shouldn’t be.'],
  lede = 'Nervoire designs and builds tailored digital products that connect your business, simplify your operations and put intelligence to work.',
  primary = { label: 'Discuss your challenge', href: '#contact' },
  secondary = { label: 'Explore what’s possible', href: '#whats-possible' },
  animation,
}: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const brand: Logo | null = logo === null ? null : logo ?? (lockup === 'full'
    ? { src: fullLogo, alt: 'Nervoire, from signals to action', width: 1700, height: 320 }
    : { src: headerLogo, alt: 'Nervoire', width: 1700, height: 290 });
  const showSlogan = !!slogan && !(brand && lockup === 'full' && !logo);

  // Continue the film's drafting grid across the hero, cell for cell.
  const onGeometry = useCallback(({ view, scale, crop, mobile }: FilmGeometry) => {
    const hero = heroRef.current;
    if (!hero) return;
    if (mobile) return; // phones use a fixed, finer grid: the film camera moves there
    const h = hero.getBoundingClientRect(), v = view.getBoundingClientRect();
    const g = 80 * scale;
    const ox = v.left - h.left - crop.x * scale, oy = v.top - h.top - crop.y * scale;
    const mod = (a: number) => ((a % g) + g) % g;
    hero.style.setProperty('--g', `${g.toFixed(3)}px`);
    hero.style.setProperty('--gx', `${mod(ox).toFixed(2)}px`);
    hero.style.setProperty('--gy', `${mod(oy).toFixed(2)}px`);
  }, []);

  return (
    <section className="hero" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero-inner">
        <header className={`hero-bar hero-bar--${lockup}`}>
          <a className="hero-wordmark" href="/" aria-label={`${brand ? brand.alt : wordmark}, home`}>
            {brand ? <img className="hero-logo" src={brand.src} alt="" width={brand.width} height={brand.height} decoding="async" /> : wordmark}
          </a>
          {showSlogan && <p className="hero-slogan">{slogan}</p>}
        </header>
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title" className="hero-title">
              <span>{headline[0]}</span> <span>{headline[1]}</span>
            </h1>
            <p className="hero-lede">{lede}</p>
            <div className="hero-actions">
              <a className="hero-cta" href={primary.href}>
                <span>{primary.label}</span>
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
                  <path d="M3 9h11M10 4.5 14.5 9 10 13.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a className="hero-link" href={secondary.href}>{secondary.label}</a>
            </div>
          </div>
          <div className="hero-visual">
            <ScatteredToStructured {...animation} onGeometry={onGeometry} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
