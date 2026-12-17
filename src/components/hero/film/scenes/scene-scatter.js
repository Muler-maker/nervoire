// Ported from the "From scattered to structured" Motion film. Runs against the small kit in ../runtime.ts.
/* eslint-disable */
export default function (kit) {
const { seg, eo, ei, eio, lerp, clamp01, TextFx } = kit;
kit.scene('scatter', {
  init(kit) {
    const order = ['sheet', 'doc', 'mail2', 'cal', 'note', 'rem'];
    const by = Object.fromEntries(W.FR.map((f) => [f.id, f]));
    kit.stage.append(kit.h('<div class="ground">' + W.grid('scatter-grid') + '<div class="layer scatter-desk">' +
      order.map((id) => W.frag('scatter-f scatter-f-' + id, by[id])).join('') + W.email('scatter-mail') +
      W.frag('scatter-f scatter-f-t1', by.t1) + W.frag('scatter-f scatter-f-t2', by.t2) + '</div>' +
      '<div class="words cap scatter-cap" style="left:140px;top:96px;width:1100px;gap:8px"><p class="kicker scatter-k">01  Complexity</p><h2 class="line scatter-l">Information everywhere.</h2></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.fr = W.FR.map((f) => ({ f, el: q('.scatter-f-' + f.id) }));
    Object.assign(this, { mail: q('.scatter-mail'), cap: q('.scatter-cap'), k: q('.scatter-k'), l: q('.scatter-l'), grid: q('.scatter-grid') });
    const r = kit.rng(5);
    this.drift = W.FR.map(() => ({ dx: (r() - 0.5) * 200, dy: 40 + r() * 90, dr: (r() - 0.5) * 12 }));
  },
  render(t) {
    this.grid.style.opacity = 0.45;
    // Everything is still settling; nothing has an order yet.
    const k = Math.pow(1 - clamp01((t + 1.2) / 6.2), 2.2);
    const rise = eio(seg(t, 3.6, 4.9));
    this.fr.forEach(({ f, el }, i) => {
      const d = this.drift[i];
      let x = f.s1[0] + d.dx * k, y = f.s1[1] + d.dy * k, op = 1;
      if (f.id === 't1' || f.id === 't2') {   // notifications keep arriving
        const a = eo(seg(t, f.id === 't1' ? 1.3 : 2.2, (f.id === 't1' ? 1.3 : 2.2) + 0.6));
        y = f.s1[1] + (1 - a) * 36; op = a;
      }
      W.put(el, f.w, f.h, x, y, f.s1[2] + d.dr * k + Math.sin(t * 1.1 + i) * 0.5 * k, 1);
      el.style.opacity = (op * lerp(1, 0.82, rise)).toFixed(3);
    });
    const E = W.E;
    // A small lean back before the request steps forward, edged in terracotta: this is the one we follow.
    const lean = Math.sin(Math.PI * seg(t, 3.3, 3.8)) * 0.012;
    W.put(this.mail, E.w, E.h, E.s1[0] + 30 * k, E.s1[1] + 60 * k, lerp(E.s1[2] + 3 * k, 0, rise), lerp(E.s1[3], 0.78, rise) - lean);
    this.mail.style.borderColor = 'color-mix(in srgb, var(--accent) ' + Math.round(rise * 100) + '%, var(--hair))';
    this.mail.style.outline = (rise * 2).toFixed(2) + 'px solid var(--accent)';
    TextFx.fadeFromRight(this.k, t, -0.5);
    TextFx.fadeFromRight(this.l, t, -0.3);
    this.cap.style.opacity = 1 - ei(seg(t, 4.55, 4.95));
  },
});
}
