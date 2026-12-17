// Ported from the "From scattered to structured" Motion film. Runs against the small kit in ../runtime.ts.
/* eslint-disable */
export default function (kit) {
const { seg, eo, ei, eio, lerp, TextFx } = kit;
const CL_CSS = '.close-frame p{margin:0}.close-frame{position:absolute;left:100px;top:230px;width:1720px;height:740px;background:var(--ground);border:1.5px solid var(--hair);border-radius:12px;box-shadow:0 40px 70px -44px rgba(23,44,58,.5);overflow:hidden;transform-origin:50% 50%}' +
  '.close-frame > *{position:absolute}.close-side{left:0;top:0;bottom:0;width:240px;background:var(--second);transform-origin:0 50%}' +
  '.close-nav{position:absolute;left:16px;width:208px;height:46px;border-radius:8px;display:flex;align-items:center;padding-left:22px;box-sizing:border-box;font-size:28px;font-weight:500;color:var(--onink);line-height:1.2}' +
  '.close-nav.on{background:color-mix(in srgb, var(--ground) 12%, var(--second));color:var(--ground)}.close-nav.on::before{content:"";position:absolute;left:0;top:10px;bottom:10px;width:4px;border-radius:2px;background:var(--accent)}' +
  '.close-h{font-size:30px;font-weight:700;line-height:1.2}.close-row{position:absolute;display:flex;align-items:center;gap:14px;height:44px;font-size:28px;line-height:1.3}.close-row .grow{flex:1}' +
  '.close-m{color:var(--ink2);font-weight:500}.close-th{position:absolute;font-size:28px;font-weight:500;color:var(--main);line-height:1.2}.close-td{position:absolute;font-size:28px;line-height:1.2}' +
  '.close-num{font-size:56px;font-weight:500;line-height:1.05;letter-spacing:-0.02em;font-variant-numeric:tabular-nums}.close-lbl{font-size:28px;color:var(--ink2);line-height:1.3}' +
  '.close-btn{background:var(--second);color:var(--ground);font-size:28px;font-weight:500;padding:6px 18px;border-radius:7px;line-height:1.2}.close-btn.hot{background:var(--accent);color:var(--second)}' +
  '.close-mk{width:14px;height:14px;border-radius:50%;flex:none}.close-bx{width:24px;height:24px;border-radius:5px;border:2px solid var(--main);flex:none;box-sizing:border-box}' +
  '.close-focus{left:1220px;top:104px;width:460px;height:596px;background:var(--second);color:var(--ground);border-radius:10px;box-shadow:0 30px 50px -30px rgba(23,44,58,.6);transform-origin:50% 50%}' +
  '.close-focus > *{position:absolute}.close-fl{left:30px;width:150px;font-size:28px;font-weight:500;color:var(--onink);line-height:1.2}.close-fv{left:180px;font-size:28px;font-weight:500;line-height:1.2}';
// Phones get their own composition of the same product: one column, only what carries the story.
const CM_CSS = '.close-mob{position:absolute;left:550px;top:CMTOPpx;width:820px;box-sizing:border-box;padding:20px 28px 20px;background:var(--ground);border:1.5px solid var(--hair);border-radius:12px;box-shadow:0 40px 70px -44px rgba(23,44,58,.5);display:none;flex-direction:column;gap:12px;transform-origin:50% 50%}' +
  '.is-mobile .close-mob{display:flex}.is-mobile .close-frame{display:none}.close-mob p{margin:0}' +
  '.cm-head{display:flex;align-items:center;justify-content:space-between;padding-bottom:12px;border-bottom:1.5px solid var(--soft)}' +
  '.cm-metrics{display:grid;grid-template-columns:repeat(3,1fr)}.cm-metrics > div{display:flex;flex-direction:column;gap:0}.cm-metrics .close-num{font-size:52px}.cm-metrics > div + div{border-left:1.5px solid var(--soft);padding-left:26px}' +
  '.cm-focus{background:var(--second);color:var(--ground);border-radius:10px;padding:20px 26px 22px;display:flex;flex-direction:column;box-shadow:0 30px 50px -30px rgba(23,44,58,.6);transform-origin:50% 50%}' +
  '.cm-fh{display:flex;align-items:center;justify-content:space-between}.cm-fh p{display:flex;align-items:baseline;gap:14px}.cm-fh b{font-size:36px;font-weight:700;line-height:1.2}.cm-fh small{font-size:30px;font-weight:500;color:var(--onink);line-height:1.2}' +
  '.cm-div{height:1.5px;margin:12px 0 10px;background:color-mix(in srgb, var(--ground) 16%, var(--second))}' +
  '.cm-cust{font-size:34px;font-weight:500;line-height:1.25}.cm-det{font-size:30px;font-weight:500;color:var(--onink);line-height:1.35;margin-top:2px}' +
  '.cm-wf{display:flex;justify-content:space-between;margin-top:16px;font-size:30px;font-weight:500;line-height:1.2}.cm-wf span:first-child{color:var(--onink)}' +
  '.cm-segs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}.cm-segs i{position:relative;height:8px;border-radius:4px;overflow:hidden;background:color-mix(in srgb, var(--ground) 16%, var(--second))}.cm-segs b{position:absolute;inset:0;transform-origin:0 50%}' +
  '.cm-x{position:relative;margin-top:18px;padding-left:24px;display:flex;flex-direction:column;align-items:flex-start;gap:10px}.cm-x p{font-size:32px;font-weight:500;line-height:1.3}' +
  '.cm-xbar{position:absolute;left:0;top:0;bottom:0;width:6px;border-radius:3px;background:var(--accent);transform-origin:50% 0}' +
  '.cm-done{display:flex;align-items:center;gap:32px;font-size:30px;font-weight:500;color:var(--ink2);line-height:1.3}.cm-done span{display:flex;align-items:center;gap:12px}' +
  '.close-mob .chip{font-size:30px}.cm-ok{width:26px;height:26px;border-radius:6px;background:var(--main);display:grid;place-items:center;flex:none}';
const CM_TOP = 280;
const CL_ORDERS = [['MD-2048', 'Westbrook Hospital', 'Friday', 'Route 3', 'Needs review', 'fill'], ['MD-1187', 'Northgate Clinic', 'Monday', 'Route 1', 'On track', 'flow'], ['MD-0932', 'Brookfield Labs', 'Friday', 'Route 3', 'Scheduled', '']];
kit.scene('close', {
  init(kit) {
    kit.css(CL_CSS + CM_CSS.replace('CMTOP', String(CM_TOP)));
    const keys = ['inv', 'contract', 'cust', 'sched'];
    const segsF = [0, 1, 2, 3].map((i) => '<i class="seg4" style="left:' + (30 + i * 102) + 'px;top:384px;width:94px;overflow:hidden;background:color-mix(in srgb, var(--ground) 16%, var(--second))"><b class="lay fill close-sf" style="background:' + (i === 3 ? 'var(--accent)' : 'var(--glacier)') + ';transform-origin:0 50%"></b></i>').join('');
    const frame = '<div class="close-frame">' +
      '<div class="close-side"><i style="position:absolute;left:28px;top:30px;width:30px;height:30px;border-radius:7px;background:var(--glacier)"></i>' +
        '<div class="words" style="left:72px;top:26px"><p class="close-h" style="font-size:28px;color:var(--ground)">Operations</p></div>' +
        '<div class="close-nav on" style="top:110px">Overview</div><div class="close-nav" style="top:162px">Orders</div><div class="close-nav" style="top:214px">Customers</div>' +
        '<div class="close-nav" style="top:266px">Workflows</div><div class="close-nav" style="top:318px">Tasks</div>' +
        '<div class="words" style="left:28px;bottom:30px;flex-direction:row;align-items:center;gap:14px"><i style="width:44px;height:44px;border-radius:50%;background:var(--main)"></i><p style="font-size:28px;color:var(--onink)">Ops team</p></div></div>' +
      '<div class="close-g" style="left:240px;top:0;right:0;height:84px;border-bottom:1.5px solid var(--soft)"><div class="words" style="left:40px;top:22px"><p class="close-h" style="font-size:34px">Operations overview</p></div>' +
        '<div class="words" style="right:40px;top:20px;flex-direction:row;align-items:center;gap:18px"><span class="chip">Sample data</span>' +
        '<svg width="36" height="36" viewBox="0 0 34 34"><path d="M9 24V15a8 8 0 0 1 16 0v9l2 3H7z M14 29h6" style="fill:none;stroke:var(--second);stroke-width:2.4;stroke-linejoin:round"/><circle cx="25" cy="8" r="5" style="fill:var(--accent)"/></svg></div></div>' +
      '<div class="close-g" style="left:280px;top:108px;width:900px;height:96px">' +
        [['38', 'Open orders'], ['6', 'Workflows'], ['14', 'Due today'], ['1', 'To review']].map((s, i) => '<div class="words" style="left:' + (i * 225) + 'px;top:0;gap:2px"><p class="close-num close-n"' + (i === 3 ? ' style="color:var(--accent)"' : '') + '>' + s[0] + '</p><p class="close-lbl">' + s[1] + '</p></div>' +
          (i ? '<i style="position:absolute;left:' + (i * 225 - 22) + 'px;top:8px;width:1.5px;height:80px;background:var(--soft)"></i>' : '')).join('') + '</div>' +
      '<div class="close-g" style="left:270px;top:226px;width:920px;height:256px"><div class="words" style="left:10px;top:0"><p class="close-h">Orders</p></div>' +
        '<i class="close-hlrow" style="position:absolute;left:0;top:90px;width:920px;height:52px;background:var(--glacier);border-radius:6px"></i><i class="close-hlbar" style="position:absolute;left:0;top:90px;width:6px;height:52px;background:var(--accent);border-radius:3px;transform-origin:50% 50%"></i>' +
        '<p class="close-th" style="left:10px;top:52px">Order</p><p class="close-th" style="left:170px;top:52px">Customer</p><p class="close-th" style="left:440px;top:52px">Delivery</p><p class="close-th" style="left:580px;top:52px">Route</p><p class="close-th" style="left:710px;top:52px">Status</p>' +
        CL_ORDERS.map((r, i) => { const y = 90 + i * 52;
          return (i ? '<i style="position:absolute;left:0;top:' + y + 'px;width:920px;height:1.5px;background:var(--soft)"></i>' : '') +
            '<p class="close-td" style="left:24px;top:' + (y + 10) + 'px;font-weight:700">' + r[0] + '</p><p class="close-td" style="left:170px;top:' + (y + 10) + 'px">' + r[1] + '</p><p class="close-td" style="left:440px;top:' + (y + 10) + 'px">' + r[2] + '</p>' +
            '<p class="close-td" style="left:580px;top:' + (y + 10) + 'px">' + r[3] + '</p><div class="words" style="left:710px;top:' + (y + 6) + 'px"><span class="chip ' + r[5] + '">' + r[4] + '</span></div>'; }).join('') + '</div>' +
      '<div class="close-g" style="left:270px;top:498px;width:920px;height:56px;background:var(--tint);border-radius:8px"><div class="words" style="left:20px;top:10px;flex-direction:row;gap:16px"><p style="font-size:28px;font-weight:700">Insight</p><p style="font-size:28px">Two Friday orders share Route 3.</p></div>' +
        '<div class="words" style="right:12px;top:6px"><span class="close-btn">Combine</span></div></div>' +
      '<div class="close-g" style="left:280px;top:576px;width:470px;height:150px"><div class="words" style="left:0;top:0"><p class="close-h">Priority tasks</p></div>' +
        '<div class="close-row" style="left:0;top:48px;width:470px"><i class="close-mk" style="background:var(--accent)"></i><span class="grow">Review MD-2048 site</span><span class="close-m">Today</span></div>' +
        '<div class="close-row" style="left:0;top:94px;width:470px"><i class="close-bx"></i><span class="grow">Approve PO-5512 restock</span><span class="close-m">Fri</span></div></div>' +
      '<div class="close-g" style="left:800px;top:576px;width:380px;height:150px"><div class="words" style="left:0;top:0"><p class="close-h">Recent activity</p></div>' +
        '<div class="close-row" style="left:0;top:48px;width:380px"><span class="close-m" style="width:80px">09:44</span><span class="grow">Logistics notified</span></div>' +
        '<div class="close-row" style="left:0;top:94px;width:380px"><span class="close-m" style="width:80px">09:43</span><span class="grow">Route 3 updated</span></div></div>' +
      '<div class="close-focus">' +
        '<div class="words close-fi" style="left:30px;top:24px;gap:2px"><p style="font-size:34px;font-weight:700;line-height:1.2">MD-2048</p><p style="font-size:28px;font-weight:500;color:var(--onink);line-height:1.3">Delivery change</p></div>' +
        '<div class="words close-fi" style="right:24px;top:30px"><span class="chip fill">Needs review</span></div>' +
        '<i class="close-fi" style="left:30px;right:30px;top:120px;height:1.5px;background:color-mix(in srgb, var(--ground) 16%, var(--second))"></i>' +
        [['Customer', 'Westbrook Hospital'], ['Items', '40 infusion pumps'], ['Delivery', 'Friday'], ['Route', 'Route 3, updated']].map((r, i) => '<p class="close-fl close-fi" style="top:' + (140 + i * 46) + 'px">' + r[0] + '</p><p class="close-fv close-fi" style="top:' + (140 + i * 46) + 'px">' + r[1] + '</p>').join('') +
        '<div class="words close-fi" style="left:30px;top:336px;width:400px;flex-direction:row;justify-content:space-between"><p class="close-fl" style="position:static">Workflow</p><p style="font-size:28px;font-weight:500">3 of 4</p></div>' + segsF +
        '<i class="close-xbar" style="left:30px;top:426px;width:6px;height:140px;background:var(--accent);border-radius:3px;transform-origin:50% 0"></i>' +
        '<div class="words close-x" style="left:54px;top:422px;width:380px;gap:14px;align-items:flex-start"><p style="font-size:28px;font-weight:500;line-height:1.35">New wing is not an approved site</p><span class="close-btn hot">Review site</span></div></div></div>';
    const segsM = [0, 1, 2, 3].map((i) => '<i><b class="cm-sf" style="background:' + (i === 3 ? 'var(--accent)' : 'var(--glacier)') + '"></b></i>').join('');
    const mobile = '<div class="close-mob">' +
      '<div class="cm-head cm-g"><p class="close-h" style="font-size:34px">Operations overview</p><span class="chip">Sample data</span></div>' +
      '<div class="cm-metrics cm-g">' + [['38', 'Open orders'], ['6', 'Workflows'], ['1', 'To review']].map((m, i) => '<div><p class="close-num cm-n"' + (i === 2 ? ' style="color:var(--accent)"' : '') + '>' + m[0] + '</p><p class="close-lbl" style="font-size:30px">' + m[1] + '</p></div>').join('') + '</div>' +
      '<div class="cm-focus">' +
        '<div class="cm-fh cm-fi"><p><b>MD-2048</b><small>Delivery change</small></p><span class="chip fill">Needs review</span></div>' +
        '<i class="cm-div cm-fi"></i>' +
        '<p class="cm-cust cm-fi">Westbrook Hospital</p><p class="cm-det cm-fi">40 infusion pumps · Friday · Route 3</p>' +
        '<div class="cm-wf cm-fi"><span>Workflow</span><span>3 of 4 complete</span></div><div class="cm-segs cm-fi">' + segsM + '</div>' +
        '<div class="cm-x"><i class="cm-xbar"></i><p class="cm-xt">New wing is not an approved site</p><span class="close-btn hot cm-xt">Review site</span></div></div>' +
      '<div class="cm-done cm-g"><span><i class="cm-ok"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 8.5l3 3 7-7" style="fill:none;stroke:var(--ground);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"/></svg></i>40 pumps reserved</span>' +
        '<span><i class="close-mk" style="background:var(--accent)"></i>Logistics notified</span></div></div>';
    kit.stage.append(kit.h('<div class="ground">' + W.grid('close-grid') + '<div class="layer close-desk">' + frame + mobile +
      '<div class="close-old"><svg class="art close-art" viewBox="0 0 1920 1080">' + W.links('close') + '</svg>' + keys.map((k) => W.card('close-c', k)).join('') + W.record('close-rec') +
      '<div class="sheet close-flowbar"><div class="words" style="left:28px;top:12px;width:330px"><p class="c-title" style="font-size:28px">Delivery workflow</p></div><div class="words" style="right:28px;top:12px;align-items:flex-end"><p class="c-meta">3 of 4 complete</p></div>' +
        [0, 1, 2, 3].map((i) => '<div class="seg4" style="left:' + (28 + i * 128) + 'px;top:66px;width:120px;background:' + (i === 3 ? 'var(--accent)' : 'var(--main)') + '"></div>').join('') + '</div>' +
      '<div class="sheet ink close-toast"><div class="dot" style="left:28px;top:36px;background:var(--accent)"></div><div class="words" style="left:58px;top:22px;width:340px"><p class="c-title" style="font-size:28px;font-weight:500">Logistics team notified</p></div></div>' +
      '<div class="sheet close-task"><div class="box" style="left:28px;top:25px;background:var(--main)"></div><div class="words" style="left:80px;top:22px;width:320px"><p class="c-title" style="font-size:28px">Reserve 40 pumps</p></div></div></div></div>' +
      '<div class="words cap close-cap" style="left:140px;top:96px;width:1200px;gap:8px"><p class="kicker close-k">05  Clarity</p><h2 class="line close-l">Clarity. Control. Confidence.</h2></div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    qa('.close-ln').forEach((l) => { l.style.strokeDashoffset = '0'; });
    q('.close-c-inv .close-c-me').textContent = '40 reserved, 12 free';
    q('.close-c-sched .close-c-ti').textContent = 'Route 3, Friday';
    q('.close-c-contract .close-c-me').textContent = 'New wing not approved';
    q('.close-c-contract .close-c-flag').style.transform = 'scaleY(1)';
    const st = q('.close-rec-st'); st.textContent = 'Needs review'; st.className = 'chip hot close-rec-st';
    // Each working piece, and the place it settles on the platform.
    this.fly = [
      { el: q('.close-rec'), w: W.R.w, h: W.R.h, from: W.R.s3, to: [1550, 610], s: 0.86 },
      { el: q('.close-c-cust'), w: W.CW, h: W.CH, from: W.CARDS.cust.c, to: [830, 572], s: 0.4 },
      { el: q('.close-c-contract'), w: W.CW, h: W.CH, from: W.CARDS.contract.c, to: [1550, 750], s: 0.6 },
      { el: q('.close-c-sched'), w: W.CW, h: W.CH, from: W.CARDS.sched.c, to: [1020, 572], s: 0.4 },
      { el: q('.close-c-inv'), w: W.CW, h: W.CH, from: W.CARDS.inv.c, to: [1060, 880], s: 0.4 },
      { el: q('.close-flowbar'), w: 560, h: 104, from: [960, 900], to: [1550, 640], s: 0.7 },
      { el: q('.close-toast'), w: 440, h: 84, from: [1590, 920], to: [1060, 880], s: 0.6 },
      { el: q('.close-task'), w: 440, h: 84, from: [330, 920], to: [590, 880], s: 0.6 },
    ];
    // Where each piece settles in the phone composition (same order as this.fly).
    const mc = (dy) => CM_TOP + dy;
    [[960, mc(400), 0.9], [900, mc(300), 0.4], [960, mc(540), 0.6], [1010, mc(340), 0.4], [850, mc(640), 0.4], [960, mc(450), 0.8], [1080, mc(640), 0.6], [850, mc(640), 0.6]]
      .forEach((m, i) => { this.fly[i].toM = [m[0], m[1]]; this.fly[i].sM = m[2]; });
    Object.assign(this, { mob: q('.close-mob'), mg: qa('.cm-g'), mfocus: q('.cm-focus'), mfi: qa('.cm-fi'), msf: qa('.cm-sf'), mxbar: q('.cm-xbar'), mx: q('.cm-x'), mnums: qa('.cm-n'),
      frame: q('.close-frame'), side: q('.close-side'), groups: qa('.close-g'), focus: q('.close-focus'), fi: qa('.close-fi'), sf: qa('.close-sf'),
      xbar: q('.close-xbar'), x: q('.close-x'), nums: qa('.close-n'), hlrow: q('.close-hlrow'), hlbar: q('.close-hlbar'), links: q('.close-links'), desk: q('.close-desk'),
      cap: q('.close-cap'), k: q('.close-k'), l: q('.close-l'), grid: q('.close-grid') });
  },
  render(t, kit) {
    this.grid.style.opacity = lerp(0.8, 0.45, eio(seg(t, 0, 1.5)));
    this.links.style.opacity = 1 - eo(seg(t, 0.15, 0.55));
    // A short gather, then every working piece travels to where it will live and hands over.
    const gather = Math.sin(Math.PI * seg(t, 0, 0.4)) * 0.025;
    const mob = !!kit.stage.closest('.is-mobile');
    this.fly.forEach((f, i) => {
      const p = eio(seg(t, 0.35 + i * 0.05, 1.45 + i * 0.05));
      const to = mob ? f.toM : f.to, sc = mob ? f.sM : f.s;
      W.put(f.el, f.w, f.h, lerp(f.from[0], to[0], p), lerp(f.from[1], to[1], p), 0, lerp(1 - gather, sc, p));
      f.el.style.opacity = (1 - seg(p, 0.55, 1)).toFixed(3);
    });
    // The platform arrives: the navigation sweeps in, and the request lands as its focal point.
    const fa = eio(seg(t, 0.5, 1.2));
    this.frame.style.opacity = fa;
    if (mob) {
      // Phone: the same beats, in one column.
      this.mob.style.opacity = fa;
      this.mob.style.transform = 'scale(' + lerp(0.985, 1, fa).toFixed(4) + ')';
      this.mg.forEach((g, i) => { const a = eo(seg(t, 1.1 + i * 0.13, 1.7 + i * 0.13)); g.style.opacity = a; g.style.transform = 'translateY(' + ((1 - a) * 12).toFixed(1) + 'px)'; });
      const mf = eio(seg(t, 1.0, 1.55));
      this.mfocus.style.opacity = mf;
      this.mfocus.style.transform = 'scale(' + lerp(0.96, 1, mf).toFixed(4) + ')';
      this.mfi.forEach((e, i) => { e.style.opacity = eo(seg(t, 1.35 + i * 0.05, 1.75 + i * 0.05)); });
      this.msf.forEach((b, i) => { b.style.transform = 'scaleX(' + eio(seg(t, 1.8 + i * 0.12, 2.2 + i * 0.12)).toFixed(4) + ')'; });
      this.mxbar.style.transform = 'scaleY(' + eio(seg(t, 2.2, 2.6)).toFixed(4) + ')';
      const mxa = eo(seg(t, 2.35, 2.8));
      this.mx.style.opacity = mxa;
      this.mx.style.transform = 'translateX(' + ((1 - mxa) * 14).toFixed(1) + 'px)';
      this.mnums.slice(0, 2).forEach((n, i) => kit.count(n, t, 1.4 + i * 0.08, 2.3 + i * 0.08));
    }
    this.frame.style.transform = 'scale(' + lerp(0.985, 1, fa).toFixed(4) + ')';
    this.side.style.transform = 'scaleX(' + eio(seg(t, 0.6, 1.25)).toFixed(4) + ')';
    const fo = eio(seg(t, 1.0, 1.55));
    this.focus.style.opacity = fo;
    this.focus.style.transform = 'scale(' + lerp(0.94, 1, fo).toFixed(4) + ')';
    this.fi.forEach((e, i) => { e.style.opacity = eo(seg(t, 1.35 + i * 0.04, 1.75 + i * 0.04)); });
    this.sf.forEach((s, i) => { s.style.transform = 'scaleX(' + eio(seg(t, 1.8 + i * 0.12, 2.2 + i * 0.12)).toFixed(4) + ')'; });
    this.xbar.style.transform = 'scaleY(' + eio(seg(t, 2.2, 2.6)).toFixed(4) + ')';
    const xa = eo(seg(t, 2.35, 2.8));
    this.x.style.opacity = xa;
    this.x.style.transform = 'translateX(' + ((1 - xa) * 18).toFixed(1) + 'px)';
    this.groups.forEach((g, i) => {
      const a = eo(seg(t, 1.1 + i * 0.13, 1.7 + i * 0.13));
      g.style.opacity = a;
      g.style.transform = 'translateY(' + ((1 - a) * 16).toFixed(1) + 'px)';
    });
    this.nums.slice(0, 3).forEach((n, i) => kit.count(n, t, 1.4 + i * 0.08, 2.3 + i * 0.08));
    this.hlrow.style.opacity = eo(seg(t, 2.0, 2.4));
    this.hlbar.style.transform = 'scaleY(' + eio(seg(t, 2.1, 2.5)).toFixed(4) + ')';
    // Held, quietly alive, then it clears to the porcelain ground so a loop starts cleanly.
    const out = ei(seg(t, 6.3, 7.0));
    this.desk.style.transform = 'scale(' + lerp(1, 1.01, seg(t, 2.4, 7)).toFixed(4) + ')';
    this.desk.style.opacity = (1 - out).toFixed(3);
    TextFx.fadeFromRight(this.k, t, 0.5);
    TextFx.fadeFromRight(this.l, t, 0.7);
    this.cap.style.opacity = (1 - out).toFixed(3);
  },
});
}
