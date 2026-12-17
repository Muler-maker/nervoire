import { useEffect, useRef, useState } from 'react';
import { money, openOrders, pricedOrder } from '../../data/meridian';
import { useLoopWhileVisible } from './useLoopWhileVisible';

/*
 * Existing systems. New capabilities.
 * Three existing applications stay where they are. Their information flows down, converges, and continues
 * into an Operations Workspace organised around how the business works: customer and order first.
 * While the demo is on screen a quiet signal repeats that flow; nothing in the workspace itself changes.
 * All figures come from the canonical data.
 */

const SYSTEMS = [
  { key: 'erp', name: 'ERP', what: 'Orders & inventory', detail: 'Products · Quantities · Availability', short: 'Orders & stock' },
  { key: 'crm', name: 'CRM', what: 'Customer relationships', detail: 'Accounts · Contacts · Notes', short: 'Contacts & notes' },
  { key: 'agr', name: 'Agreements', what: 'Commercial commitments', detail: 'Pricing · Discounts · Terms', short: 'Prices & terms' },
];

const tone = (status: string) => (status === 'Needs review' ? 'review' : status === 'On track' ? 'ok' : 'planned');

// The details cue plays at most once per page visit.
let detailsCueSpent = false;

export function ConnectedSystems() {
  // The flow plays once each time the section comes into view (about 2.5 s of motion), then rests.
  // Short and finite, so it needs no pause control; never under reduced motion.
  const { ref, running } = useLoopWhileVisible<HTMLDivElement>(0.3);
  const o = pricedOrder('MD-1187');
  const selected = o.id;
  const [open, setOpen] = useState(false);
  // "Order details" gently repeats its hover state three times once it is fully in view, or until the first interaction.
  const more = useRef<HTMLButtonElement>(null);
  const [hint, setHint] = useState(false);
  useEffect(() => {
    const el = more.current;
    if (!el || detailsCueSpent || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((e) => {
      if (e.some((x) => x.isIntersecting)) { detailsCueSpent = true; setHint(true); io.disconnect(); }
    }, { threshold: 1, rootMargin: '0px 0px -12% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const stopHint = () => setHint(false);
  const allReserved = o.lines.every((l) => l.reserved === l.ordered);
  const others = openOrders.filter((r) => r.id !== selected);

  return (
    <div className={`t2 ${running ? 't2--live' : ''}`} ref={ref}>
      <p className="t2-k">Existing business systems</p>
      <ul className="t2-systems" aria-label="Existing business systems">
        {SYSTEMS.map((s) => (
          <li key={s.key} className="t2-sys">
            <p className="t2-sys-name">{s.name}</p>
            <p className="t2-sys-what"><span className="t2-long">{s.what}</span><span className="t2-short">{s.short}</span></p>
          </li>
        ))}
      </ul>

      {/* Three signals leave the systems, meet, and one continues down into the workspace. */}
      <div className="t2-links" aria-hidden="true">
        <svg viewBox="0 0 600 60" preserveAspectRatio="none">
          <g className="t2-paths">
            <path d="M94 0 C94 24 300 12 300 34" />
            <path d="M300 0 V34" />
            <path d="M506 0 C506 24 300 12 300 34" />
          </g>
          <g className="t2-sigs">
            <path pathLength={1} d="M94 0 C94 24 300 12 300 34" />
            <path pathLength={1} d="M300 0 V34" />
            <path pathLength={1} d="M506 0 C506 24 300 12 300 34" />
          </g>
          <path className="t2-out" d="M300 34 V60" />
          <path className="t2-out-sig" pathLength={1} d="M300 34 V60" />
        </svg>
        <i className="t2-node" />
      </div>

      <section className="t2-ws" aria-label="Operations Workspace, a tailored digital product">
        <header className="t2-ws-bar">
          <p>Operations Workspace</p>
        </header>
        <div className="t2-ws-body">
          <div className="t2-detail">
            <div className="t2-d-top">
              <div>
                <p className="t2-d-cust">{o.customer}</p>
                <p className="t2-d-meta">{o.id} · {o.contact} <span className="t2-st is-ok">{o.status}</span></p>
              </div>
              <div className="t2-d-value">
                <p className="t2-d-net">{money(o.net)}</p>
                <p className="t2-d-vat">Excl. VAT</p>
              </div>
            </div>

            {/* The high-signal summary: one line from each connected system */}
            <dl className="t2-sum">
              <div><dt>ERP</dt><dd><b>{allReserved ? 'All items reserved' : 'Partly reserved'}</b><span>{o.delivery} · {o.route}</span></dd></div>
              <div><dt>CRM</dt><dd><b>Prefers {o.preference.toLowerCase()} delivery</b><span>{o.note.replace(/\.$/, '')}</span></dd></div>
              <div><dt>Agreements</dt><dd><b>{o.agreement}</b><span>{o.discountPercent}% agreed discount · {o.paymentTerms}</span></dd></div>
            </dl>

            <button type="button" ref={more} className={`t2-more${hint ? ' is-hint' : ''}`} onFocus={stopHint} onPointerDown={stopHint} onAnimationEnd={(e) => { if (e.animationName === 't2-more-hint') stopHint(); }} aria-expanded={open} aria-controls="t2-details" onClick={() => { stopHint(); setOpen((v) => !v); }}>
              {open ? 'Hide order details' : 'Order details'}
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <div id="t2-details" className="t2-details" hidden={!open}>
              <table className="t2-lines">
                <caption className="sr-only">Order lines for {o.id}, prices agreed under {o.agreement}, excluding VAT</caption>
                <thead>
                  <tr><th scope="col">Product</th><th scope="col">Qty</th><th scope="col">Reserved</th><th scope="col">Agreed price</th></tr>
                </thead>
                <tbody>
                  {o.lines.map((l) => (
                    <tr key={l.sku}>
                      <td><b>{l.sku}</b> · {l.sku === 'IS-120' ? 'Infusion sets (20-pack)' : l.name}</td>
                      <td>{l.ordered}</td>
                      <td className={l.reserved === l.ordered ? 't2-full' : ''}>{l.reserved}/{l.ordered}</td>
                      <td className="t2-price">{money(l.unitPrice)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="t2-disc"><span>Contractual discount · {o.agreement}</span><span>{o.discountPercent}% · −{money(o.discount)}</span></p>
              <p className="t2-disc"><span>Net order value</span><span>{money(o.net)} excl. VAT</span></p>
              <div className="t2-others">
                <p className="t2-note-k">Other open orders</p>
                <ul>
                  {others.map((r) => (
                    <li key={r.id}><b>{r.id}</b> {r.customer} · {r.delivery} <span className={`t2-st is-${tone(r.status)}`}>{r.status}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="t2-under">
        <p className="t2-k t2-k--under">Tailored digital product</p>
      </div>
    </div>
  );
}
