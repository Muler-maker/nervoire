// Ported from the "From scattered to structured" Motion film. Runs against the small kit in ../runtime.ts.
/* eslint-disable */
export default function (kit) {
const { seg, eo, ei, eio, lerp, TextFx } = kit;
const STRUCT_VALS = ['Westbrook Hospital', 'MD-2048', 'Deliver on Friday', '40 infusion pumps', 'New surgical wing'];
kit.scene('structure', {
  init(kit) {
    const order = ['sheet', 'doc', 'mail2', 'cal', 'note', 'rem'];
    const by = Object.fromEntries(W.FR.map((f) => [f.id, f]));
    kit.stage.append(kit.h('<div class="ground">' + W.grid('structure-grid') + '<div class="layer structure-desk">' +
      order.map((id) => W.frag('structure-f structure-f-' + id, by[id])).join('') +
      W.frag('structure-f structure-f-t1', by.t1) + W.frag('structure-f structure-f-t2', by.t2) +
      W.email('structure-mail') + W.record('structure-rec') +
      STRUCT_VALS.map((v) => '<div class="pill structure-tok">' + v + '</div>').join('') + '</div>' +
      '<div class="words cap structure-cap" style="left:140px;top:96px;width:1100px;gap:8px"><p class="kicker structure-k">02  Understanding</p><h2 class="line structure-l">Meaning from complexity.</h2></div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    this.fr = W.FR.map((f) => ({ f, el: q('.structure-f-' + f.id) }));
    Object.assign(this, { mail: q('.structure-mail'), rec: q('.structure-rec'), hls: qa('.structure-mail .hl'), toks: qa('.structure-tok'),
      vals: qa('.structure-rec-v'), phs: qa('.structure-rec-ph'), cap: q('.structure-cap'), k: q('.structure-k'), l: q('.structure-l'), grid: q('.structure-grid') });
  },
  render(t) {
    this.grid.style.opacity = lerp(0.45, 0.8, eio(seg(t, 0, 1.5)));
    // The desk recedes; the request comes forward to be read.
    const back = eio(seg(t, 0, 1.1));
    this.fr.forEach(({ f, el }) => {
      W.put(el, f.w, f.h, lerp(f.s1[0], f.g[0], back), lerp(f.s1[1], f.g[1], back), lerp(f.s1[2], f.g[2], back), lerp(1, 0.8, back));
      el.style.opacity = lerp(0.82, f.to ? 0.18 : 0, back).toFixed(3);
    });
    const E = W.E;
    // Close-up: the email fills the left of the frame, still edged in terracotta.
    W.put(this.mail, E.w, E.h, lerp(E.s1[0], E.s2[0], back), lerp(E.s1[1], E.s2[1], back), 0, lerp(0.78, E.s2[3], back));
    this.mail.style.borderColor = 'var(--accent)';
    this.mail.style.outline = (2 * (1 - seg(t, 5.4, 6.3))).toFixed(2) + 'px solid var(--accent)';
    const ra = eio(seg(t, 0.7, 1.4));
    W.put(this.rec, W.R.w, W.R.h, W.R.s2[0] + (1 - ra) * 40, W.R.s2[1], 0, W.R.k2);
    this.rec.style.opacity = ra;
    // Each fact is found in the text, lifted out and set into its field.
    const hlOf = [0, 1, 1, 2, 3];
    this.hls.forEach((h, j) => {
      const k = hlOf.indexOf(j), tk = 1.5 + k * 0.85;
      h.style.transform = 'scaleX(' + eio(seg(t, tk - 0.1, tk + 0.3)).toFixed(4) + ')';
    });
    this.toks.forEach((el, k) => {
      const tk = 1.5 + k * 0.85, p = eio(seg(t, tk + 0.25, tk + 0.95));
      const ke = E.s2[3], kr = W.R.k2;
      const sx = E.s2[0] + (W.SRC[k][0] - E.w / 2) * ke, sy = E.s2[1] + (W.SRC[k][1] - E.h / 2) * ke;
      const tx = W.R.s2[0] + (200 - W.R.w / 2) * kr, ty = W.R.s2[1] + (128 + k * 64 - W.R.h / 2) * kr;
      const x = lerp(sx, tx, p), y = lerp(sy, ty, p) - 60 * Math.sin(Math.PI * p);
      el.style.transform = 'translate(' + (x - 18).toFixed(1) + 'px,' + (y - 25).toFixed(1) + 'px)';
      el.style.opacity = (eo(seg(t, tk + 0.15, tk + 0.3)) * (1 - seg(t, tk + 0.95, tk + 1.1))).toFixed(3);
      const v = eo(seg(t, tk + 0.85, tk + 1.05));
      this.vals[k].style.opacity = v;
      this.phs[k].style.opacity = 1 - v;
    });
    TextFx.fadeFromRight(this.k, t, 0.3);
    TextFx.fadeFromRight(this.l, t, 0.5);
    this.cap.style.opacity = 1 - ei(seg(t, 6.55, 6.95));
  },
});
}
