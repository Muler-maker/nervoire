// Ported from the "From scattered to structured" Motion film. Runs against the small kit in ../runtime.ts.
/* eslint-disable */
export default function (kit) {
const { seg, eo, ei, eio, lerp, TextFx } = kit;
const OP_RUNS = [
  [[1240, 700], [1370, 700]],                             // items to inventory
  [[1240, 636], [1305, 636], [1305, 380], [1370, 380]],   // change to schedule
  [[680, 764], [550, 764]],                               // address to contract
];
// The camera leans toward each action as it happens, then settles back.
const OP_CAM = [[0, 0, 0, 1], [0.8, 0, 0, 1], [1.7, -24, -24, 1.03], [2.9, -24, 20, 1.03], [3.9, 0, -28, 1.02], [5.0, 20, -26, 1.03], [5.8, 20, -26, 1.03], [6.6, 0, 0, 1]];
function opCam(t) {
  let i = 0; while (i < OP_CAM.length - 2 && t > OP_CAM[i + 1][0]) i++;
  const a = OP_CAM[i], b = OP_CAM[i + 1], u = eio(seg(t, a[0], b[0]));
  return 'translate(' + lerp(a[1], b[1], u).toFixed(1) + 'px,' + lerp(a[2], b[2], u).toFixed(1) + 'px) scale(' + lerp(a[3], b[3], u).toFixed(4) + ')';
}
function opAlong(P, u) {
  let L = 0; const seglen = [];
  for (let i = 1; i < P.length; i++) { const l = Math.abs(P[i][0] - P[i - 1][0]) + Math.abs(P[i][1] - P[i - 1][1]); seglen.push(l); L += l; }
  let d = u * L;
  for (let i = 1; i < P.length; i++) { const l = seglen[i - 1]; if (d <= l) return [lerp(P[i - 1][0], P[i][0], d / l), lerp(P[i - 1][1], P[i][1], d / l)]; d -= l; }
  return P[P.length - 1];
}
function opChip(cls, key, text, hot) {
  const c = W.CARDS[key].c;
  return '<div class="words ' + cls + '" style="right:' + (1920 - c[0] - 200) + 'px;top:' + (c[1] - 74) + 'px;align-items:flex-end"><span class="chip' + (hot ? ' fill' : ' flow') + '">' + text + '</span></div>';
}
kit.scene('operate', {
  init(kit) {
    const keys = ['inv', 'contract', 'cust', 'sched'];
    kit.stage.append(kit.h('<div class="ground">' + W.grid('operate-grid') + '<div class="layer operate-desk">' +
      '<svg class="art operate-art" viewBox="0 0 1920 1080">' + W.links('operate') +
      '<path class="operate-hot" pathLength="1" stroke-dasharray="1 1" d="' + W.LINKS.find((l) => l.k === 4).d + '" style="fill:none;stroke:var(--accent);stroke-width:3"/>' +
      '<circle class="operate-run" r="8" style="fill:var(--main)"/><circle class="operate-run" r="8" style="fill:var(--main)"/><circle class="operate-run" r="8" style="fill:var(--accent)"/></svg>' +
      keys.map((k) => W.card('operate-c', k)).join('') + W.record('operate-rec') +
      opChip('operate-chip operate-chip-inv', 'inv', 'Validated') + opChip('operate-chip operate-chip-sched', 'sched', 'Updated') + opChip('operate-chip operate-chip-contract', 'contract', 'Review', true) +
      '<div class="sheet operate-flowbar"><div class="words" style="left:28px;top:12px;width:330px"><p class="c-title" style="font-size:28px">Delivery workflow</p></div>' +
      '<div class="words" style="right:28px;top:12px;align-items:flex-end"><p class="c-meta operate-count">Running</p></div>' +
      [0, 1, 2, 3].map((i) => '<div class="seg4" style="left:' + (28 + i * 128) + 'px;top:66px;width:120px;overflow:hidden"><i class="lay fill operate-fill" style="background:' + (i === 3 ? 'var(--accent)' : 'var(--main)') + ';transform-origin:0 50%"></i></div>').join('') + '</div>' +
      '<div class="sheet ink operate-toast"><div class="dot" style="left:28px;top:36px;background:var(--main)"></div><div class="words" style="left:58px;top:22px;width:340px"><p class="c-title" style="font-size:28px">Logistics team notified</p></div></div>' +
      '<div class="sheet operate-task"><div class="box operate-box" style="left:28px;top:25px"><svg class="lay" width="26" height="26" viewBox="0 0 26 26"><path class="operate-tick" pathLength="1" stroke-dasharray="1 1" d="M6 13l5 5 9-10" style="fill:none;stroke:var(--ground);stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/></svg></div>' +
      '<div class="words" style="left:80px;top:22px;width:320px"><p class="c-title operate-tasktext" style="font-size:28px">Reserve 40 pumps</p></div></div></div>' +
      '<div class="words cap operate-cap" style="left:140px;top:96px;width:1100px;gap:8px"><p class="kicker operate-k">04  Intelligence</p><h2 class="line operate-l">Intelligence in action.</h2></div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    qa('.operate-ln').forEach((l) => { l.style.strokeDashoffset = '0'; });
    keys.forEach((k) => { const c = W.CARDS[k].c; W.put(q('.operate-c-' + k), W.CW, W.CH, c[0], c[1], 0, 1); });
    W.put(q('.operate-rec'), W.R.w, W.R.h, W.R.s3[0], W.R.s3[1], 0, 1);
    Object.assign(this, { desk: q('.operate-desk'), runs: qa('.operate-run'), hot: q('.operate-hot'), st: q('.operate-rec-st'), flowbar: q('.operate-flowbar'), count: q('.operate-count'), fills: qa('.operate-fill'),
      toast: q('.operate-toast'), task: q('.operate-task'), box: q('.operate-box'), tick: q('.operate-tick'),
      chInv: q('.operate-chip-inv'), chSched: q('.operate-chip-sched'), chCon: q('.operate-chip-contract'),
      invMeta: q('.operate-c-inv .operate-c-me'), schedTi: q('.operate-c-sched .operate-c-ti'), schedMeta: q('.operate-c-sched .operate-c-me'), conMeta: q('.operate-c-contract .operate-c-me'), conFlag: q('.operate-c-contract .operate-c-flag'),
      cap: q('.operate-cap'), k: q('.operate-k'), l: q('.operate-l'), grid: q('.operate-grid') });
  },
  render(t) {
    this.grid.style.opacity = 0.8;
    this.desk.style.transform = opCam(t);
    // The workflow starts.
    const fb = eo(seg(t, 0.4, 1.0));
    W.put(this.flowbar, 560, 104, 960, 900 + (1 - fb) * 20, 0, 1);
    this.flowbar.style.opacity = fb;
    const stt = t < 0.9 ? 'New' : t < 5.2 ? 'In progress' : 'Needs review';
    W.flip(this.st, t, t < 3 ? 0.9 : 5.2, t < 3 ? 'New' : 'In progress', t < 3 ? 'In progress' : 'Needs review');
    this.st.className = 'chip operate-rec-st' + (stt === 'Needs review' ? ' hot' : '');
    // Checks travel out along the connections and come back as status.
    const runAt = [[0.8, 1.5], [1.9, 2.6], [4.2, 4.9]];
    this.runs.forEach((c, i) => {
      const u = eio(seg(t, runAt[i][0], runAt[i][1])), p = opAlong(OP_RUNS[i], u);
      c.setAttribute('cx', p[0].toFixed(1)); c.setAttribute('cy', p[1].toFixed(1));
      c.style.opacity = (seg(t, runAt[i][0] - 0.1, runAt[i][0]) * (1 - seg(t, runAt[i][1], runAt[i][1] + 0.2))).toFixed(3);
    });
    this.hot.style.strokeDashoffset = (1 - eio(seg(t, 4.2, 4.9))).toFixed(4);
    this.chInv.style.opacity = eo(seg(t, 1.45, 1.8));
    W.flip(this.invMeta, t, 1.7, '52 in stock', '40 reserved, 12 free');
    this.chSched.style.opacity = eo(seg(t, 2.55, 2.9));
    W.flip(this.schedTi, t, 2.8, 'Route 3, Thursday', 'Route 3, Friday');
    // Rescheduled provisionally: no truck or departure time is established for Friday yet.
    W.flip(this.schedMeta, t, 2.8, 'Truck 2, 08:00', 'Provisional');
    const fillAt = [1.5, 2.6, 3.3, 5.0];
    this.fills.forEach((f, i) => { f.style.transform = 'scaleX(' + eio(seg(t, fillAt[i], fillAt[i] + 0.35)).toFixed(4) + ')'; });
    W.flip(this.count, t, 3.7, 'Running', '3 of 4 complete');
    // Logistics hears about it; the stock task closes itself.
    const ta = eo(seg(t, 3.0, 3.5));
    W.put(this.toast, 440, 84, 1590 + (1 - ta) * 40, 920, 0, 1);
    this.toast.style.opacity = ta;
    const tk = eo(seg(t, 3.4, 3.8));
    W.put(this.task, 440, 84, 330, 920 + (1 - tk) * 20, 0, 1);
    this.task.style.opacity = tk;
    const done = eio(seg(t, 4.0, 4.3));
    this.box.style.background = 'color-mix(in srgb, var(--main) ' + Math.round(done * 100) + '%, var(--ground))';
    this.tick.style.strokeDashoffset = (1 - eio(seg(t, 4.1, 4.4))).toFixed(4);
    // One thing does not add up, and it is raised, not buried.
    this.conFlag.style.transform = 'scaleY(' + eio(seg(t, 4.9, 5.2)).toFixed(4) + ')';
    this.chCon.style.opacity = eo(seg(t, 4.9, 5.25));
    W.flip(this.conMeta, t, 5.05, 'Two approved sites', 'New wing not approved');
    TextFx.fadeFromRight(this.k, t, 0.3);
    TextFx.fadeFromRight(this.l, t, 0.5);
    this.cap.style.opacity = 1 - ei(seg(t, 6.6, 6.95));
  },
});
}
