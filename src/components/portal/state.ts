/*
 * Demo state for the Customer Portal. Everything here is local to this component and to the visitor's
 * session: nothing is stored or sent anywhere. Canonical records (MD-1187, SA-24) are never modified;
 * visitor-created orders and requests are kept separately and clearly marked as demo records.
 */

export type Screen = 'overview' | 'orders' | 'new' | 'documents' | 'requests';
export type Pref = 'Morning' | 'Afternoon' | 'No preference';
export type ReqType = 'Order change' | 'Delivery inquiry' | 'Document request' | 'General inquiry';

export type DemoOrder = { id: string; qty: Record<string, number>; pref: Pref; codes: boolean };
export type DemoRequest = { id: string; type: ReqType; order: string; summary: string };

export type State = {
  screen: Screen;
  order: string | null;                // order open in My orders (null = list)
  draft: { qty: Record<string, number>; pref: Pref; codes: boolean; stage: 'edit' | 'review' | 'done'; error: string };
  demoOrders: DemoOrder[];
  lastOrder: string | null;
  doc: string | null;                  // document open in the preview
  req: { type: ReqType; order: string; text: string; notes: string; doc: string; error: string; done: boolean };
  requests: DemoRequest[];
  focusKey: number;                    // bumps when the main heading should take focus
};

export const initialState: State = {
  screen: 'overview',
  order: null,
  draft: { qty: { 'PS-12': 0, 'IS-120': 0 }, pref: 'Morning', codes: true, stage: 'edit', error: '' },
  demoOrders: [],
  lastOrder: null,
  doc: null,
  req: { type: 'Order change', order: 'MD-1187', text: '', notes: '', doc: 'Supply agreement SA-24', error: '', done: false },
  requests: [],
  focusKey: 0,
};

export type Action =
  | { type: 'go'; screen: Screen; order?: string | null; doc?: string | null; reqType?: ReqType; reqOrder?: string }
  | { type: 'openOrder'; id: string | null }
  | { type: 'qty'; sku: string; value: number }
  | { type: 'draft'; patch: Partial<State['draft']> }
  | { type: 'submitOrder' }
  | { type: 'newDraft' }
  | { type: 'openDoc'; id: string | null }
  | { type: 'req'; patch: Partial<State['req']> }
  | { type: 'submitRequest' }
  | { type: 'reset' };

const clampQty = (v: number) => (Number.isFinite(v) ? Math.max(0, Math.min(999, Math.floor(v))) : 0);

export function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'go': {
      const next: State = { ...s, screen: a.screen, focusKey: s.focusKey + 1 };
      if (a.order !== undefined) next.order = a.order;
      if (a.doc !== undefined) next.doc = a.doc;
      if (a.reqType || a.reqOrder) next.req = { ...s.req, type: a.reqType ?? s.req.type, order: a.reqOrder ?? s.req.order, done: false, error: '' };
      return next;
    }
    case 'openOrder':
      return { ...s, order: a.id, focusKey: s.focusKey + 1 };
    case 'qty':
      return { ...s, draft: { ...s.draft, qty: { ...s.draft.qty, [a.sku]: clampQty(a.value) }, error: '' } };
    case 'draft':
      return { ...s, draft: { ...s.draft, ...a.patch } };
    case 'submitOrder': {
      if (!Object.values(s.draft.qty).some((q) => q > 0)) return { ...s, draft: { ...s.draft, stage: 'edit', error: 'Add at least one product before reviewing your order.' } };
      const id = `DEMO-${s.demoOrders.length + 1}`;
      return { ...s, demoOrders: [...s.demoOrders, { id, qty: { ...s.draft.qty }, pref: s.draft.pref, codes: s.draft.codes }], lastOrder: id, draft: { ...s.draft, stage: 'done' } };
    }
    case 'newDraft':
      return { ...s, draft: { ...initialState.draft } };
    case 'openDoc':
      return { ...s, doc: a.id };
    case 'req':
      return { ...s, req: { ...s.req, ...a.patch } };
    case 'submitRequest': {
      const r = s.req;
      const needsText = r.type !== 'Document request';
      if (needsText && r.text.trim().length < 5) return { ...s, req: { ...r, error: 'Please describe your request in a few words.' } };
      const summary = r.type === 'Document request' ? r.doc : r.text.trim();
      const order = r.type === 'Order change' || r.type === 'Delivery inquiry' ? r.order : '';
      return { ...s, requests: [...s.requests, { id: `REQ-DEMO-${s.requests.length + 1}`, type: r.type, order, summary }], req: { ...r, text: '', notes: '', error: '', done: true } };
    }
    case 'reset':
      return { ...initialState, focusKey: s.focusKey + 1 };
  }
}
