// Ported from the "From scattered to structured" Motion film. Runs against the small kit in ../runtime.ts.
/* eslint-disable */
export default function (kit) {
const { seg, eo, ei, eio, lerp, TextFx } = kit;
kit.scene('flow', {
  init(kit) {
    const src = W.FR.filter((f) => f.to);
    kit.stage.append(kit.h('<div class="ground">' + W.grid('flow-grid') + '<div class="layer flow-desk">' +
      '<svg class="art flow-art" viewBox="0 0 1920 1080">' + W.links('flow') + '</svg>' +
      src.map((f) => W.frag('flow-f flow-f-' + f.id, f)).join('') + src.map((f) => W.card('flow-c', f.to)).join('') +
      W.email('flow-mail') + W.record('flow-rec') + '</div>' +
      '<div class="words cap flow-cap" style="left:140px;top:96px;width:1100px;gap:8px"><p class="kicker flow-k">03  Integration</p><h2 class="line flow-l">Everything working together.</h2></div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    this.src = src.map((f) => ({ f, el: q('.flow-f-' + f.id), card: q('.flow-c-' + f.to) }));
    qa('.flow-mail .hl').forEach((h) => { h.style.transform = 'scaleX(1)'; });
    Object.assign(this, { mail: q('.flow-mail'), rec: q('.flow-rec'), lns: qa('.flow-ln'), ends: qa('.flow-end'), starts: qa('.flow-start'), rows: qa('.flow-rec .r-row'),
      cap: q('.flow-cap'), k: q('.flow-k'), l: q('.flow-l'), grid: q('.flow-grid') });
  },
  render(t) {
    this.grid.style.opacity = 0.8;
    const E = W.E, R = W.R;
    // The email has given what it holds; it folds away into the record.
    const m = eio(seg(t, 0, 1.0));
    W.put(this.mail, E.w, E.h, lerp(E.s2[0], 1180, m), lerp(E.s2[1], 420, m), 0, lerp(E.s2[3], 0.25, m));
    this.mail.style.borderColor = 'var(--accent)';
    this.mail.style.opacity = (1 - seg(t, 0.35, 0.95)).toFixed(3);
    // The camera pulls back: the record takes the centre of a wider frame.
    const rm = eio(seg(t, 0.3, 1.5));
    W.put(this.rec, R.w, R.h, lerp(R.s2[0], R.s3[0], rm), R.s2[1], 0, lerp(R.k2, 1, rm));
    // The faint paperwork returns as the records this request concerns.
    this.src.forEach(({ f, el, card }, i) => {
      const p = eio(seg(t, 1.0 + i * 0.14, 2.3 + i * 0.14)), c = W.CARDS[f.to].c;
      const x = lerp(f.g[0], c[0], p), y = lerp(f.g[1], c[1], p), r = lerp(f.g[2], 0, p);
      const fs = lerp(0.8, Math.min(W.CW / f.w, W.CH / f.h), p);
      W.put(el, f.w, f.h, x, y, r, fs);
      el.style.opacity = (0.18 * (1 - seg(p, 0, 0.6))).toFixed(3);
      W.put(card, W.CW, W.CH, x, y, r, lerp(0.8 * Math.max(f.w / W.CW, 0.6), 1, p));
      card.style.opacity = lerp(0.18, 1, seg(p, 0.25, 1)).toFixed(3);
    });
    // One relationship at a time: the field lights, its line runs out, and the record it concerns answers.
    this.lns.forEach((ln, j) => {
      const t0 = 2.1 + j * 0.42, p = eio(seg(t, t0, t0 + 0.6));
      ln.style.strokeDashoffset = (1 - p).toFixed(4);
      this.starts[j].style.opacity = seg(t, t0 - 0.15, t0).toFixed(3);
      this.ends[j].style.opacity = seg(p, 0.85, 1);
      const row = this.rows[W.LINKS[j].k];
      const glow = Math.sin(Math.PI * seg(t, t0 - 0.2, t0 + 0.9)) * 0.1;
      if (row) row.style.background = 'color-mix(in srgb, var(--ground) ' + (glow * 100).toFixed(1) + '%, var(--second))';
    });
    TextFx.fadeFromRight(this.k, t, 0.3);
    TextFx.fadeFromRight(this.l, t, 0.5);
    this.cap.style.opacity = 1 - ei(seg(t, 5.1, 5.45));
  },
});
}
