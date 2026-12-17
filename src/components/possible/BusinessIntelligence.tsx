import { useEffect, useMemo, useRef, useState } from 'react';
import { is120Comparison, scenarioLine, money, money2, pct1, signedPct } from '../../data/meridian';
import './BusinessIntelligence.css';

/*
 * Transformation 04 — Business intelligence (decision experience).
 * One surface, one insight, one decision, one interaction. The same Northgate record seen in T02 and T03,
 * now from management's side: the order is on track, but its estimated gross profit is falling.
 * Recorded (previous, historical) and estimated (MD-1187, open) figures never change; only the
 * hypothetical next order responds to the slider. Arithmetic lives in src/data/meridian.ts (whole cents).
 */

const data = is120Comparison();
const { previous: prev, current: cur } = data;
const { min, max, step, initial } = data.scenario;
const SCALE = 1200;                 // the gauge runs €0–€1,200: the best case in range
const benchmark = prev.profit;      // €900, the previous completed order's gross profit (historical)
const gap = benchmark - cur.profit; // €180
const qtyChange = (cur.quantity - prev.quantity) / prev.quantity;

type Status = 'below' | 'reached' | 'exceeded';

// The thumb cue plays at most once per page visit (it never returns on re-entry or after reset).
let cueSpent = false;

const Check = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 8.4 6.6 11.4 12.5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Chevron = () => (
  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export function BusinessIntelligence() {
  const [cost, setCost] = useState(initial);
  const [cue, setCue] = useState<'waiting' | 'on' | 'done'>(() => (cueSpent ? 'done' : 'waiting'));
  const [details, setDetails] = useState(false);
  const control = useRef<HTMLDivElement>(null);

  const s = useMemo(() => scenarioLine(cur.quantity, cur.agreedPrice, cost), [cost]);
  const status: Status = s.profit < benchmark ? 'below' : s.profit === benchmark ? 'reached' : 'exceeded';
  const changed = cost !== initial;

  // Start the cue when the slider itself is comfortably in view; three cycles, then it is spent.
  useEffect(() => {
    const el = control.current;
    if (!el || cueSpent || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { cueSpent = true; setCue('done'); return; }
    const io = new IntersectionObserver((e) => {
      if (e.some((x) => x.isIntersecting)) { cueSpent = true; setCue((c) => (c === 'waiting' ? 'on' : c)); io.disconnect(); }
    }, { threshold: 1, rootMargin: '0px 0px -12% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const stopCue = () => { cueSpent = true; setCue('done'); };

  const statusText =
    status === 'below' ? `${money(benchmark - s.profit)} below target`
    : status === 'reached' ? 'Profit benchmark restored'
    : `${money(s.profit - benchmark)} above target`;

  return (
    <div className="t4">
      <div className="t4-frame">
        <header className="t4-head">
          <div>
            <p className="t4-kicker">Commercial intelligence</p>
            <p className="t4-cust">{data.customer}</p>
          </div>
          <p className="t4-ref">{data.orderId} · {data.sku} Infusion sets</p>
        </header>

        <div className="t4-body">
          {/* ——— Insight ——— */}
          <section className="t4-insight" aria-labelledby="t4-msg">
            <h4 id="t4-msg" className="t4-msg">A bigger order.<br />Less estimated profit.</h4>
            <p className="t4-scope">IS-120 line · previous completed order vs open order {data.orderId}</p>

            <dl className="t4-metrics">
              <div className="t4-metric t4-metric--qty">
                <dt>Order quantity</dt>
                <dd className="t4-big">{signedPct(qtyChange)}</dd>
                <dd className="t4-from">{prev.quantity} → {cur.quantity} packs</dd>
              </div>
              <div className="t4-metric t4-metric--profit">
                <dt>Estimated gross profit</dt>
                <dd className="t4-big">{signedPct(data.profitChange)}</dd>
                <dd className="t4-from">{money(prev.profit)} → {money(cur.profit)} <span>est.</span></dd>
              </div>
            </dl>

            <p className="t4-cause">Supplier costs increased.<br />Northgate’s agreed price remained unchanged.</p>

            <button type="button" className="t4-more" aria-expanded={details} aria-controls="t4-details" onClick={() => setDetails((v) => !v)}>
              {details ? 'Hide order details' : 'View order details'} <Chevron />
            </button>
            <div id="t4-details" className="t4-details" hidden={!details}>
              <table className="t4-table">
                <caption className="t4-sr">IS-120 line, excl. VAT: previous completed order (historical) and open order {data.orderId} (estimated)</caption>
                <thead>
                  <tr><th scope="col"><span className="t4-sr">Measure</span></th><th scope="col">Previous order<small>historical</small></th><th scope="col">{data.orderId}<small>open · estimated</small></th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Quantity</th><td>{prev.quantity} packs</td><td>{cur.quantity} packs</td></tr>
                  <tr><th scope="row">Agreed price per pack ({data.agreement})</th><td>{money2(prev.agreedPrice)}</td><td>{money2(cur.agreedPrice)}</td></tr>
                  <tr><th scope="row">Procurement cost per pack</th><td>{money2(prev.unitCost)}</td><td>{money2(cur.unitCost)} est.</td></tr>
                  <tr><th scope="row">Order line value</th><td>{money(prev.value)}</td><td>{money(cur.value)}</td></tr>
                  <tr><th scope="row">Gross profit</th><td>{money(prev.profit)}</td><td>{money(cur.profit)} est.</td></tr>
                  <tr><th scope="row">Gross margin</th><td>{pct1(prev.margin)}</td><td>{pct1(cur.margin)} est.</td></tr>
                </tbody>
              </table>
              <p className="t4-note">IS-120 line only, not the whole order. {data.agreement}: prices exclude VAT; the {money2(cur.agreedPrice)} agreed price includes Northgate’s contractual discount. Gross profit here is direct product cost only.</p>
              <p className="t4-note">Possible next step: review supplier pricing or alternative sourcing for IS-120, and confirm what is achievable.</p>
              <p className="t4-note t4-sources">Sources: Sales records · Procurement costs · {data.agreement}</p>
            </div>
          </section>

          {/* ——— Decision ——— */}
          <section className="t4-decide" aria-labelledby="t4-ask">
            <h4 id="t4-ask" className="t4-ask">Can you close the {money(gap)} profit gap?</h4>

            <p className="t4-k">Projected gross profit</p>
            <p className="t4-profit" aria-hidden="true">{money(s.profit)}</p>
            <div className="t4-gauge" aria-hidden="true">
              <span className={`t4-fill is-${status}`} style={{ width: `${(s.profit / SCALE) * 100}%` }} />
              <span className="t4-mark" style={{ left: `${(benchmark / SCALE) * 100}%` }}><span>{money(benchmark)} target</span></span>
            </div>
            <p className={`t4-status is-${status}`}>
              {status !== 'below' && <Check />}{statusText}
            </p>
            {/* Announce changes of outcome only, never every step of a drag */}
            <p className="t4-sr" aria-live="polite">{status === 'below' ? '' : `Projected gross profit ${money(s.profit)}. ${statusText}.`}</p>

            <div className="t4-control">
              <div className="t4-control-top">
                <label htmlFor="t4-cost">Reduce procurement cost per pack</label>
                <output htmlFor="t4-cost" className="t4-cost">{money2(cost)}</output>
              </div>
              <div
                ref={control}
                className={`t4-range${cue === 'on' ? ' is-cue' : ''}`}
                style={{ ['--p' as string]: (cost - min) / (max - min) }}
                onPointerDown={stopCue}
              >
                <input
                  id="t4-cost"
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={cost}
                  aria-valuetext={`${money2(cost)} per pack, projected gross profit ${money(s.profit)}`}
                  onFocus={stopCue}
                  onChange={(e) => { stopCue(); setCost(Number(e.target.value)); }}
                />
                <span className="t4-track" aria-hidden="true" />
                <span className="t4-ticks" aria-hidden="true">{Array.from({ length: Math.round(max - min) + 1 }, (_, i) => <i key={i} style={{ left: `${(i / Math.round(max - min)) * 100}%` }} />)}</span>
                <span className="t4-run" aria-hidden="true" />
                <span className="t4-thumb" aria-hidden="true" onAnimationEnd={(e) => { if (e.animationName === 't4-nudge') setCue('done'); }} />
              </div>
              <div className="t4-ends" aria-hidden="true"><span>{money2(min)}</span><span>{money2(max)}</span></div>
              <div className="t4-control-foot">
                <p className="t4-scn">Hypothetical next order · {cur.quantity} packs × {money2(cur.agreedPrice)}</p>
                <button type="button" className="t4-reset" disabled={!changed} onClick={() => setCost(initial)}>Reset</button>
              </div>
              {/* Below the slider, so nothing above it moves while the visitor drags */}
              {status !== 'below' && (
              <p className="t4-qual">{s.margin < prev.margin - 0.0005
                ? <>Margin at {money2(cost)}: {pct1(s.margin)}, still below the previous order’s {pct1(prev.margin)}. Profit recovers before margin does.</>
                : <>Margin at {money2(cost)}: {pct1(s.margin)}, back to the previous order’s level.</>}</p>
            )}
            </div>
          </section>
        </div>

        <p className="t4-foot">Illustrative scenario · Synthetic data · Excl. VAT · Current order gross profit is estimated, not realized.</p>
      </div>
    </div>
  );
}
