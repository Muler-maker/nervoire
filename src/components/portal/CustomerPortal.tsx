import { useEffect, useReducer, useRef, useState } from 'react';
import { Icon } from './icons';
import { Documents, NewOrder, Orders, Overview, Requests } from './screens';
import { initialState, reducer, type Screen } from './state';
import './portal.css';

/*
 * Transformation 03 — an interactive Customer Portal for Northgate Clinic.
 * Fully client-side and self-contained: no accounts, no network, no storage. Nothing a visitor does here
 * leaves the page or changes the canonical business data.
 */

const NAV: { key: Screen; label: string; short: string }[] = [
  { key: 'overview', label: 'Overview', short: 'Overview' },
  { key: 'orders', label: 'My orders', short: 'Orders' },
  { key: 'new', label: 'New order', short: 'New order' },
  { key: 'documents', label: 'Documents', short: 'Documents' },
  { key: 'requests', label: 'Requests', short: 'Requests' },
];

// The cue plays at most once per page visit, even if the portal remounts or the demo is reset.
let cueSpent = false;

export function CustomerPortal() {
  const [s, d] = useReducer(reducer, initialState);
  const [engaged, setEngaged] = useState(false);
  // A quiet cue on the active Overview tab, showing where navigation lives: three finite pulses once the tab
  // is fully in view, then it settles. It stops on the first meaningful interaction and never restarts.
  // Under reduced motion the tab carries a steady accent instead, until the first interaction.
  const [hint, setHint] = useState<'waiting' | 'on' | 'static' | 'done'>(() => (cueSpent ? 'done' : 'waiting'));
  const portal = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLDivElement>(null);

  // After a navigation, move keyboard focus to the new screen's heading without jumping the page.
  useEffect(() => {
    if (s.focusKey === 0) return;
    (main.current?.querySelector('[data-focus-target]') as HTMLElement | null)?.focus({ preventScroll: true });
  }, [s.focusKey, s.screen, s.order]);

  useEffect(() => {
    // Watch the "View order" button itself, and wait until it is fully on screen and clear of the bottom edge,
    // so the cue plays where the visitor is actually looking rather than while they are still scrolling.
    const el = portal.current?.querySelector('.cp-nav li:first-child button');
    if (!el || typeof IntersectionObserver === 'undefined' || cueSpent) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { cueSpent = true; setHint((h) => (h === 'waiting' ? (reduce ? 'static' : 'on') : h)); io.disconnect(); }
    }, { threshold: 1, rootMargin: '0px 0px -15% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const hintClass = engaged ? '' : hint === 'on' ? ' is-hint' : hint === 'static' ? ' is-hint-static' : '';

  // On phones the screens differ in height: after switching, bring the new screen's top back into view
  // (just below the sticky tab bar) if the visitor had scrolled past it, without leaving the portal.
  useEffect(() => {
    if (s.focusKey === 0 || !main.current || !portal.current) return;
    const top = main.current.getBoundingClientRect().top;
    const bar = (portal.current.querySelector('.cp-side') as HTMLElement).getBoundingClientRect();
    const sticky = getComputedStyle(portal.current.querySelector('.cp-side')!).position === 'sticky';
    if (sticky && top < bar.height) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollBy({ top: top - bar.height - 4, behavior: reduce ? 'auto' : 'smooth' });
    }
  }, [s.focusKey]);

  const Screen = { overview: Overview, orders: Orders, new: NewOrder, documents: Documents, requests: Requests }[s.screen];

  return (
    <div className="t3">
      <p className="t3-invite"><i className="t3-dot" aria-hidden="true" />Step into your customer’s shoes.</p>

      <div
        className="cp"
        ref={portal}
        role="region"
        aria-label="Customer Portal demonstration for Northgate Clinic"
        onClickCapture={() => setEngaged(true)}
        onKeyDownCapture={(e) => { if (e.key !== 'Tab') setEngaged(true); }}
        onInput={() => setEngaged(true)}
      >
        <aside className="cp-side">
          <p className="cp-brand"><i aria-hidden="true" />Customer Portal</p>
          <nav className="cp-nav" aria-label="Customer Portal">
            <ul>
              {NAV.map((n) => (
                <li key={n.key}>
                  <button type="button" className={n.key === 'overview' ? hintClass.trim() || undefined : undefined} onAnimationEnd={(e) => { if (e.animationName === 'cp-hint') setHint('done'); }} aria-current={s.screen === n.key ? 'page' : undefined} onClick={() => d({ type: 'go', screen: n.key, ...(n.key === 'orders' ? { order: null } : {}) })}>
                    {Icon[n.key]()}<span className="cp-nav-long">{n.label}</span><span className="cp-nav-short">{n.short}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="cp-me">
            <span className="cp-av" aria-hidden="true">EF</span>
            <p><b>Elena Fischer</b><span>Northgate Clinic</span></p>
          </div>
          <button type="button" className="cp-reset" onClick={() => d({ type: 'reset' })}>Reset demo</button>
        </aside>
        <div className="cp-main" ref={main}>
          <div className="cp-main-in" key={`${s.screen}-${s.order ?? ''}-${s.draft.stage}`}>
            <Screen s={s} d={d} />
          </div>
        </div>
      </div>
      <p className="t1-note">Illustrative scenario · Synthetic data</p>
    </div>
  );
}
