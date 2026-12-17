// Ported from the "From scattered to structured" Motion film. Runs against the small kit in ../runtime.ts.
/* eslint-disable */
export default function (kit) {
// One request, followed from a crowded desk to a working platform. Every scene stages these same pieces.
window.W = window.W || {};
Object.assign(W, {
  // The fragments of stage one: size, place on the desk (cx, cy, rot), the place they recede to, and what they become.
  FR: [
    { id: 'sheet', k: 'sheet', w: 480, h: 290, s1: [520, 500, -7], g: [1700, 830, 5], to: 'inv' },
    { id: 'doc', k: 'doc', w: 300, h: 380, s1: [1620, 650, 5], g: [230, 860, 6], to: 'contract' },
    { id: 'mail2', k: 'mail', w: 420, h: 240, s1: [700, 790, 6], g: [270, 300, -6], to: 'cust' },
    { id: 'cal', k: 'cal', w: 340, h: 150, s1: [1240, 320, -4], g: [1700, 300, -5], to: 'sched' },
    { id: 'note', k: 'note', w: 250, h: 250, s1: [1450, 460, 8], g: [1600, 120, 8] },
    { id: 'rem', k: 'rem', w: 380, h: 110, s1: [380, 850, 3], g: [300, 1080, 6] },
    { id: 't1', k: 'toast', w: 380, h: 84, s1: [1330, 905, -2], g: [1350, 1100, -4] },
    { id: 't2', k: 'toast2', w: 460, h: 84, s1: [840, 300, 2], g: [760, 100, 3] },
  ],
  E: { w: 760, h: 440, s1: [1010, 610, -3, 0.72], s2: [600, 600, 0, 1.12] },
  R: { w: 560, h: 440, s2: [1440, 600], k2: 1.08, s3: [960, 600] },
  // Where each extracted value starts on the email (left x, centre y, in the email's own pixels).
  SRC: [[112, 81], [40, 277], [40, 277], [40, 323], [40, 369]],
  CW: 440, CH: 190,
  CARDS: { cust: { c: [330, 380] }, contract: { c: [330, 764] }, sched: { c: [1590, 380] }, inv: { c: [1590, 700] } },
  // One link per record. Each leaves its field at the record's edge and meets the card at its centre:
  // a straight run where the card sits level with the field, one clean elbow where it does not.
  LINKS: [
    { k: 0, to: 'cust', d: 'M680 508H615V380H550', a: [680, 508], b: [550, 380] },
    { k: 4, to: 'contract', d: 'M680 764H550', a: [680, 764], b: [550, 764] },
    { k: 2, to: 'sched', d: 'M1240 636H1305V380H1370', a: [1240, 636], b: [1370, 380] },
    { k: 3, to: 'inv', d: 'M1240 700H1370', a: [1240, 700], b: [1370, 700] },
  ],
  put(el, w, h, cx, cy, rot, s) {
    el.style.width = w + 'px';
    el.style.height = h + 'px';
    el.style.transform = 'translate(' + (cx - w / 2).toFixed(1) + 'px,' + (cy - h / 2).toFixed(1) + 'px) rotate(' + (rot || 0).toFixed(2) + 'deg) scale(' + (s == null ? 1 : s).toFixed(4) + ')';
  },
  grid(cls) {
    return '<svg class="art ' + cls + '" viewBox="0 0 1920 1080"><defs><pattern id="' + cls + '-p" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" style="fill:none;stroke:var(--glacier);stroke-width:1.5"/></pattern></defs>' +
      '<rect width="1920" height="1080" fill="url(#' + cls + '-p)"/></svg>';
  },
  // The supporting desk items. Each carries real, consistent working information (see docs/business-universe);
  // none of it is filler. All of it predates Mara's 09:42 email.
  art(d) {
    const w = d.w, h = d.h;
    const T = (x, y, str, o) => { o = o || {};
      return '<text x="' + x + '" y="' + y + '"' + (o.end ? ' text-anchor="end"' : '') + (o.rot ? ' transform="rotate(' + o.rot + ' ' + x + ' ' + y + ')"' : '') +
        ' style="font-family:var(--sans);font-size:' + (o.s || 14) + 'px;font-weight:' + (o.wt || 500) + ';fill:' + (o.c || 'var(--second)') + (o.ls ? ';letter-spacing:' + o.ls : '') + '">' + str + '</text>'; };
    let b = '';
    if (d.k === 'mail') {
      // An earlier email, read but not yet answered: the reason for "Call Westbrook back".
      b = '<rect width="' + w + '" height="56" style="fill:var(--a-mail-t)"/><rect width="' + w + '" height="4" style="fill:var(--a-mail)"/><circle cx="30" cy="28" r="15" style="fill:var(--second)"/>' + T(30, 33, 'DO', { s: 12, wt: 700, c: 'var(--ground)', end: false }).replace('x="30"', 'x="21"') +
        T(56, 25, 'Daniel Okafor', { s: 15, wt: 700 }) + T(56, 44, 'Westbrook Hospital · Procurement', { s: 12.5, c: 'var(--stext)' }) + T(w - 18, 25, 'Yesterday 16:20', { s: 12.5, c: 'var(--stext)', end: true }) +
        T(24, 96, 'Re: Infusion set pricing', { s: 22, wt: 700 }) +
        T(24, 134, 'Could you call me back?', { s: 20, wt: 400 }) +
        '<rect x="24" y="' + (h - 46) + '" width="84" height="28" rx="4" style="fill:var(--second)"/>' + T(66, h - 27, 'Reply', { s: 13, wt: 500, c: 'var(--ground)' }).replace('x="66"', 'x="49"');
    } else if (d.k === 'note') {
      // A working note from earlier this morning.
      b = '<rect x="' + (w / 2 - 42) + '" y="0" width="84" height="18" style="fill:color-mix(in srgb, var(--a-note) 30%, var(--a-note-t))"/>' +
        T(24, 56, 'Today', { s: 21, wt: 700, rot: -1.5 }) +
        T(24, 112, 'Review PO-5512', { s: 24, rot: -1 }) + T(24, 168, 'Confirm MD-0932 Fri', { s: 24, rot: -0.8 });
    } else if (d.k === 'sheet') {
      // Stock levels at the start of the day: nothing yet reserved for MD-2048.
      const cols = [[18, 'SKU'], [128, 'Product'], [w - 18, 'In stock', 1]];
      const rows = [['IP-200', 'Infusion pump', '52'], ['PS-12', 'Pump stand', '18'], ['SP-10', 'Syringe pump', '14']];
      b = '<rect width="' + w + '" height="52" style="fill:var(--a-sheet-t)"/><rect width="' + w + '" height="5" style="fill:var(--a-sheet)"/><path d="M0 52H' + w + '" style="stroke:color-mix(in srgb, var(--a-sheet) 45%, var(--a-sheet-t));stroke-width:1.5"/>' + cols.map((c) => T(c[0], 36, c[1], { s: 20, wt: 700, c: 'var(--second)', end: c[2] })).join('');
      rows.forEach((r, i) => { const y = 52 + i * 76 + 48;
        b += T(18, y, r[0], { s: 22, wt: 700 }) + T(128, y, r[1], { s: 22, wt: 400 }) + T(w - 18, y, r[2], { s: 22, wt: 400, end: 1 }); });
      for (let r = 1; r < 3; r++) b += '<path d="M0 ' + (52 + r * 76) + 'H' + w + '" style="stroke:var(--hair);stroke-width:1.5"/>';
    } else if (d.k === 'doc') {
      // The page of the supply agreement that will matter later: where deliveries may go.
      b = T(28, 54, 'Supply agreement', { s: 26, wt: 700 }) + T(28, 88, 'SA-17 · Westbrook', { s: 19, c: 'var(--stext)' }) +
        '<path d="M28 112H' + (w - 28) + '" style="stroke:var(--hair);stroke-width:1.5"/>' +
        T(28, 156, '4  Delivery sites', { s: 21, wt: 700 }) + T(28, 196, 'Main building, Dock B', { s: 19, wt: 400 }) + T(28, 232, 'Outpatient centre, Gate 2', { s: 19, wt: 400 }) +
        T(28, 284, 'Other sites need', { s: 19, wt: 400 }) + T(28, 312, 'written approval.', { s: 19, wt: 400 }) +
        '<path d="M' + (w - 36) + ' 0V36H' + w + '" style="fill:var(--a-doc-t);stroke:var(--a-doc);stroke-width:1.5"/><rect width="5" height="' + h + '" style="fill:var(--a-doc)"/>';
    }
    return '<svg class="lay" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + b + '</svg>';
  },
  frag(cls, f) {
    let inner, kind = '';
    if (f.k === 'cal') inner = '<div class="lay" style="left:0;top:0;bottom:0;width:88px;background:var(--a-cal-t);border-right:5px solid var(--a-cal)"></div><div class="dot" style="left:36px;top:42px;background:var(--a-cal)"></div>' +
      '<div class="words" style="left:112px;top:32px;width:210px;gap:4px"><p class="c-title" style="font-size:28px">Route planning</p><p class="c-meta">Thursday, 08:00</p></div>';
    else if (f.k === 'rem') { kind = ' ice'; inner = '<div class="box" style="left:28px;top:40px"></div><div class="words" style="left:80px;top:34px;width:300px"><p class="c-title" style="font-size:28px">Call Westbrook back</p></div>'; }
    else if (f.k === 'toast') { kind = ' ink'; inner = '<div class="dot" style="left:28px;top:36px;background:var(--accent)"></div><div class="words" style="left:58px;top:23px;width:316px"><p class="c-title" style="font-size:27px;font-weight:500">New email · Westbrook</p></div>'; }
    else if (f.k === 'toast2') inner = '<div class="dot" style="left:28px;top:36px;background:var(--main)"></div><div class="words" style="left:58px;top:22px;width:390px"><p class="c-title" style="font-size:28px;font-weight:500">Invoice INV-207 is overdue</p></div>';
    else inner = W.art(f);
    return '<div class="sheet ' + cls + kind + (f.k === 'note' ? ' is-note' : '') + '" style="overflow:hidden">' + inner + '</div>';
  },
  email(cls) {
    return '<div class="sheet ' + cls + '"><div class="mail-av">ML</div>' +
      '<div class="words" style="left:112px;top:30px;gap:0;align-items:flex-start"><p class="m-name">Mara Lindqvist</p><p class="m-co"><i class="hl"></i>Westbrook Hospital</p></div>' +
      '<div class="words" style="right:40px;top:30px"><p class="m-time">09:42</p></div><div class="m-rule" style="top:128px"></div>' +
      '<div class="words" style="left:40px;top:146px;width:680px"><p class="m-subj">Delivery change for order MD-2048</p></div>' +
      '<div class="words m-body" style="left:40px;top:208px;width:680px;gap:0"><p class="m-line">Hi team,</p>' +
      '<p class="m-line"><i class="hl"></i>Could we move order MD-2048 to Friday?</p>' +
      '<p class="m-line"><i class="hl"></i>It is the 40 infusion pumps we ordered.</p>' +
      '<p class="m-line"><i class="hl"></i>Please deliver to our new surgical wing.</p></div></div>';
  },
  record(cls) {
    const rows = [['Customer', 'Westbrook Hospital'], ['Order', 'MD-2048'], ['Change', 'Deliver on Friday'], ['Items', '40 infusion pumps'], ['Address', 'New surgical wing']];
    return '<div class="sheet rec ' + cls + '"><div class="words" style="left:32px;top:24px;width:300px"><p class="r-title">Delivery change</p></div>' +
      '<div class="words" style="right:28px;top:24px;align-items:flex-end"><span class="chip ' + cls + '-st">New</span></div><div class="r-rule"></div>' +
      rows.map((r, k) => '<div class="r-row" style="top:' + (96 + k * 64) + 'px"><p class="r-lab">' + r[0] + '</p><p class="r-val ' + cls + '-v">' + r[1] + '</p><i class="r-ph ' + cls + '-ph"></i></div>').join('') + '</div>';
  },
  card(cls, key) {
    const t = {
      cust: ['Customer', 'Westbrook Hospital', 'Key account since 2021'],
      contract: ['Contract', 'Agreement SA-17', 'Two approved sites'],
      sched: ['Schedule', 'Route 3, Thursday', 'Truck 2, 08:00'],
      inv: ['Inventory', 'Infusion pump IP-200', '52 in stock'],
    }[key];
    return '<div class="sheet rel ' + cls + ' ' + cls + '-' + key + '"><i class="c-flag ' + cls + '-flag" style="transform:scaleY(0)"></i><p class="c-lab">' + t[0] + '</p><p class="c-title ' + cls + '-ti">' + t[1] + '</p><p class="c-meta ' + cls + '-me">' + t[2] + '</p></div>';
  },
  // Relationships are drawn in slate: each line runs from a field to the record it concerns.
  links(cls) {
    return '<g class="' + cls + '-links">' + W.LINKS.map((l) => {
      return '<path class="' + cls + '-ln" pathLength="1" stroke-dasharray="1 1" d="' + l.d + '" style="fill:none;stroke:var(--main);stroke-width:3;stroke-linejoin:round"/>' +
        '<circle class="' + cls + '-start" cx="' + l.a[0] + '" cy="' + l.a[1] + '" r="5" style="fill:var(--main)"/>' +
        '<circle class="' + cls + '-end" cx="' + l.b[0] + '" cy="' + l.b[1] + '" r="6" style="fill:var(--main)"/>';
    }).join('') + '</g>';
  },
  flip(el, t, at, a, b) {
    const d = Math.abs(t - at);
    el.textContent = t < at ? a : b;
    el.style.opacity = d < 0.25 ? (d / 0.25).toFixed(3) : 1;
  },
});
}
