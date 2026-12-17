/*
 * Canonical demonstration data, read straight from the business-universe reference
 * (docs/business-universe/MASTER_DATA.json) so the website and the documentation can't drift apart.
 * Commercial figures are derived here from quantities and prices, never typed in by hand.
 */
import master from '../../docs/business-universe/MASTER_DATA.json';

type Line = { sku: string; ordered: number; reserved: number; unit: string };

const products = Object.fromEntries(master.products.map((p) => [p.sku, p.name]));
const listPrice = Object.fromEntries(master.pricing.list.map((p) => [p.sku, p.listPrice]));
const agreed = (agreement: string, sku: string) => master.pricing.agreed.find((p) => p.agreement === agreement && p.sku === sku)?.agreedPrice;

export const customers = Object.fromEntries(master.customers.map((c) => [c.id, c]));

/** The three open orders, in the order the business lists them. */
export const openOrders = (['MD-2048', 'MD-1187', 'MD-0932'] as const).map((id) => {
  const o = master.orders.find((x) => x.id === id)!;
  const delivery = typeof o.delivery === 'string' ? o.delivery : `${o.delivery.requested}, provisional`;
  return { id, customer: customers[o.customer].name, delivery, status: o.status as string };
});

/** One order with its lines priced under its agreement, and totals derived from them. */
export function pricedOrder(id: string) {
  const o = master.orders.find((x) => x.id === id) as (typeof master.orders)[number] & { lines: Line[]; agreement: string; contact: string; paymentTerms: string; route: string };
  const agreement = master.agreements.find((a) => a.id === o.agreement) as { id: string; paymentTerms: string; discount: { percent: number }; pricesExcludeVat: boolean };
  const lines = o.lines.map((l) => {
    const unitPrice = agreed(o.agreement, l.sku) ?? listPrice[l.sku];
    return { ...l, name: products[l.sku], listPrice: listPrice[l.sku], unitPrice, total: l.ordered * unitPrice };
  });
  const list = lines.reduce((s, l) => s + l.ordered * l.listPrice, 0);
  const net = lines.reduce((s, l) => s + l.total, 0);
  const customer = customers[o.customer] as (typeof master.customers)[number] & { preferredDeliveryWindow?: string; customerNote?: string };
  return {
    id: o.id,
    customer: customer.name,
    contact: o.contact,
    delivery: o.delivery as string,
    route: o.route,
    status: o.status,
    agreement: agreement.id,
    paymentTerms: agreement.paymentTerms.replace(' days', ''),
    discountPercent: agreement.discount.percent,
    excludesVat: agreement.pricesExcludeVat,
    preference: customer.preferredDeliveryWindow?.replace(/^Monday /, '').replace(/ \(.*\)$/, '') ?? '',
    note: customer.customerNote ?? '',
    lines,
    list,
    discount: list - net,
    net,
  };
}

const eur = (n: number, decimals: 0 | 2) => '€' + n.toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
/** €162 for whole amounts, €40.50 otherwise. */
export const money = (n: number) => eur(n, Number.isInteger(n) ? 0 : 2);

/* ——— Customer Portal helpers (Transformation 03) ——— */

/** Products a customer can order online under an agreement: only those with verified agreed prices. */
export function agreementProducts(agreementId: string) {
  return master.pricing.agreed
    .filter((p) => p.agreement === agreementId)
    .map((p) => {
      const list = master.pricing.list.find((l) => l.sku === p.sku)!;
      return { sku: p.sku, name: products[p.sku], unit: list.unit, listPrice: list.listPrice, agreedPrice: p.agreedPrice };
    });
}

/** Prices a set of quantities under an agreement. The discount is the gap between list and agreed price, applied once. */
export function priceQuantities(agreementId: string, qty: Record<string, number>) {
  const lines = agreementProducts(agreementId)
    .filter((p) => (qty[p.sku] ?? 0) > 0)
    .map((p) => ({ ...p, qty: qty[p.sku], total: qty[p.sku] * p.agreedPrice }));
  const list = lines.reduce((s, l) => s + l.qty * l.listPrice, 0);
  const net = lines.reduce((s, l) => s + l.total, 0);
  return { lines, list, discount: list - net, net };
}

/** €4,320.00 — always two decimals, for documents and order summaries. */
export const money2 = (n: number) => eur(n, 2);

/* ——— Commercial intelligence helpers (Transformation 04) ——— */

/** Whole cents, so 80 × (40.50 − 29.25) is exactly 900 and never 899.9999. */
const cents = (eurAmount: number) => Math.round(eurAmount * 100);

function lineFigures(quantity: number, agreedPrice: number, unitCost: number) {
  const value = quantity * cents(agreedPrice);
  const profit = quantity * (cents(agreedPrice) - cents(unitCost));
  return { quantity, agreedPrice, unitCost, value: value / 100, profit: profit / 100, margin: profit / value };
}

/**
 * The IS-120 line of Northgate's open order MD-1187 against the previous completed IS-120 order under SA-24.
 * Quantity and agreed price for MD-1187 come from the order and the agreement; only unit costs are new (extension).
 * Previous figures are historical; current gross profit is an estimate (the order is open).
 */
export function is120Comparison() {
  const h = master.commercialHistory;
  const order = pricedOrder(h.currentOrder.orderId);
  const line = order.lines.find((l) => l.sku === h.previousOrder.line.sku)!;
  const previous = lineFigures(h.previousOrder.line.quantity, h.previousOrder.line.agreedPrice, h.previousOrder.line.unitCost);
  const current = lineFigures(line.ordered, line.unitPrice, h.currentOrder.line.unitCost);
  const change = (a: number, b: number) => (b - a) / a;
  return {
    sku: line.sku,
    product: line.name,
    orderId: order.id,
    customer: order.customer,
    agreement: order.agreement,
    previous,
    current,
    valueChange: change(previous.value, current.value),
    profitChange: change(previous.profit, current.profit),
    scenario: h.scenario.costRange,
  };
}

/** A hypothetical next order: same quantity and agreed price as MD-1187's line, only the unit cost varies. */
export const scenarioLine = (quantity: number, agreedPrice: number, unitCost: number) => lineFigures(quantity, agreedPrice, unitCost);

/** 37.0% — margins to one decimal. */
export const pct1 = (r: number) => (Math.round(r * 1000) / 10).toFixed(1) + '%';
/** +33% / −20% — relative changes, whole percent, with a true minus sign. */
export const signedPct = (r: number) => (r >= 0 ? '+' : '−') + Math.round(Math.abs(r) * 100) + '%';
