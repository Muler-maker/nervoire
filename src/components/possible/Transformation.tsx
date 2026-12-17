import { useLayoutEffect, useRef, useState } from 'react';

/*
 * Same request. Less manual work.
 * Two complete states and one switch. Manual work shows the raw sources an employee has to read and
 * connect; Intelligent workflow shows the same request understood and acted on, with one decision left.
 * The switch runs a single shared-element transition: each source document travels to, and becomes,
 * the part of the workspace it turns into. Business values never pass through intermediate figures.
 * All data comes from docs/business-universe.
 */

type Mode = 'manual' | 'workflow';
const PAIRS = ['mail', 'sheet', 'route', 'chat', 'contract'] as const;
const DURATION = 1000;
const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)'; // brandbook editorial easing

const CAPTIONS: Record<Mode, string> = {
  manual: 'One request. Multiple manual tasks.',
  workflow: 'One request. One decision to make.',
};

function Check() {
  return <i className="t1-check" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 12 12"><path d="M2.5 6.3 5 8.8l4.5-5.3" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg></i>;
}
function Arrow({ left }: { left: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" style={{ transform: left ? 'scaleX(-1)' : undefined }}>
      <path d="M2 7h9.5M8 3.2 11.8 7 8 10.8" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ——— Manual work: five raw sources, nothing interpreted ——— */
function ManualWork() {
  return (
    <div className="t1-desk">
      {/* The anchor: the request itself */}
      <article className="t1-doc t1-mail" data-pair="mail">
        <p className="t1-app">Inbox</p>
        <div className="t1-mail-head">
          <span className="t1-av" aria-hidden="true">ML</span>
          <p><b>Mara Lindqvist</b><span>Westbrook Hospital</span></p>
          <time>09:42</time>
        </div>
        <p className="t1-subj">Delivery change for order MD-2048</p>
        <p className="t1-body">Hi team,<br />Could we move order MD-2048 to Friday?<br />It is the 40 infusion pumps we ordered.<br />Please deliver to our new surgical wing.</p>
      </article>
      {/* Four other places the team has to check by hand */}
      <div className="t1-srcs">
        <article className="t1-doc t1-sheet" data-pair="sheet">
          <p className="t1-app">Stock · today</p>
          <table className="t1-table t1-table--num">
            <thead><tr><th>SKU</th><th>In stock</th><th>Reserved</th><th>Available</th></tr></thead>
            <tbody><tr><td>IP-200</td><td>52</td><td>0</td><td>52</td></tr></tbody>
          </table>
        </article>
        <article className="t1-doc t1-route" data-pair="route">
          <p className="t1-app">Route planning · Thursday</p>
          <p className="t1-line"><b>Route 3</b> · Truck 2 · 08:00</p>
          <p className="t1-line">MD-2048 · Westbrook Hospital</p>
        </article>
        <article className="t1-doc t1-chat" data-pair="chat">
          <p className="t1-app">Team chat · Logistics</p>
          <p className="t1-msg"><b>Dispatch</b>Is MD-2048 moving to Friday? Please confirm before we plan Route 3.</p>
        </article>
        <article className="t1-doc t1-contract" data-pair="contract">
          <p className="t1-app">SA-17.pdf · Westbrook Hospital</p>
          <p className="t1-doc-h">4. Delivery sites</p>
          <p className="t1-doc-l">4.1 Main building, Dock B</p>
          <p className="t1-doc-l">4.2 Outpatient centre, Gate 2</p>
          <p className="t1-doc-l">Other sites require written approval.</p>
        </article>
      </div>
    </div>
  );
}

/* ——— Intelligent workflow: one workspace, three actions handled, one decision ——— */
function Workflow() {
  return (
    <div className="t1-ws-wrap">
      <div className="t1-ws">
        <div className="t1-req" data-pair="mail">
          <div className="t1-req-top">
            <p className="t1-req-title"><b>Delivery change</b><span>MD-2048</span></p>
            <span className="t1-chip">Needs review</span>
          </div>
          <p className="t1-req-cust">Westbrook Hospital</p>
          <p className="t1-req-line">Mara Lindqvist · Request received 09:42</p>
          <p className="t1-req-line t1-req-strong">40 infusion pumps · Friday · Route 3</p>
          <p className="t1-req-note">Provisional delivery, subject to location approval.</p>
        </div>
        <div className="t1-ws-body">
          <div className="t1-done">
            <p className="t1-label">Handled automatically</p>
            <div className="t1-act" data-pair="sheet">
              <Check /><p><b>Inventory reserved</b><span>40 reserved · 12 available · 52 in stock</span></p>
            </div>
            <div className="t1-act" data-pair="route">
              <Check /><p><b>Delivery schedule updated</b><span>Friday, provisional · Route 3</span></p><time>09:43</time>
            </div>
            <div className="t1-act" data-pair="chat">
              <Check /><p><b>Logistics notified</b><span>Route 3 team informed</span></p><time>09:44</time>
            </div>
          </div>
          <div className="t1-x" data-pair="contract">
            <p className="t1-x-k">Human review required</p>
            <p className="t1-x-t">Delivery location not approved.</p>
            <p className="t1-x-d">New surgical wing is not listed in SA-17.</p>
            <p className="t1-x-s">Approved: Main building, Dock B · Outpatient centre, Gate 2</p>
            <div className="t1-x-foot">
              <div className="t1-wf">
                <p>Workflow · 3 of 4 complete</p>
                <div className="t1-segs" aria-hidden="true"><i /><i /><i /><i className="is-open" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const rect = (el: Element) => el.getBoundingClientRect();
const opacityOf = (el: Element) => parseFloat(getComputedStyle(el).opacity || '1');

// The arrow invites the first switch; once the visitor has switched, it never comes back this visit
let arrowCueSpent = false;

export function Transformation() {
  const [mode, setModeRaw] = useState<Mode>('manual');
  const [cue, setCue] = useState(() => !arrowCueSpent);
  const setMode = (m: Mode) => { arrowCueSpent = true; setCue(false); setModeRaw(m); };
  const canvas = useRef<HTMLDivElement>(null);
  const shownMode = useRef<Mode>('manual'); // the state currently on screen; animate only on a real change
  const workflow = mode === 'workflow';

  // One coordinated transition per switch. Each element starts from wherever it is on screen right now
  // (so rapid switching simply reverses from the current position) and ends in the selected state.
  useLayoutEffect(() => {
    const root = canvas.current;
    if (!root) return;
    if (shownMode.current === mode) return;
    shownMode.current = mode;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const inLayer = root.querySelector(workflow ? '.t1-layer--workflow' : '.t1-layer--manual')!;
    const outLayer = root.querySelector(workflow ? '.t1-layer--manual' : '.t1-layer--workflow')!;
    const frame = root.querySelector('.t1-ws')!;

    // Capture the current on-screen state before anything is cancelled.
    const snap = PAIRS.map((k) => {
      const a = outLayer.querySelector(`[data-pair="${k}"]`) as HTMLElement;
      const b = inLayer.querySelector(`[data-pair="${k}"]`) as HTMLElement;
      // React has already switched the CSS state, so read opacity from a running animation if there is one,
      // otherwise from the state that was on screen a moment ago.
      return { a, b, aRect: rect(a), aOp: a.getAnimations().length ? opacityOf(a) : 1, bRect: rect(b), bOp: b.getAnimations().length ? opacityOf(b) : 0 };
    });
    const frameOp = frame.getAnimations().length ? opacityOf(frame) : workflow ? 0 : 1;
    root.getAnimations({ subtree: true }).forEach((an) => an.cancel());

    if (reduce) return; // reduced motion: the new state simply replaces the old one
    const delta = (from: DOMRect, to: DOMRect) => {
      const s = from.width / Math.max(1, to.width);
      return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${s})`;
    };
    snap.forEach(({ a, b, aRect, aOp, bRect, bOp }, i) => {
      const aNat = rect(a), bNat = rect(b), aCss = getComputedStyle(a).transform, bCss = getComputedStyle(b).transform;
      const target = bOp > aOp ? bRect : bNat; // if mid-reversal, go back to where the partner currently is
      const opts: KeyframeAnimationOptions = { duration: DURATION, easing: EASE, delay: i * 35, fill: 'backwards' };
      // Outgoing: from where it is now to its partner's place, fading out over the first half.
      a.animate([
        { transform: `${delta(aRect, aNat)} ${aCss === 'none' ? '' : aCss}`, opacity: aOp, visibility: 'visible', offset: 0 },
        { opacity: 0, visibility: 'visible', offset: 0.5 },
        { transform: delta(target, aNat), opacity: 0, visibility: 'visible', offset: 1 },
      ], opts);
      // Incoming: from where its partner is now to its own place, arriving over the second half.
      const start = bOp > 0.02 ? bRect : aRect;
      b.animate([
        { transform: delta(start, bNat), opacity: Math.min(bOp, 1), offset: 0 },
        { opacity: Math.max(bOp, 0), offset: 0.22 },
        { opacity: Math.max(bOp, 0.92), offset: 0.62 },
        { transform: bCss, opacity: 1, offset: 1 },
      ], opts);
    });
    // The workspace itself forms (or dissolves) around the arriving pieces.
    frame.animate(workflow
      ? [{ opacity: frameOp, transform: 'scale(0.985)', visibility: 'visible' }, { opacity: 1, transform: 'none', visibility: 'visible' }]
      : [{ opacity: frameOp, visibility: 'visible' }, { opacity: 0, visibility: 'visible' }],
    workflow
      ? { duration: DURATION * 0.55, easing: EASE, delay: 60, fill: 'backwards' }   // the surface arrives early and anchors the pieces
      : { duration: DURATION * 0.5, easing: EASE, delay: DURATION * 0.35, fill: 'backwards' }); // and leaves once they have gone

    // Never leave the visitor on a half-finished state: if the browser stalls or throttles animations
    // (a hidden tab, a throttled frame), jump every piece to its end once the switch should be over.
    const settle = () => root.getAnimations({ subtree: true }).forEach((an) => { try { an.finish(); } catch { an.cancel(); } });
    const timer = window.setTimeout(settle, DURATION + 400);
    const onHide = () => { if (document.hidden) settle(); };
    document.addEventListener('visibilitychange', onHide);
    return () => { window.clearTimeout(timer); document.removeEventListener('visibilitychange', onHide); };
  }, [workflow, mode]);

  return (
    <div className="t1">
      <div className="t1-switch" role="group" aria-label="Compare working environments">
        <button type="button" className="t1-end" tabIndex={-1} aria-hidden="true" data-on={!workflow} onClick={() => setMode('manual')}>Manual work</button>
        <button
          type="button"
          role="switch"
          className={`t1-toggle${cue ? ' is-cue' : ''}`}
          aria-checked={workflow}
          aria-label="Intelligent workflow"
          aria-describedby="t1-switch-desc"
          onClick={() => setMode(workflow ? 'manual' : 'workflow')}
        >
          <span className="t1-thumb"><Arrow left={workflow} /></span>
        </button>
        <button type="button" className="t1-end" tabIndex={-1} aria-hidden="true" data-on={workflow} onClick={() => setMode('workflow')}>Intelligent workflow</button>
        <span id="t1-switch-desc" className="sr-only">Off shows manual work, on shows the intelligent workflow.</span>
      </div>

      <div className="t1-canvas" ref={canvas} data-mode={mode}>
        <div className="t1-layer t1-layer--manual" aria-hidden={workflow} {...(workflow ? { inert: '' } : {})}><ManualWork /></div>
        <div className="t1-layer t1-layer--workflow" aria-hidden={!workflow} {...(!workflow ? { inert: '' } : {})}><Workflow /></div>
      </div>

      <div className="t1-say" aria-live="polite">
        {(Object.keys(CAPTIONS) as Mode[]).map((k) => (
          <div key={k} className={`t1-say-item ${k === mode ? 'is-on' : ''}`} aria-hidden={k !== mode}>
            <p className="t1-say-h">{CAPTIONS[k]}</p>
          </div>
        ))}
      </div>
      <p className="t1-note">Illustrative scenario · Synthetic data</p>
    </div>
  );
}
