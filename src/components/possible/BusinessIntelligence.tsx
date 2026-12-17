import { useEffect, useMemo, useRef, useState } from 'react';
import { is120Comparison, scenarioLine, money, money2, pct1, signedPct } from '../../data/meridian';
import './BusinessIntelligence.css';

/*
 * Transformation 04 — Business intelligence.
 * One framed management view of the same Northgate record seen in T02 and T03:
 * surprise (more value, less profit) → understanding (the cost increase) → action (one hypothetical next order).
 * Recorded and estimated figures never change; only the scenario responds to the visitor.
 */

const data = is120Comparison();
const { previous: prev, current: cur } = data;
const { min, max, step, initial } = data.scenario;
const BAR_MAX = 1200; // stable scale for the scenario bar: the best case in range
const benchmark = prev.profit; // €900, the previous completed order's gross profit
/** The cost at which the next order's gross profit equals the benchmark: 40.50 − 900 / 80 = €29.25 (whole cents). */
const targetCost = (Math.round(cur.agreedPrice * 100) - Math.round((benchmark * 100) / cur.quantity)) / 100;
const targetMargin = scenarioLine(cur.quantity, cur.agreedPrice, targetCost).margin;

type Status = 'below' | 'reached' | 'exceeded';

function Bars({ rows, scale }: { rows: { label: string; short?: string; note?: string; value: number; tone: string }[]; scale: number }) {
  return (
    <ul className="t4-bars">
      {rows.map((r) => (
        <li key={r.label} className={`t4-bar t4-bar--${r.tone}`}>
          <span className="t4-bar-label">{r.short ? <><span className="t4-long">{r.label}</span><span className="t4-short">{r.short}</span></> : r.label}{r.note && <em> · {r.note}</em>}</span>
          <span className="t4-bar-value">{money(r.value)}</span>
          <span className="t4-bar-track" aria-hidden="true"><span style={{ width: `${(r.value / scale) * 100}%` }} /></span>
        </li>
      ))}
    </ul>
  );
}

const Arrow = ({ dir }: { dir: 'up' | 'down' }) => (
  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
    <path d={dir === 'up' ? 'M6 10V2M2.5 5.5 6 2l3.5 3.5' : 'M6 2v8M2.5 6.5 6 10l3.5-3.5'} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function BusinessIntelligence() {
  const [cost, setCost] = useState(initial);
  const [cue, setCue] = useState<'waiting' | 'on' | 'done'>('waiting');
  const [revealed, setRevealed] = useState<'pending' | 'in' | 'static'>('static');
  const frame = useRef<HTMLDivElement>(null);
  const control = useRef<HTMLDivElement>(null);

  const s = useMemo(() => scenarioLine(cur.quantity, cur.agreedPrice, cost), [cost]);
  const status: Status = s.profit < benchmark ? 'below' : s.profit === benchmark ? 'reached' : 'exceeded';
  const gap = Math.abs(s.profit - benchmark);
  const improvement = s.profit - cur.profit;
  const changed = cost !== initial;

  // Restrained one-time entry: fixed comparison first, then the cause. Never under reduced motion.
  useEffect(() => {
    const el = frame.current;
    if (!el || typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return; // already on screen: show as is
    setRevealed('pending');
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setRevealed('in'); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The thumb cue starts only once the control itself is comfortably on screen, plays three times, and never returns.
  useEffect(() => {
    const el = control.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCue('done'); return; }
    const io = new IntersectionObserver((e) => {
      if (e.some((x) => x.isIntersecting)) { setCue((c) => (c === 'waiting' ? 'on' : c)); io.disconnect(); }
    }, { threshold: 1, rootMargin: '0px 0px -12% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const stopCue = () => setCue('done');

  const statusText =
    status === 'below' ? `${money(gap)} below the ${money(benchmark)} benchmark`
    : status === 'reached' ? `Benchmark reached: ${money(benchmark)}, as on the previous order`
    : `${money(gap)} above the ${money(benchmark)} benchmark`;

  return (
    <div className="t4">
      <div ref={frame} className={`t4-frame${revealed === 'pending' ? ' is-pending' : revealed === 'in' ? ' is-in' : ''}`}>
        <header className="t4-head">
          <p className="t4-kicker">Commercial intelligence</p>
          <div className="t4-head-row">
            <p className="t4-who"><b>{data.customer}</b><span>{data.orderId} · <span className="t4-long">Agreement </span>{data.agreement}</span></p>
            <p className="t4-sku"><b>{data.sku}</b> · Infusion sets (20-pack)</p>
          </div>
        </header>

        {/* Reading order (and the phone layout): problem → cause → decision → supporting detail.
            On wide frames the grid places the evidence left and the decision right. */}
        <div className="t4-body">
        {/* 1 · Surprise */}
        <section className="t4-block t4-surprise" aria-labelledby="t4-msg">
          <h4 id="t4-msg" className="t4-msg">Higher order value. Lower estimated profit.</h4>
          <p className="t4-scope">IS-120 order line only, excl. VAT. {data.orderId} is open: its gross profit is estimated, not realised.</p>
          <div className="t4-modules">
            <figure className="t4-mod">
              <figcaption>
                <span className="t4-mod-name">Order line value</span>
                <span className="t4-delta t4-delta--up"><Arrow dir="up" />{signedPct(data.valueChange)}</span>
              </figcaption>
              <Bars
                scale={Math.max(prev.value, cur.value)}
                rows={[
                  { label: 'Previous order', short: 'Previous', value: prev.value, tone: 'prev' },
                  { label: data.orderId, value: cur.value, tone: 'value' },
                ]}
              />
            </figure>
            <figure className="t4-mod">
              <figcaption>
                <span className="t4-mod-name">Estimated gross profit</span>
                <span className="t4-delta t4-delta--down"><Arrow dir="down" />{signedPct(data.profitChange)}</span>
              </figcaption>
              <Bars
                scale={Math.max(prev.profit, cur.profit)}
                rows={[
                  { label: 'Previous order', short: 'Previous', note: 'historical', value: prev.profit, tone: 'prev' },
                  { label: data.orderId, note: 'est.', value: cur.profit, tone: 'profit' },
                ]}
              />
            </figure>
          </div>
        </section>

        {/* 2 · Understanding */}
        <section className="t4-block t4-cause" aria-label="Why">
          <dl className="t4-why">
            <div>
              <dt>Agreed price per pack</dt>
              <dd><b>{money2(cur.agreedPrice)}</b> <span className="t4-flat">unchanged</span></dd>
            </div>
            <div className="t4-why-hit">
              <dt>Procurement cost per pack</dt>
              <dd>{money2(prev.unitCost)} <span className="t4-to" aria-label="to">→</span> <b>{money2(cur.unitCost)}</b> <em>est.</em> <span className="t4-rise"><Arrow dir="up" />+{money2(cur.unitCost - prev.unitCost)}</span></dd>
            </div>
          </dl>
        </section>

        {/* 3 · Action */}
        <section className="t4-block t4-act" aria-labelledby="t4-ask">
          <button type="button" className="t4-reset" disabled={!changed} onClick={() => { stopCue(); setCost(initial); }}>Reset</button>
          <div className="t4-invite">
            <h4 id="t4-ask" className="t4-ask">Can you recover the lost profit?</h4>
            <p className="t4-do">
              <svg viewBox="0 0 20 12" width="20" height="12" aria-hidden="true"><path d="M7 2 3 6l4 4M3 6h14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Drag the slider to restore {money(benchmark)} in gross profit on Northgate’s next order.
            </p>
          </div>

          <div className="t4-sim">
            <div className="t4-control">
              <div className="t4-control-top">
                <label htmlFor="t4-cost" className="t4-k">Procurement cost per pack</label>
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
                  aria-valuetext={`${money2(cost)} per pack`}
                  aria-describedby="t4-scn"
                  onChange={(e) => { stopCue(); setCost(Number(e.target.value)); }}
                  onKeyDown={(e) => { if (e.key !== 'Tab') stopCue(); }}
                />
                <span className="t4-track" aria-hidden="true" />
                <span className="t4-thumb" aria-hidden="true" onAnimationEnd={(e) => { if (e.animationName === 't4-ring') stopCue(); }} />
              </div>
              <div className="t4-ends" aria-hidden="true"><span>{money2(min)}</span><span>{money2(max)}</span></div>
              <p id="t4-scn" className="t4-scn"><span className="t4-tag">Hypothetical</span> Next order · {cur.quantity} packs at {money2(cur.agreedPrice)} · line value {money(s.value)}</p>
            </div>

            <div className="t4-out">
              <p className="t4-k">Projected gross profit</p>
              <p className="t4-profit">{money(s.profit)}</p>
              <div className="t4-pbar" aria-hidden="true">
                <span className={`t4-pfill is-${status}`} style={{ width: `${(s.profit / BAR_MAX) * 100}%` }} />
                <span className={`t4-mark${status !== 'below' ? ' is-met' : ''}`} style={{ left: `${(benchmark / BAR_MAX) * 100}%` }}>
                  <span className="t4-mark-label">{money(benchmark)} previous order</span>
                </span>
              </div>
              <div className="t4-pscale" aria-hidden="true"><span>€0</span><span>{money(BAR_MAX)}</span></div>
              <p className={`t4-status is-${status}`}>
                {status === 'below'
                  ? <span className="t4-status-ic" aria-hidden="true">–</span>
                  : <svg className="t4-status-ic" viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="m3 7.4 2.6 2.6L11 4.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                {statusText}
              </p>
              <dl className="t4-sec">
                <div><dt>Gross margin</dt><dd>{pct1(s.margin)}</dd></div>
                <div><dt>vs current estimate</dt><dd>{improvement === 0 ? '€0' : `+${money(improvement)}`}</dd></div>
              </dl>
              {/* Announce only changes of outcome, never every step of the drag */}
              <p className="t4-sr" aria-live="polite">{status === 'below' ? '' : statusText}</p>
            </div>
          </div>

          {/* Revealed under the slider: nothing above it moves, including the slider in use */}
          {status !== 'below' && (
            <div className="t4-conclusion">
              <p className="t4-c-main">A cost of {money2(targetCost)} per pack would restore the previous order’s gross profit without changing Northgate’s agreed price.</p>
              <p className="t4-c-note">
                {status === 'exceeded' && <>At {money2(cost)}, the next order would make {money(gap)} more than the previous one. </>}
                Restoring profit is not restoring margin: at {money2(targetCost)} the margin would be {pct1(targetMargin)}, still below the previous {pct1(prev.margin)}.
              </p>
              <p className="t4-c-next"><span className="t4-tag t4-tag--ink">Suggested decision</span> Review supplier pricing or alternative sourcing for IS-120, and confirm feasibility before the next order.</p>
            </div>
          )}

        </section>

        {/* Supporting detail: the full insight and where the figures come from */}
        <section className="t4-block t4-more" aria-label="Insight and sources">
          <p className="t4-insight">Northgate is ordering more infusion sets, but rising procurement costs are eroding profitability under the existing supply agreement.</p>
          <p className="t4-sources">Sources: Sales records · Procurement costs · {data.agreement}</p>
        </section>
        </div>
      </div>
      <p className="t1-note">Illustrative scenario · Synthetic data</p>
    </div>
  );
}
