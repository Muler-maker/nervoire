import type { Dispatch, ReactNode } from 'react';
import { agreementProducts, money, money2, pricedOrder, priceQuantities } from '../../data/meridian';
import { Icon } from './icons';
import type { Action, DemoOrder, Pref, ReqType, State } from './state';

type P = { s: State; d: Dispatch<Action> };

// The one customer this portal belongs to, and their one real order (canonical, never modified here).
export const MD = pricedOrder('MD-1187');
const AGREEMENT = MD.agreement;
const PRODUCTS = agreementProducts(AGREEMENT);
const unitLabel = (sku: string, n: number) => (sku === 'IS-120' ? `${n} ${n === 1 ? 'pack' : 'packs'}` : String(n));
const productLabel = (sku: string) => (sku === 'IS-120' ? 'Infusion sets, 20-pack' : PRODUCTS.find((p) => p.sku === sku)?.name ?? sku);

function Status({ kind, children }: { kind: 'ok' | 'demo' | 'muted'; children: ReactNode }) {
  return <span className={`cp-status is-${kind}`}>{children}</span>;
}
function Heading({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <header className="cp-head">
      <h4 className="cp-title" tabIndex={-1} data-focus-target>{children}</h4>
      {sub && <p className="cp-sub">{sub}</p>}
    </header>
  );
}
function Summary({ list, discount, net }: { list: number; discount: number; net: number }) {
  return (
    <dl className="cp-sum">
      <div><dt>List price subtotal</dt><dd>{money2(list)}</dd></div>
      <div><dt>Agreement discount · {AGREEMENT}, 10%</dt><dd>−{money2(discount)}</dd></div>
      <div className="cp-sum-net"><dt>Net order value</dt><dd>{money2(net)}</dd></div>
      <div className="cp-sum-vat"><dt>VAT</dt><dd>Excluded</dd></div>
    </dl>
  );
}
function Lines({ lines }: { lines: { sku: string; qty: number; unitPrice: number; total: number }[] }) {
  return (
    <table className="cp-table">
      <caption className="sr-only">Order items, agreed {AGREEMENT} prices, excluding VAT</caption>
      <thead><tr><th scope="col">Code</th><th scope="col">Product</th><th scope="col">Quantity</th><th scope="col">Unit price</th><th scope="col">Total</th></tr></thead>
      <tbody>
        {lines.map((l) => (
          <tr key={l.sku}>
            <td data-label="Code"><b>{l.sku}</b></td>
            <td data-label="Product">{productLabel(l.sku)}</td>
            <td data-label="Quantity">{unitLabel(l.sku, l.qty)}</td>
            <td data-label="Unit price">{money2(l.unitPrice)}</td>
            <td data-label="Total"><b>{money2(l.total)}</b></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
const mdLines = MD.lines.map((l) => ({ sku: l.sku, qty: l.ordered, unitPrice: l.unitPrice, total: l.total }));
const demoPriced = (o: DemoOrder) => priceQuantities(AGREEMENT, o.qty);

/* ——— 01 Overview ——— */
export function Overview({ d }: P) {
  return (
    <div className="cp-screen">
      <Heading sub={<>Northgate Clinic · Agreement {AGREEMENT} · Net 30</>}>Welcome, Elena.</Heading>

      <section className="cp-next" aria-labelledby="cp-next-h">
        <div className="cp-next-top">
          <p className="cp-eyebrow" id="cp-next-h">Upcoming delivery</p>
          <Status kind="ok">On track</Status>
        </div>
        <p className="cp-next-order">Order {MD.id}</p>
        <div className="cp-next-grid">
          <div><p className="cp-k">Planned delivery</p><p className="cp-v">{MD.delivery}</p></div>
          <div><p className="cp-k">Your preferred window</p><p className="cp-v">Morning</p><p className="cp-hint">A preference, not a booked time slot</p></div>
        </div>
        <ul className="cp-next-items">
          <li><b>4</b> pump stands <span>PS-12</span></li>
          <li><b>80 packs</b> of infusion sets <span>IS-120</span></li>
        </ul>
        <button type="button" className="cp-btn cp-btn--primary" data-hint onClick={() => d({ type: 'go', screen: 'orders', order: MD.id })}>View order <Icon.arrow /></button>
      </section>

      <section aria-labelledby="cp-quick-h">
        <p className="cp-eyebrow cp-eyebrow--dark" id="cp-quick-h">Quick actions</p>
        <div className="cp-quick">
          <button type="button" onClick={() => d({ type: 'go', screen: 'new' })}><Icon.new /><span><b>Place a new order</b>Your {AGREEMENT} prices applied</span><Icon.arrow /></button>
          <button type="button" onClick={() => d({ type: 'go', screen: 'documents' })}><Icon.documents /><span><b>Access documents</b>Agreement and order records</span><Icon.arrow /></button>
          <button type="button" onClick={() => d({ type: 'go', screen: 'requests' })}><Icon.requests /><span><b>Submit a request</b>Changes, deliveries, documents</span><Icon.arrow /></button>
        </div>
      </section>

      <p className="cp-known"><b>Your agreement {AGREEMENT}:</b> 10% on pump stands and infusion sets · Net 30 days · prices excl. VAT. Delivery documents include product codes, as you asked.</p>
    </div>
  );
}

/* ——— 02 My orders ——— */
export function Orders({ s, d }: P) {
  const demo = s.demoOrders.find((o) => o.id === s.order);
  if (s.order === MD.id) {
    return (
      <div className="cp-screen">
        <button type="button" className="cp-back" onClick={() => d({ type: 'openOrder', id: null })}><Icon.back /> All orders</button>
        <Heading sub={<>Planned delivery: <b>{MD.delivery}</b> · Preferred window: morning (preference)</>}>Order {MD.id} <Status kind="ok">On track</Status></Heading>

        <ol className="cp-steps" aria-label="Order progress">
          <li className="is-done"><i><Icon.check /></i>Order received</li>
          <li className="is-done"><i><Icon.check /></i>Stock reserved</li>
          <li><i /><span>Dispatch</span></li>
          <li><i /><span>Delivery · {MD.delivery}, planned</span></li>
        </ol>

        <Lines lines={mdLines} />
        <div className="cp-split">
          <div className="cp-notes">
            <p><b>Agreed prices applied.</b> {AGREEMENT} sets your prices for PS-12 and IS-120 (10% below list).</p>
            <p><b>Delivery documents</b> will include product codes, as you requested.</p>
          </div>
          <Summary list={MD.list} discount={MD.discount} net={MD.net} />
        </div>
        <div className="cp-actions">
          <button type="button" className="cp-btn cp-btn--primary" onClick={() => d({ type: 'go', screen: 'requests', reqType: 'Order change', reqOrder: MD.id })}>Request an order change</button>
          <button type="button" className="cp-btn" onClick={() => d({ type: 'go', screen: 'documents', doc: `Order summary ${MD.id}` })}>View order documents</button>
        </div>
      </div>
    );
  }
  if (demo) {
    const pr = demoPriced(demo);
    return (
      <div className="cp-screen">
        <button type="button" className="cp-back" onClick={() => d({ type: 'openOrder', id: null })}><Icon.back /> All orders</button>
        <Heading sub="Created in this demonstration. No real order was placed.">{demo.id} <Status kind="demo">Submitted — demo</Status></Heading>
        <Lines lines={pr.lines.map((l) => ({ sku: l.sku, qty: l.qty, unitPrice: l.agreedPrice, total: l.total }))} />
        <div className="cp-split">
          <div className="cp-notes">
            <p><b>Delivery preference:</b> {demo.pref.toLowerCase()} (a preference, not a confirmed time).</p>
            <p><b>Product codes on delivery documents:</b> {demo.codes ? 'yes' : 'no'}.</p>
          </div>
          <Summary list={pr.list} discount={pr.discount} net={pr.net} />
        </div>
      </div>
    );
  }
  return (
    <div className="cp-screen">
      <Heading sub="Northgate Clinic">My orders</Heading>
      <ul className="cp-orders">
        <li className="cp-orders-head" aria-hidden="true"><span>Order</span><span>Status</span><span>Planned delivery</span><span>Net value</span><span /></li>
        <li>
          <span className="cp-o-ref">{MD.id}</span>
          <span><Status kind="ok">On track</Status></span>
          <span><span className="cp-o-k">Planned delivery </span>{MD.delivery}</span>
          <span><b>{money(MD.net)}</b> <span className="cp-o-k">excl. VAT</span></span>
          <span><button type="button" className="cp-link" onClick={() => d({ type: 'openOrder', id: MD.id })}>View details <Icon.arrow /></button></span>
        </li>
      </ul>
      {s.demoOrders.length > 0 && (
        <>
          <p className="cp-eyebrow cp-eyebrow--dark cp-gap">Demo orders · this session</p>
          <ul className="cp-orders">
            {s.demoOrders.map((o) => (
              <li key={o.id}>
                <span className="cp-o-ref">{o.id}</span>
                <span><Status kind="demo">Submitted — demo</Status></span>
                <span><span className="cp-o-k">Planned delivery </span>Not scheduled</span>
                <span><b>{money(demoPriced(o).net)}</b> <span className="cp-o-k">excl. VAT</span></span>
                <span><button type="button" className="cp-link" onClick={() => d({ type: 'openOrder', id: o.id })}>View details <Icon.arrow /></button></span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

/* ——— 03 New order ——— */
export function NewOrder({ s, d }: P) {
  const dr = s.draft;
  const pr = priceQuantities(AGREEMENT, dr.qty);
  if (dr.stage === 'done') {
    return (
      <div className="cp-screen">
        <div className="cp-done" role="status">
          <i><Icon.check /></i>
          <Heading>Demo order submitted.</Heading>
          <p>{s.lastOrder} was created for demonstration purposes only. No real order was placed and nothing was sent.</p>
          <div className="cp-actions">
            <button type="button" className="cp-btn cp-btn--primary" onClick={() => d({ type: 'go', screen: 'orders', order: s.lastOrder })}>View in My orders</button>
            <button type="button" className="cp-btn" onClick={() => d({ type: 'newDraft' })}>Start another order</button>
          </div>
        </div>
      </div>
    );
  }
  const review = dr.stage === 'review';
  return (
    <div className="cp-screen">
      <Heading sub={<>Ordering as <b>Northgate Clinic</b> · Agreement <b>{AGREEMENT}</b> · Net 30 days · 10% on eligible products</>}>{review ? 'Review your order' : 'New order'}</Heading>
      <div className="cp-order-grid">
        <div>
          {!review ? (
            <ul className="cp-products" aria-label="Products available under your agreement">
              {PRODUCTS.map((p) => {
                const q = dr.qty[p.sku] ?? 0;
                return (
                  <li key={p.sku} className={q > 0 ? 'is-in' : ''}>
                    <div className="cp-p-info">
                      <p><b>{p.sku}</b> · {productLabel(p.sku)}</p>
                      <p className="cp-p-price"><span className="cp-p-list">{money2(p.listPrice)}</span> <b>{money2(p.agreedPrice)}</b> <span>your {AGREEMENT} price{p.unit === '20-pack' ? ' per pack' : ''}</span></p>
                    </div>
                    {q === 0 ? (
                      <button type="button" className="cp-btn cp-btn--small" onClick={() => d({ type: 'qty', sku: p.sku, value: 1 })} aria-label={`Add ${p.sku} ${productLabel(p.sku)}`}>Add</button>
                    ) : (
                      <div className="cp-step" role="group" aria-label={`Quantity of ${p.sku}${p.unit === '20-pack' ? ' in packs' : ''}`}>
                        <button type="button" onClick={() => d({ type: 'qty', sku: p.sku, value: q - 1 })} aria-label={q === 1 ? `Remove ${p.sku}` : `Decrease ${p.sku}`}>−</button>
                        <input type="number" inputMode="numeric" min={0} max={999} value={q} aria-label={`${p.sku} quantity${p.unit === '20-pack' ? ' in packs' : ''}`}
                          onChange={(e) => d({ type: 'qty', sku: p.sku, value: Number(e.target.value) })} />
                        <button type="button" onClick={() => d({ type: 'qty', sku: p.sku, value: q + 1 })} aria-label={`Increase ${p.sku}`}>+</button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <Lines lines={pr.lines.map((l) => ({ sku: l.sku, qty: l.qty, unitPrice: l.agreedPrice, total: l.total }))} />
          )}

          <fieldset className="cp-pref" disabled={review}>
            <legend>Delivery preference</legend>
            <div className="cp-seg">
              {(['Morning', 'Afternoon', 'No preference'] as Pref[]).map((v) => (
                <label key={v} className={dr.pref === v ? 'is-on' : ''}>
                  <input type="radio" name="cp-pref" value={v} checked={dr.pref === v} onChange={() => d({ type: 'draft', patch: { pref: v } })} />{v}
                </label>
              ))}
            </div>
            <p className="cp-hint">A preference only. Delivery times are confirmed separately.</p>
            <label className="cp-check"><input type="checkbox" checked={dr.codes} onChange={(e) => d({ type: 'draft', patch: { codes: e.target.checked } })} /> Include product codes on delivery documents</label>
          </fieldset>
        </div>

        <aside className="cp-cart" aria-label="Order summary" aria-live="polite">
          <p className="cp-eyebrow cp-eyebrow--dark">Order summary</p>
          {pr.lines.length === 0 ? <p className="cp-empty">No products added yet.</p> : (
            <ul className="cp-cart-lines">
              {pr.lines.map((l) => <li key={l.sku}><span>{l.sku} × {unitLabel(l.sku, l.qty)}</span><b>{money2(l.total)}</b></li>)}
            </ul>
          )}
          <Summary list={pr.list} discount={pr.discount} net={pr.net} />
          <p className="cp-terms">Payment terms: Net 30 days</p>
          {dr.error && <p className="cp-error" role="alert">{dr.error}</p>}
          {!review ? (
            <button type="button" className="cp-btn cp-btn--primary cp-btn--block" onClick={() => d({ type: 'draft', patch: pr.lines.length ? { stage: 'review', error: '' } : { error: 'Add at least one product before reviewing your order.' } })}>Review order</button>
          ) : (
            <div className="cp-actions cp-actions--stack">
              <button type="button" className="cp-btn cp-btn--primary cp-btn--block" onClick={() => d({ type: 'submitOrder' })}>Submit demo order</button>
              <button type="button" className="cp-btn cp-btn--block" onClick={() => d({ type: 'draft', patch: { stage: 'edit' } })}>Edit order</button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

/* ——— 04 Documents ——— */
type Doc = { id: string; type: string; related: string; available: boolean; note?: string };
export function Documents({ s, d }: P) {
  const groups: { name: string; docs: Doc[] }[] = [
    { name: 'Commercial agreements', docs: [{ id: `Supply agreement ${AGREEMENT}`, type: 'Agreement', related: AGREEMENT, available: true }] },
    { name: 'Order documents', docs: [{ id: `Order summary ${MD.id}`, type: 'Order summary', related: MD.id, available: true }, ...s.demoOrders.map((o) => ({ id: `Order summary ${o.id}`, type: 'Order summary · demo', related: o.id, available: true }))] },
    { name: 'Delivery documents', docs: [{ id: `Delivery note ${MD.id}`, type: 'Delivery note', related: MD.id, available: false, note: 'Available after dispatch' }] },
  ];
  return (
    <div className="cp-screen">
      <Heading sub="Northgate Clinic · documents shared with you">Documents</Heading>
      <div className={`cp-docs ${s.doc ? 'has-preview' : ''}`}>
        <div className="cp-doc-list">
          {groups.map((g) => (
            <section key={g.name} aria-label={g.name}>
              <p className="cp-eyebrow cp-eyebrow--dark">{g.name}</p>
              <ul>
                {g.docs.map((doc) => (
                  <li key={doc.id} className={s.doc === doc.id ? 'is-open' : ''}>
                    <Icon.documents />
                    <p><b>{doc.id}</b><span>{doc.type} · {doc.related}</span></p>
                    {doc.available
                      ? <button type="button" className="cp-link" aria-pressed={s.doc === doc.id} onClick={() => d({ type: 'openDoc', id: s.doc === doc.id ? null : doc.id })}>{s.doc === doc.id ? 'Close' : 'View'}</button>
                      : <span className="cp-unavail">{doc.note}</span>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        {s.doc && <DocPreview id={s.doc} s={s} onClose={() => d({ type: 'openDoc', id: null })} />}
      </div>
    </div>
  );
}
function DocPreview({ id, s, onClose }: { id: string; s: State; onClose: () => void }) {
  const isAgreement = id.startsWith('Supply agreement');
  const demo = s.demoOrders.find((o) => id.endsWith(o.id));
  return (
    <article className="cp-paper" aria-label={`Preview: ${id}`}>
      <div className="cp-paper-bar"><p>Synthetic demonstration document</p><button type="button" className="cp-link" onClick={onClose}>Close preview</button></div>
      {isAgreement ? (
        <>
          <p className="cp-paper-t">Supply agreement {AGREEMENT}</p>
          <p className="cp-paper-m">Northgate Clinic · Currency EUR · Prices exclude VAT</p>
          <table className="cp-paper-table">
            <thead><tr><th>Product</th><th>List price</th><th>Agreed price</th></tr></thead>
            <tbody>{PRODUCTS.map((p) => <tr key={p.sku}><td><b>{p.sku}</b> {productLabel(p.sku)}{p.unit === '20-pack' ? ', per pack' : ''}</td><td>{money2(p.listPrice)}</td><td>{money2(p.agreedPrice)}</td></tr>)}</tbody>
          </table>
          <dl className="cp-paper-dl"><div><dt>Contractual discount</dt><dd>10% on PS-12 and IS-120</dd></div><div><dt>Payment terms</dt><dd>Net 30 days</dd></div></dl>
        </>
      ) : demo ? (
        <>
          <p className="cp-paper-t">Order summary {demo.id}</p>
          <p className="cp-paper-m">Northgate Clinic · Demo order · not placed</p>
          <PaperLines lines={demoPriced(demo).lines.map((l) => ({ sku: l.sku, qty: l.qty, unitPrice: l.agreedPrice, total: l.total }))} totals={demoPriced(demo)} />
        </>
      ) : (
        <>
          <p className="cp-paper-t">Order summary {MD.id}</p>
          <p className="cp-paper-m">Northgate Clinic · Agreement {AGREEMENT} · Net 30 days · Planned delivery {MD.delivery} · Preferred window: morning</p>
          <PaperLines lines={mdLines} totals={MD} />
          <p className="cp-paper-m">Delivery documents to include product codes.</p>
        </>
      )}
    </article>
  );
}
function PaperLines({ lines, totals }: { lines: { sku: string; qty: number; unitPrice: number; total: number }[]; totals: { list: number; discount: number; net: number } }) {
  return (
    <table className="cp-paper-table">
      <thead><tr><th>Product</th><th>Qty</th><th>Unit</th><th>Total</th></tr></thead>
      <tbody>
        {lines.map((l) => <tr key={l.sku}><td><b>{l.sku}</b> {productLabel(l.sku)}</td><td>{unitLabel(l.sku, l.qty)}</td><td>{money2(l.unitPrice)}</td><td>{money2(l.total)}</td></tr>)}
        <tr className="cp-paper-sub"><td colSpan={3}>List price subtotal</td><td>{money2(totals.list)}</td></tr>
        <tr className="cp-paper-sub"><td colSpan={3}>Agreement discount {AGREEMENT}, 10%</td><td>−{money2(totals.discount)}</td></tr>
        <tr className="cp-paper-net"><td colSpan={3}>Net order value, excl. VAT</td><td>{money2(totals.net)}</td></tr>
      </tbody>
    </table>
  );
}

/* ——— 05 Requests ——— */
const REQ_TYPES: ReqType[] = ['Order change', 'Delivery inquiry', 'Document request', 'General inquiry'];
export function Requests({ s, d }: P) {
  const r = s.req;
  const orderOptions = [MD.id, ...s.demoOrders.map((o) => o.id)];
  const withOrder = r.type === 'Order change' || r.type === 'Delivery inquiry';
  const textLabel = { 'Order change': 'What would you like to change?', 'Delivery inquiry': 'Your question about the delivery', 'Document request': '', 'General inquiry': 'Your message' }[r.type];
  return (
    <div className="cp-screen">
      <Heading sub="Requests go straight to your account team, with the right order attached.">Requests</Heading>
      <div className="cp-req-grid">
        <form className="cp-form" noValidate onSubmit={(e) => { e.preventDefault(); d({ type: 'submitRequest' }); }}>
          <fieldset>
            <legend>Request type</legend>
            <div className="cp-seg cp-seg--wrap">
              {REQ_TYPES.map((t) => (
                <label key={t} className={r.type === t ? 'is-on' : ''}>
                  <input type="radio" name="cp-req-type" value={t} checked={r.type === t} onChange={() => d({ type: 'req', patch: { type: t, error: '', done: false } })} />{t}
                </label>
              ))}
            </div>
          </fieldset>
          {withOrder && (
            <label className="cp-field"><span>Related order</span>
              <select value={r.order} onChange={(e) => d({ type: 'req', patch: { order: e.target.value } })}>
                {orderOptions.map((o) => <option key={o} value={o}>{o === MD.id ? `${o} · On track · ${MD.delivery}` : `${o} · demo`}</option>)}
              </select>
            </label>
          )}
          {r.type === 'Document request' ? (
            <label className="cp-field"><span>Which document?</span>
              <select value={r.doc} onChange={(e) => d({ type: 'req', patch: { doc: e.target.value } })}>
                <option>Supply agreement {AGREEMENT}</option>
                <option>Order summary {MD.id}</option>
                <option>Delivery note {MD.id} (after dispatch)</option>
              </select>
            </label>
          ) : (
            <label className="cp-field"><span>{textLabel}</span>
              <textarea rows={3} value={r.text} aria-invalid={!!r.error} aria-describedby={r.error ? 'cp-req-err' : undefined}
                onChange={(e) => d({ type: 'req', patch: { text: e.target.value, error: '', done: false } })} />
            </label>
          )}
          <label className="cp-field"><span>Additional notes <em>optional</em></span>
            <input type="text" value={r.notes} onChange={(e) => d({ type: 'req', patch: { notes: e.target.value } })} />
          </label>
          {r.error && <p className="cp-error" id="cp-req-err" role="alert">{r.error}</p>}
          {r.type === 'Order change' && <p className="cp-hint">Your order stays as confirmed until the change is agreed.</p>}
          <button type="submit" className="cp-btn cp-btn--primary">Submit demo request</button>
          {r.done && <p className="cp-ok" role="status">Demo request recorded. No real request was sent and no one has received it.</p>}
        </form>
        <section className="cp-history" aria-label="Your requests">
          <p className="cp-eyebrow cp-eyebrow--dark">Your requests · this session</p>
          {s.requests.length === 0 ? <p className="cp-empty">No requests yet.</p> : (
            <ul>
              {[...s.requests].reverse().map((q) => (
                <li key={q.id}><p><b>{q.type}</b>{q.order && <span> · {q.order}</span>}</p><p className="cp-h-sum">{q.summary}</p><Status kind="demo">Submitted — demo</Status></li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
