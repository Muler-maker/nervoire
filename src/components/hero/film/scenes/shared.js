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
    { id: 'note', k: 'note', w: 250, h: 250, s1: [1450, 460, 8], g: [1600, 120, 10] },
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
      b = '<rect width="' + w + '" height="56" style="fill:var(--glacier)"/><circle cx="30" cy="28" r="15" style="fill:var(--second)"/>' + T(30, 33, 'DO', { s: 12, wt: 700, c: 'var(--ground)', end: false }).replace('x="30"', 'x="21"') +
        T(56, 25, 'Daniel Okafor', { s: 15, wt: 700 }) + T(56, 44, 'Westbrook Hospital · Procurement', { s: 12.5, c: 'var(--main)' }) + T(w - 18, 25, 'Yesterday 16:20', { s: 12.5, c: 'var(--main)', end: true }) +
        T(24, 86, 'Re: Infusion set pricing for 2027', { s: 15, wt: 700 }) +
        T(24, 114, 'Hi, could you call me back about the', { s: 13.5, wt: 400 }) + T(24, 136, 'IS-120 infusion set pricing? I am in the', { s: 13.5, wt: 400 }) + T(24, 158, 'office until 17:00. Thanks, Daniel', { s: 13.5, wt: 400 }) +
        '<rect x="24" y="' + (h - 46) + '" width="84" height="28" rx="5" style="fill:var(--second)"/>' + T(66, h - 27, 'Reply', { s: 13, wt: 500, c: 'var(--ground)' }).replace('x="66"', 'x="49"');
    } else if (d.k === 'note') {
      // A working note from earlier this morning.
      b = '<rect x="' + (w / 2 - 42) + '" y="0" width="84" height="18" style="fill:var(--glacier)"/>' +
        T(24, 56, 'Today', { s: 21, wt: 700, rot: -1.5 }) +
        T(24, 104, 'Review PO-5512', { s: 20, rot: -1 }) + T(24, 146, 'Follow up INV-207', { s: 20, rot: 0.6 }) + T(24, 188, 'Confirm MD-0932 Fri', { s: 20, rot: -0.8 }) +
        '<ellipse cx="102" cy="97" rx="94" ry="25" transform="rotate(-4 102 97)" style="fill:none;stroke:var(--accent);stroke-width:3"/>';
    } else if (d.k === 'sheet') {
      // Stock levels at the start of the day: nothing yet reserved for MD-2048.
      const cols = [[14, 'SKU'], [96, 'Product'], [330, 'In stock', 1], [404, 'Reserved', 1], [470, 'Available', 1]];
      const rows = [['IP-200', 'Infusion pump', '52', '0', '52'], ['PS-12', 'Pump stand', '18', '4', '14'], ['VM-40', 'Vital signs monitor', '9', '2', '7'],
        ['SP-10', 'Syringe pump', '14', '0', '14'], ['IS-120', 'Infusion set, 20 pk', '260', '80', '180'], ['BP-05', 'Battery pack', '6', '6', '0']];
      b = '<rect width="' + w + '" height="40" style="fill:var(--main)"/>' + cols.map((c) => T(c[0], 26, c[1], { s: 13.5, wt: 700, c: 'var(--ground)', end: c[2] })).join('');
      b += '<rect x="408" y="41" width="' + (w - 409) + '" height="38" style="fill:var(--note)"/>';
      rows.forEach((r, i) => { const y = 40 + i * 40 + 26;
        b += T(14, y, r[0], { s: 14, wt: 700 }) + T(96, y, r[1], { s: 14, wt: 400 }) + [2, 3, 4].map((k) => T(cols[k][0], y, r[k], { s: 14, wt: k === 4 ? 700 : 400, end: 1, c: r[k] === '0' && k === 4 ? 'var(--accent)' : 'var(--second)' })).join(''); });
      for (let r = 1; r < 7; r++) b += '<path d="M0 ' + (40 + r * 40) + 'H' + w + '" style="stroke:var(--hair);stroke-width:1"/>';
      [86, 262, 338, 408].forEach((x) => { b += '<path d="M' + x + ' 40V' + h + '" style="stroke:var(--hair);stroke-width:1"/>'; });
    } else if (d.k === 'doc') {
      // The page of the supply agreement that will matter later: where deliveries may go.
      b = T(28, 46, 'Supply agreement', { s: 20, wt: 700 }) + T(28, 70, 'SA-17 · Westbrook Hospital', { s: 13.5, c: 'var(--main)' }) +
        '<path d="M28 88H' + (w - 28) + '" style="stroke:var(--hair);stroke-width:1.5"/>' +
        T(28, 116, '4  Delivery sites', { s: 14.5, wt: 700 }) + T(28, 142, '4.1  Main building, Dock B', { s: 13, wt: 400 }) + T(28, 164, '4.2  Outpatient centre, Gate 2', { s: 13, wt: 400 }) +
        '<rect x="22" y="178" width="' + (w - 44) + '" height="28" rx="3" style="fill:color-mix(in srgb, var(--accent) 30%, var(--ground))"/>' + T(28, 197, 'Other sites need written approval.', { s: 13, wt: 500 }) +
        T(28, 240, '5  Lead time', { s: 14.5, wt: 700 }) + T(28, 266, 'Standard delivery: 2 working days', { s: 13, wt: 400 }) +
        T(28, 308, '6  Technical service', { s: 14.5, wt: 700 }) + T(28, 334, 'Installation and annual maintenance', { s: 13, wt: 400 }) +
        '<path d="M' + (w - 36) + ' 0V36H' + w + '" style="fill:var(--glacier)"/>';
    }
    return '<svg class="lay" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + b + '</svg>';
  },
  frag(cls, f) {
    let inner, kind = '';
    if (f.k === 'cal') inner = '<div class="lay" style="left:0;top:0;bottom:0;width:88px;background:var(--second)"></div><div class="dot" style="left:38px;top:42px;background:var(--accent)"></div>' +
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
