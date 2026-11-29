// Covatom · "When disaster comes". Landscape 1920×1080, 120 BPM, 34 s.
// One shape, never cut: a signal pill (bars fall away in the quake) → the phone screen (a message to Mom
// fails) → Covatom finds the neighbours → roll call → it shrinks into the SOS button → the SOS halo hops
// phone to phone → (drop) it bursts open into the offline compass → it becomes the fact pills → it folds
// into the app icon, which melts into the navy of the logo's own background.
(async function () {
  try {
    const { clamp, lerp, outQ, inOut, stepR, Track, ColorTrack, SP, vis, applyVis, press, ripple, measure } = M;
    const C = {
      navy: '#0F1B35', node: '#1B2A55', line2: '#2C3D66', deep: '#16234A',
      blue: '#1677FF', blueL: '#7FB2FF', blueT: '#E7F0FF',
      ink: '#0F1B35', muted: '#6B7690', soft: '#9AA7C4', line: '#E3E7EF', grey: '#F1F3F7',
      red: '#E5383B', redT: '#FDECEC', redD: '#3A1C30', green: '#12A150', greenT: '#E3F6EA', amber: '#C97A00', amberT: '#FFF3DC',
    };
    const F = "'Plus Jakarta Sans'";
    await Promise.all([400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px ${F}`).catch(() => null)));
    await document.fonts.ready;

    const cues = [];
    const cue = (t, k, o = {}) => cues.push({ t, k, ...o });
    const stage = document.getElementById('stage');
    const bloom = document.getElementById('bloom');
    const world = document.getElementById('world');
    const hud = document.getElementById('hud');
    const draws = [];
    const W = (html, parent = world) => { const d = document.createElement('div'); d.innerHTML = html.trim(); const e = d.firstElementChild; e.style.position = 'absolute'; parent.appendChild(e); return e; };
    const show = (e, tin, tout, extra = '', d = 0.12) => draws.push((t) => applyVis(e, vis(t, tin, tout, d), typeof extra === 'function' ? extra(t) : extra));
    const popS = (t, tin, s0 = 0.6) => s0 + (1 - s0) * stepR(t - tin, SP.pop);
    const bump = (t, tc, a = 0.06, d = 0.08) => 1 + a * Math.exp(-(((t - tc) / d) ** 2));
    const lin = (t, a, b) => clamp((t - a) / (b - a));
    const px = (v) => v.toFixed(2) + 'px';

    // icons: one stroke weight, round caps
    const P = (d, sw = 2) => `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    const I = {
      back: P('<path d="m15 5-7 7 7 7"/>', 2.4),
      check: P('<path d="M20 6 9 17l-5-5"/>', 2.6),
      send: P('<path d="M5 12h13M12 5l7 7-7 7"/>', 2.6),
      bt: P('<path d="m7 7 10 10-5 4V3l5 4L7 17"/>'),
      wifi: P('<path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r=".8" fill="currentColor"/>'),
      lock: P('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
      alert: P('<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>'),
      nosig: P('<path d="M4 20v-2M9 20v-5M14 20v-8M19 20V7"/><path d="m3 3 18 18" stroke-width="2.4"/>'),
      batt: P('<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2"/>'),
      nav: P('<path d="M12 2 19 21 12 17 5 21z"/>'),
      pin: P('<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>'),
      users: P('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'),
      dots: P('<path d="M6 12h.5M12 12h.5M18 12h.5" stroke-width="3.4"/>'),
    };
    const ico = (k, s, col = 'currentColor') => `<span class="ic" style="width:${s}px;height:${s}px;color:${col}">${I[k]}</span>`;

    // covatom mark (paths traced from the brand logo)
    const MK_W = 632.9, MK_H = 391.14, MK_X0 = 195.53, MK_Y0 = 316.43;
    const C_PATH = 'M487.23 341.67A195.57 195.57 0 1 0 487.23 682.33A224.1 224.1 0 0 1 430.17 607.57A103.23 103.23 0 1 1 430.17 416.43A224.1 224.1 0 0 1 487.23 341.67Z';
    const O_PATH = 'M510.79 359.21A195.57 195.57 0 1 1 510.79 664.79A194.07 194.07 0 0 0 567.86 592.19A103.23 103.23 0 1 0 567.86 431.81A194.07 194.07 0 0 0 510.79 359.21Z';
    const B_PATH = 'M512 358.26A195.57 195.57 0 0 0 512 665.74A195.57 195.57 0 0 0 569.07 593.16A103.23 103.23 0 0 1 569.07 430.84A195.57 195.57 0 0 0 512 358.26Z';
    const mark = (h, a = '#fff', b = C.blue) => `<svg width="${(h * MK_W / MK_H).toFixed(1)}" height="${h}" viewBox="${MK_X0} ${MK_Y0} ${MK_W} ${MK_H}" style="display:block;flex:none"><path fill="${a}" d="${C_PATH}${O_PATH}"/><path fill="${b}" d="${B_PATH}"/></svg>`;

    // ───────────────────────── key times
    const QUAKE = 1.0, FAIL = 7.5, COV = 8.0, CREATE = 10.5, ROLL = 11.75;
    const SOS0 = 15.0, HOLD = 16.0, REL = 17.0, HOPS = [18.0, 18.5, 19.0], DROP = 21.0, FACT0 = 25.0, END = 29.0;

    // ───────────────────────── camera (fixed centre, log zoom pushes)
    const LZ = new Track(Math.log(1.06)).to(0, 0, SP.cam)
      .to(4.0, Math.log(1.02), SP.cam).to(SOS0, Math.log(1.08), SP.cam).to(REL + 0.25, Math.log(0.97), SP.cam)
      .to(DROP, Math.log(1.02), { w: 9, z: 1 }).to(FACT0 - 0.25, 0, SP.cam).to(END, Math.log(1.0), SP.cam);
    const camZ = (t) => Math.exp(LZ.at(t));

    // ───────────────────────── mesh map (one world SVG, screen-space coords)
    const NS = 'http://www.w3.org/2000/svg';
    const svg = W(`<svg width="1920" height="1080" viewBox="0 0 1920 1080" style="left:0;top:0;overflow:visible"></svg>`);
    const S = (tag, attrs, parent = svg) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
    // nodes: [letter, name, x, y]  (invented neighbours)
    const N = [['D', 'Dewi', 1720, 830], ['B', 'Pak Budi', 1480, 640], ['R', 'Rina', 1250, 470], ['Y', 'You', 1060, 270]];
    const X = [[1660, 330], [1840, 560], [1330, 860], [1110, 690], [1520, 200], [1860, 250], [1080, 930], [1600, 980]];
    const gLinks = S('g', {});
    const allN = [...N.map((n) => [n[2], n[3]]), ...X];
    for (let i = 0; i < allN.length; i++) for (let j = i + 1; j < allN.length; j++) {
      const d = Math.hypot(allN[i][0] - allN[j][0], allN[i][1] - allN[j][1]);
      if (d < 330) S('line', { x1: allN[i][0], y1: allN[i][1], x2: allN[j][0], y2: allN[j][1], stroke: 'rgba(127,178,255,0.16)', 'stroke-width': 3, 'stroke-dasharray': '2 12', 'stroke-linecap': 'round' }, gLinks);
    }
    const rangeRing = S('circle', { cx: N[0][2], cy: N[0][3], r: 300, fill: 'rgba(229,56,59,0.06)', stroke: 'rgba(229,56,59,0.45)', 'stroke-width': 3, 'stroke-dasharray': '10 14' });
    const hopLines = N.slice(1).map((b, i) => {
      const a = N[i], len = Math.hypot(a[2] - b[2], a[3] - b[3]);
      const e = S('line', { x1: a[2], y1: a[3], x2: b[2], y2: b[3], stroke: C.red, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': `${len} ${len}` }, gLinks);
      return { e, len };
    });

    // ───────────────────────── HERO: the one shape
    const hero = W(`<div style="overflow:hidden"></div>`);
    const HX = new Track(960), HY = new Track(540), HW = new Track(40), HH = new Track(40), HR = new Track(20);
    const HC = new ColorTrack(C.node);
    const morph = (t, x, y, w, h, r, col, sp = SP.shape) => {
      HX.to(t, x, sp); HY.to(t, y, sp); HW.to(t, w, sp); HH.to(t, h, sp); HR.to(t, r, sp); if (col) HC.to(t, col, SP.soft);
    };
    const lay = (w, h, html) => W(`<div class="lay" style="width:${w}px;height:${h}px;margin-left:${-w / 2}px;margin-top:${-h / 2}px">${html}</div>`, hero);

    // mesh nodes above the hero
    const mesh = W(`<div id="mesh"></div>`);
    const MESH_IN = REL + 0.25;
    const nodeEls = N.map(([l, name, x, y], i) => {
      const red = i === 0;
      const e = W(`<div style="left:${x - 44}px;top:${y - 44}px;width:88px;height:88px">
        <div class="c" style="position:absolute;inset:0;border-radius:44px;background:${red ? C.red : C.node};border:4px solid ${red ? '#fff' : C.line2};display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:800;color:#fff">${l}</div>
        <div style="position:absolute;left:-80px;width:248px;top:100px;text-align:center;font-size:26px;font-weight:700;color:${i === 3 ? '#fff' : C.soft}">${name}${red ? ' <span style="color:#FF8A8C">· SOS</span>' : ''}</div></div>`, mesh);
      return e;
    });
    const NODE_IN = (i) => (i === 0 ? MESH_IN : MESH_IN + 0.25 + (i - 1) * 0.125);
    nodeEls.forEach((e, i) => {
      show(e, NODE_IN(i), DROP + 0.1, (t) => `scale(${popS(t, NODE_IN(i), 0.5).toFixed(4)})`);
      if (i) cue(NODE_IN(i), 'tick');
      const c = e.querySelector('.c');
      if (i === 0) return;
      draws.push((t) => {
        const lit = t >= HOPS[i - 1] - 0.02;
        c.style.background = lit ? C.red : C.node;
        c.style.borderColor = lit ? '#fff' : C.line2;
        c.style.transform = `scale(${bump(t, HOPS[i - 1] + 0.02, 0.14, 0.08).toFixed(4)})`;
      });
    });
    const xEls = X.map(([x, y], i) => {
      const e = W(`<div style="left:${x - 26}px;top:${y - 26}px;width:52px;height:52px;border-radius:26px;background:${C.node};border:4px solid ${C.line2}"></div>`, mesh);
      const tin = MESH_IN + 0.5 + i * 0.0625;
      show(e, tin, DROP + 0.1, (t) => `scale(${popS(t, tin, 0.4).toFixed(4)})`);
      const tl = 19.5 + (i % 4) * 0.125;
      draws.push((t) => {
        const lit = t >= tl;
        e.style.background = lit ? '#FF8A8C' : C.node;
        e.style.borderColor = lit ? '#fff' : C.line2;
      });
      return e;
    });
    [0, 1, 2, 3].forEach((i) => cue(19.5 + i * 0.125, 'tick'));

    // ───────────────────────── captions (HUD, left column)
    const capStep = (tag, title, sub, tin, tout, tagCol = C.blueL, tagBg = 'rgba(22,119,255,.18)') => {
      const e = W(`<div style="left:130px;width:800px;top:0;height:1080px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center">
        <div class="row" style="height:50px;padding:0 22px;border-radius:25px;background:${tagBg};color:${tagCol};font-size:24px;font-weight:700;letter-spacing:.08em;gap:12px">${tag}</div>
        <div style="margin-top:26px;font-weight:800;font-size:92px;letter-spacing:-0.03em;line-height:1.02;color:#fff">${title}</div>
        <div style="margin-top:26px;font-weight:500;font-size:34px;line-height:1.35;color:${C.soft};max-width:700px">${sub}</div></div>`, hud);
      show(e, tin, tout); return e;
    };

    // ══════════════ A · 0–3.5  the quake: signal bars fall away
    cue(0.0, 'born');
    morph(0.0, 960, 540, 420, 150, 75, C.node, { w: 16, z: 0.85 });
    const sig = lay(420, 150, `<div class="row" style="left:0;top:0;width:420px;height:150px;justify-content:center;gap:28px">
        <div class="row" style="align-items:flex-end;gap:9px;height:70px">${[24, 38, 54, 70].map((h, i) => `<div class="bar" style="width:16px;height:${h}px;border-radius:4px;background:#fff;transform-origin:50% 100%"></div>`).join('')}</div>
        <div class="lb" style="position:relative;width:220px;height:58px"><span class="l1" style="position:absolute;left:0;top:0;font-size:48px;font-weight:800;color:#fff">5G</span><span class="l2" style="position:absolute;left:0;top:2px;font-size:42px;white-space:nowrap;font-weight:800;color:#FF8A8C">No service</span></div></div>`);
    show(sig, 0.25, 3.5);
    const bars = [...sig.querySelectorAll('.bar')], l1 = sig.querySelector('.l1'), l2 = sig.querySelector('.l2');
    // the tallest bar goes first, one per beat
    const barT = [2.5, 2.0, 1.5, 1.0];
    barT.forEach((k) => cue(k + 0.0, 'tick'));
    draws.push((t) => {
      bars.forEach((b, i) => {
        const k = barT[i], f = stepR(t - k, { w: 22, z: 0.8 });
        b.style.opacity = (1 - 0.82 * clamp(f)).toFixed(3);
        b.style.transform = `scaleY(${(1 - 0.75 * clamp(f)).toFixed(3)})`;
        b.style.background = t >= 3.0 ? '#FF8A8C' : '#fff';
      });
      const s = stepR(t - 3.0, SP.text);
      l1.style.opacity = (1 - clamp((t - 2.9) / 0.1)).toFixed(3);
      l2.style.opacity = s.toFixed(3); l2.style.filter = s < 0.98 ? `blur(${((1 - s) * 8).toFixed(2)}px)` : 'none';
    });
    HW.to(2.9, 470, SP.pop); HC.to(2.9, C.redD, SP.soft);
    cue(3.0, 'alert');
    const HOOK = [[QUAKE, 'When disaster comes,', '#fff', 236], [2.0, 'the network goes first.', C.blueL, 724]];
    HOOK.forEach(([k, s, col, y], i) => {
      const e = W(`<div style="left:0;width:1920px;top:${y}px;text-align:center;font-size:104px;font-weight:800;letter-spacing:-0.035em;line-height:1.05;color:${col}">${s}</div>`, hud);
      show(e, k, 3.45 + i * 0.06, (t) => `scale(${(1 + 0.2 * (1 - stepR(t - k, { w: 30, z: 0.9 }))).toFixed(4)})`);
      cue(k, 'slam', { n: i + 1 });
    });

    // ══════════════ B1 · 3.5–8  the phone: a message to Mom will not go
    const PW = 600, PH = 900, PCX = 1360, PCY = 540, PL = PCX - PW / 2, PT = PCY - PH / 2;
    morph(3.55, PCX, PCY, PW, PH, 56, '#FFFFFF');
    cue(3.5, 'whoosh', { v: 0.6 }); cue(4.0, 'settle');
    capStep('02:14 AM · EARTHQUAKE', 'Messages fail.<br>Calls drop.', 'Towers go dark. The network jams.<br>The people you need feel far away.', 4.0, 7.95, '#FF8A8C', 'rgba(229,56,59,.18)');
    cue(4.0, 'swap', { n: 1 });
    const mHead = lay(PW, PH, `<div class="row" style="left:28px;top:30px;height:84px;gap:16px">
        <span class="ic" style="width:36px;height:36px;color:${C.ink}">${I.back}</span>
        <div style="width:72px;height:72px;border-radius:36px;background:#B6C3DB;color:#fff;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:800">M</div>
        <div><div style="font-size:36px;font-weight:800;color:${C.ink};line-height:1.15">Mom</div>
        <div style="font-size:22px;font-weight:600;color:${C.muted}">last seen 01:58</div></div></div>
        <div style="left:0;top:140px;width:${PW}px;height:2px;background:${C.line}"></div>
        <div style="left:28px;top:182px;padding:20px 26px;border-radius:30px 30px 30px 8px;background:${C.grey};color:${C.ink};font-size:30px;font-weight:600">Goodnight, sleep well.</div>
        <div style="left:34px;top:270px;font-size:20px;font-weight:600;color:${C.soft}">22:41</div>`);
    show(mHead, 4.1, COV);
    const noSig = lay(PW, PH, `<div class="row" style="left:${PW - 28 - 196}px;top:50px;width:196px;height:50px;border-radius:25px;background:${C.redT};color:${C.red};font-size:22px;font-weight:700;gap:8px;justify-content:center">${ico('nosig', 24)}No service</div>`);
    show(noSig, 4.2, COV);
    const MSG = 'Are you okay?', MSG_T0 = 4.75, MSG_DT = 0.125, SEND = 6.5;
    for (let i = 0; i < MSG.length; i++) cue(MSG_T0 + i * MSG_DT, 'key');
    const inBar = lay(PW, PH, `<div class="row" style="left:28px;top:790px;width:${PW - 56 - 96}px;height:84px;border-radius:42px;background:${C.grey};padding:0 30px;font-size:32px;font-weight:600;color:${C.ink}"><span class="ph" style="position:absolute;color:${C.soft}">Message…</span><span class="ty"></span><span class="ca" style="display:inline-block;width:3px;height:36px;background:${C.blue};margin-left:3px"></span></div>
        <div class="sb" style="left:${PW - 28 - 84}px;top:790px;width:84px;height:84px;border-radius:42px;background:${C.blue};color:#fff;display:flex;align-items:center;justify-content:center">${ico('send', 38)}</div>`);
    show(inBar, 4.15, COV);
    const ty = inBar.querySelector('.ty'), ca = inBar.querySelector('.ca'), ph = inBar.querySelector('.ph'), sb = inBar.querySelector('.sb');
    cue(4.5, 'click'); cue(SEND, 'click'); cue(SEND, 'whoosh', { v: 0.3 });
    const bub = lay(PW, PH, `<div style="right:28px;top:560px;padding:20px 28px;border-radius:30px 30px 8px 30px;background:${C.blue};color:#fff;font-size:32px;font-weight:700">Are you okay?</div>`);
    show(bub, SEND + 0.02, COV, (t) => `scale(${popS(t, SEND, 0.8).toFixed(4)}) translateY(${px(-40 * stepR(t - FAIL, SP.soft))})`);
    bub.style.transformOrigin = '100% 100%';
    const st1 = lay(PW, PH, `<div class="row" style="right:32px;top:664px;gap:10px;font-size:23px;font-weight:600;color:${C.muted}"><span class="sp" style="display:inline-block;width:22px;height:22px;border-radius:11px;border:3px solid ${C.line};border-top-color:${C.blue}"></span>Sending…</div>`);
    show(st1, SEND + 0.25, FAIL - 0.1);
    const sp1 = st1.querySelector('.sp');
    const st2 = lay(PW, PH, `<div class="row" style="right:28px;top:626px;height:52px;padding:0 20px;border-radius:26px;background:${C.redT};gap:10px;font-size:23px;font-weight:700;color:${C.red}">${ico('alert', 24)}Not delivered · no signal</div>`);
    show(st2, FAIL, COV, (t) => `scale(${popS(t, FAIL, 0.8).toFixed(4)})`);
    st2.style.transformOrigin = '100% 50%';
    cue(FAIL, 'alert');
    draws.push((t) => {
      const sent = t >= SEND;
      const n = sent || t < MSG_T0 ? 0 : clamp(Math.floor((t - MSG_T0) / MSG_DT) + 1, 0, MSG.length);
      ty.textContent = MSG.slice(0, n);
      ph.style.opacity = n === 0 ? 1 : 0;
      ca.style.opacity = (t > 4.5 && (t < SEND && (t < MSG_T0 + MSG.length * MSG_DT || Math.floor(t * 2) % 2 === 0))) ? 1 : 0;
      sb.style.transform = `scale(${(press(t, SEND) * bump(t, MSG_T0 + MSG.length * MSG_DT, 0.08, 0.08)).toFixed(4)})`;
      sp1.style.transform = `rotate(${(t * 720).toFixed(1)}deg)`;
    });

    // ══════════════ B2 · 8–11  Covatom: the neighbours are still there
    capStep('COVATOM', 'Signal gone.<br>Neighbours near.', 'Covatom links phones directly over Wi-Fi Direct and Bluetooth. No internet, no credit, no towers, no account.', COV, 10.95);
    cue(COV, 'swap', { n: 2 }); cue(COV, 'whoosh', { v: 0.45 });
    HW.to(COV - 0.05, PW + 40, SP.pop).to(COV + 0.1, PW, SP.shape);
    const cHead = lay(PW, PH, `<div class="row" style="left:30px;top:36px;height:64px;gap:14px">${mark(36, C.ink, C.blue)}<div style="font-size:34px;font-weight:800;color:${C.ink};letter-spacing:-0.01em">covatom</div></div>
        <div class="row" style="left:${PW - 30 - 172}px;top:42px;width:172px;height:50px;border-radius:25px;background:${C.blueT};color:${C.blue};font-size:22px;font-weight:700;gap:8px;justify-content:center">${ico('bt', 22)}Offline</div>`);
    show(cHead, COV + 0.05, CREATE + 0.15);
    // radar
    const RC = [300, 268];
    const radar = lay(PW, PH, `<div style="left:0;top:0;width:${PW}px;height:420px">
        ${[150, 105, 60].map((r) => `<div style="position:absolute;left:${RC[0] - r}px;top:${RC[1] - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:${r}px;border:2px solid ${C.line}"></div>`).join('')}
        <div class="sw" style="position:absolute;left:${RC[0] - 150}px;top:${RC[1] - 150}px;width:300px;height:300px;border-radius:150px;border:3px solid ${C.blue}"></div>
        <div style="position:absolute;left:${RC[0] - 22}px;top:${RC[1] - 22}px;width:44px;height:44px;border-radius:22px;background:${C.blue};border:5px solid #fff;box-shadow:0 0 0 2px ${C.blue}"></div></div>`);
    show(radar, COV + 0.15, CREATE + 0.15);
    const sw = radar.querySelector('.sw');
    draws.push((t) => { const p = ((t - COV) / 1.0) % 1; sw.style.transform = `scale(${(0.15 + 0.85 * outQ(p)).toFixed(3)})`; sw.style.opacity = t < COV ? 0 : (0.7 * (1 - p)).toFixed(3); });
    const NEAR = [['R', 'Rina', 'wifi', 'Wi-Fi Direct · 40 m', 64, -40], ['B', 'Pak Budi', 'wifi', 'Wi-Fi Direct · 65 m', -96, 30], ['D', 'Dewi', 'bt', 'Bluetooth · 80 m', 118, 70], ['A', 'Adi', 'bt', 'Bluetooth · 95 m', -60, -126]];
    const nearHead = lay(PW, PH, `<div style="left:32px;top:432px;font-size:21px;font-weight:700;letter-spacing:.08em;color:${C.soft}">NEARBY PHONES</div>`);
    show(nearHead, COV + 0.3, CREATE + 0.15);
    NEAR.forEach(([l, name, ic, sub, dx, dy], i) => {
      const k = 8.5 + i * 0.25;
      const r = lay(PW, PH, `<div class="row" style="left:24px;top:${470 + i * 76}px;width:${PW - 48}px;height:68px;border-radius:22px;background:${C.grey};padding:0 16px;gap:16px">
        <div style="width:46px;height:46px;border-radius:23px;background:${C.blue};color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800">${l}</div>
        <div style="flex:1;font-size:26px;font-weight:800;color:${C.ink}">${name}</div>
        <div class="row" style="gap:8px;font-size:21px;font-weight:600;color:${C.muted}">${ico(ic, 22, C.blue)}${sub}</div></div>`);
      show(r, k, CREATE + 0.15, (t) => `scale(${popS(t, k, 0.85).toFixed(4)})`);
      const dot = lay(PW, PH, `<div style="left:${RC[0] + dx - 17}px;top:${RC[1] + dy - 17}px;width:34px;height:34px;border-radius:17px;background:${C.ink};color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:800;border:3px solid #fff">${l}</div>`);
      show(dot, k, CREATE + 0.15, (t) => `scale(${popS(t, k, 0.3).toFixed(4)})`);
      cue(k, 'pop', { n: i + 1 });
    });
    const cBtn = lay(PW, PH, `<div class="row" style="left:24px;top:796px;width:${PW - 48}px;height:76px;border-radius:38px;background:${C.blue};color:#fff;justify-content:center;gap:12px;font-size:28px;font-weight:800">${ico('users', 30)}Create group · 5 people</div>`);
    show(cBtn, 9.75, CREATE + 0.1, (t) => `scale(${(popS(t, 9.75, 0.85) * press(t, CREATE)).toFixed(4)})`);
    cue(9.75, 'pop'); cue(CREATE, 'click');

    // ══════════════ C · 11–15  roll call
    capStep('ROLL CALL', 'One tap.<br>Who’s safe?', 'Everyone answers safe or injured.<br>You see who hasn’t replied yet.', 11.0, 14.95);
    cue(11.0, 'swap', { n: 3 });
    const gHead = lay(PW, PH, `<div style="left:32px;top:34px;font-size:40px;font-weight:800;color:${C.ink};letter-spacing:-0.01em">Our street</div>
        <div class="row" style="left:32px;top:88px;gap:8px;font-size:22px;font-weight:600;color:${C.muted}">${ico('users', 22)}5 members · offline group</div>
        <div class="row" style="left:${PW - 30 - 172}px;top:44px;width:172px;height:50px;border-radius:25px;background:${C.grey};color:${C.muted};font-size:22px;font-weight:700;gap:8px;justify-content:center">${ico('lock', 22)}Encrypted</div>`);
    show(gHead, 11.05, SOS0 - 0.15);
    const rBtn = lay(PW, PH, `<div class="row" style="left:24px;top:150px;width:${PW - 48}px;height:88px;border-radius:44px;background:${C.blue};color:#fff;justify-content:center;gap:12px;font-size:30px;font-weight:800">${ico('check', 30)}Start roll call</div>`);
    show(rBtn, 11.1, ROLL + 0.08, (t) => `scale(${press(t, ROLL).toFixed(4)})`);
    cue(ROLL, 'click');
    const rWait = lay(PW, PH, `<div class="row" style="left:24px;top:150px;width:${PW - 48}px;height:88px;border-radius:44px;background:${C.blueT};color:${C.blue};justify-content:center;gap:12px;font-size:28px;font-weight:700"><span class="tx">Roll call sent · waiting…</span></div>`);
    show(rWait, ROLL + 0.1, SOS0 - 0.15);
    const rTx = rWait.querySelector('.tx');
    const ROWS = [['R', 'Rina', 'Safe', C.greenT, C.green, 12.25], ['B', 'Pak Budi', 'Safe', C.greenT, C.green, 12.75], ['D', 'Dewi', 'Injured', C.amberT, C.amber, 13.25], ['A', 'Adi', 'No reply', C.grey, C.muted, 13.75]];
    ROWS.forEach(([l, name, st, bg, col, k], i) => {
      const r = lay(PW, PH, `<div class="row" style="left:24px;top:${270 + i * 104}px;width:${PW - 48}px;height:92px;border-radius:26px;background:#fff;border:2px solid ${C.line};padding:0 18px;gap:18px">
        <div style="width:58px;height:58px;border-radius:29px;background:${i === 2 ? C.amber : '#B6C3DB'};color:#fff;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:800">${l}</div>
        <div style="flex:1;font-size:30px;font-weight:800;color:${C.ink}">${name}</div>
        <div style="position:relative;width:170px;height:52px">
          <div class="pd row" style="position:absolute;right:0;top:0;height:52px;padding:0 18px;border-radius:26px;background:${C.grey};color:${C.soft};gap:8px;font-size:22px;font-weight:700">${ico('dots', 26)}</div>
          <div class="ok row" style="position:absolute;right:0;top:0;height:52px;padding:0 20px;border-radius:26px;background:${bg};color:${col};gap:8px;font-size:23px;font-weight:800;transform-origin:100% 50%">${st === 'Safe' ? ico('check', 22) : st === 'Injured' ? ico('alert', 22) : ''}${st}</div></div></div>`);
      show(r, 11.25 + i * 0.125, SOS0 - 0.15);
      const pd = r.querySelector('.pd'), ok = r.querySelector('.ok');
      draws.push((t) => { const s = stepR(t - k, SP.pop); pd.style.opacity = t < k ? 1 : 0; ok.style.opacity = clamp(s * 1.5).toFixed(3); ok.style.transform = `scale(${(0.6 + 0.4 * s).toFixed(4)})`; });
      cue(k, st === 'Safe' ? 'check' : st === 'Injured' ? 'alert' : 'tick', { n: i + 1 });
    });
    const sum = lay(PW, PH, `<div class="row" style="left:24px;top:716px;width:${PW - 48}px;height:150px;gap:14px">
        ${[['2', 'Safe', C.green, C.greenT], ['1', 'Injured', C.amber, C.amberT], ['1', 'No reply', C.muted, C.grey]].map(([n, s, col, bg]) => `<div style="flex:1;height:150px;border-radius:26px;background:${bg};display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font-size:56px;font-weight:800;color:${col};line-height:1">${n}</div><div style="margin-top:8px;font-size:22px;font-weight:700;color:${col}">${s}</div></div>`).join('')}</div>`);
    show(sum, 14.25, SOS0 - 0.15, (t) => `scale(${popS(t, 14.25, 0.9).toFixed(4)})`);
    cue(14.25, 'settle');
    draws.push((t) => { rTx.textContent = t >= 14.25 ? '3 of 4 replied' : 'Roll call sent · waiting…'; });

    // ══════════════ D · 15–21  SOS: one button, then it hops
    const SOSR = 340;
    morph(SOS0 - 0.1, PCX, PCY, SOSR, SOSR, SOSR / 2, C.red, { w: 15, z: 0.82 });
    cue(SOS0 - 0.1, 'whoosh', { v: 0.55 }); cue(SOS0 + 0.5, 'settle');
    capStep('SOS', 'One button.<br>Everyone knows.', 'Dewi is hurt. One hold alerts every phone in the group, with her distance, direction and battery.', SOS0, 17.45, '#FF8A8C', 'rgba(229,56,59,.18)');
    cue(SOS0, 'swap', { n: 4 });
    const sosTx = lay(SOSR, SOSR, `<div style="left:0;top:0;width:${SOSR}px;height:${SOSR}px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff">
        <div style="font-size:104px;font-weight:800;letter-spacing:0.02em;line-height:1">SOS</div>
        <div class="hl" style="margin-top:14px;font-size:24px;font-weight:700;opacity:.85">Hold to alert</div></div>`);
    show(sosTx, SOS0 + 0.15, REL + 0.1);
    const hl = sosTx.querySelector('.hl');
    draws.push((t) => { hl.textContent = t >= REL ? 'Sent' : t >= HOLD ? 'Sending…' : 'Hold to alert'; });
    // hold ring (world space, around the button)
    const RR = 214, RCIRC = 2 * Math.PI * RR;
    const ring = W(`<svg width="${2 * RR + 20}" height="${2 * RR + 20}" style="left:${PCX - RR - 10}px;top:${PCY - RR - 10}px;overflow:visible">
        <circle cx="${RR + 10}" cy="${RR + 10}" r="${RR}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="10"/>
        <circle class="pr" cx="${RR + 10}" cy="${RR + 10}" r="${RR}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" transform="rotate(-90 ${RR + 10} ${RR + 10})" stroke-dasharray="${RCIRC} ${RCIRC}"/></svg>`);
    show(ring, SOS0 + 0.3, REL + 0.15);
    const pr = ring.querySelector('.pr');
    draws.push((t) => { pr.setAttribute('stroke-dashoffset', (RCIRC * (1 - inOut(lin(t, HOLD, REL)))).toFixed(1)); });
    cue(HOLD, 'click'); cue(HOLD, 'drag', { d: 1.0 }); cue(REL, 'release'); cue(REL, 'alert');
    // shock rings on release
    const waves = [0, 1, 2].map(() => W(`<div style="left:${PCX - 170}px;top:${PCY - 170}px;width:340px;height:340px;border-radius:170px;border:5px solid ${C.red}"></div>`));
    draws.push((t) => waves.forEach((e, i) => {
      const p = lin(t, REL + i * 0.12, REL + i * 0.12 + 0.9);
      e.style.visibility = p > 0 && p < 1 ? 'visible' : 'hidden';
      e.style.transform = `scale(${(1 + 2.6 * outQ(p)).toFixed(3)})`; e.style.opacity = (0.6 * (1 - p)).toFixed(3);
    }));
    // the button collapses into Dewi's node, then hops toward you
    const HALO = 120;
    morph(REL + 0.25, N[0][2], N[0][3], HALO, HALO, HALO / 2, C.red, { w: 13, z: 0.9 });
    cue(REL + 0.25, 'whoosh', { v: 0.5 });
    capStep('BLUETOOTH RELAY', 'Out of range?<br>It hops.', 'About 50–100 m per group. Bluetooth relays pass it phone to phone, and LoRa radios stretch it to kilometres.', 17.5, DROP - 0.1);
    cue(17.5, 'swap', { n: 5 });
    N.slice(1).forEach((n, i) => {
      const k = HOPS[i], sp = { w: 14, z: 0.9 };
      HX.to(k - 0.4, n[2], sp); HY.to(k - 0.4, n[3], sp);
      HW.to(k - 0.4, 50, { w: 30, z: 1 }); HH.to(k - 0.4, 50, { w: 30, z: 1 }); HR.to(k - 0.4, 25, { w: 30, z: 1 });
      HW.to(k - 0.08, HALO, SP.pop); HH.to(k - 0.08, HALO, SP.pop); HR.to(k - 0.08, HALO / 2, SP.pop);
      cue(k, 'note', { n: i + 2 });
    });
    cue(19.5, 'shimmer'); cue(19.0, 'riser', { d: 2.0 });
    // alert chip lands on "You"
    const youChip = W(`<div class="row" style="left:${N[3][2] + 70}px;top:${N[3][3] - 96}px;height:58px;padding:0 22px;border-radius:29px;background:#fff;color:${C.red};font-size:26px;font-weight:800;gap:10px;transform-origin:0 100%">${ico('alert', 28)}SOS from Dewi · 85 m</div>`, mesh);
    show(youChip, HOPS[2] + 0.25, DROP - 0.05, (t) => `scale(${popS(t, HOPS[2] + 0.25, 0.7).toFixed(4)})`);
    cue(HOPS[2] + 0.25, 'pop');

    // ══════════════ E · 21–25  drop: it bursts open into the offline compass
    morph(DROP - 0.3, PCX, PCY, PW, PH, 56, '#FFFFFF', { w: 15, z: 0.8 });
    cue(DROP, 'drop'); cue(DROP, 'slam', { n: 6 }); cue(DROP - 0.3, 'whoosh', { v: 1 });
    capStep('OFFLINE COMPASS', 'Find them.<br>Even offline.', 'Distance, direction and battery on every SOS. The compass leads the way, no map data needed.', DROP, FACT0 - 0.3);
    const eHead = lay(PW, PH, `<div class="row" style="left:28px;top:32px;height:84px;gap:16px">
        <div style="width:76px;height:76px;border-radius:38px;background:${C.red};color:#fff;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:800">D</div>
        <div><div style="font-size:36px;font-weight:800;color:${C.ink};line-height:1.15">Dewi</div>
        <div style="font-size:22px;font-weight:600;color:${C.muted}">Injured · via 2 relays</div></div></div>
        <div class="row" style="left:${PW - 28 - 140}px;top:48px;width:140px;height:54px;border-radius:27px;background:${C.red};color:#fff;font-size:24px;font-weight:800;gap:8px;justify-content:center">${ico('alert', 24)}SOS</div>
        <div style="left:0;top:140px;width:${PW}px;height:2px;background:${C.line}"></div>`);
    show(eHead, DROP + 0.05, FACT0 - 0.3);
    const DC = [300, 360], DR = 170;
    let ticks = '';
    for (let i = 0; i < 72; i++) { const a = i * 5 * Math.PI / 180, r1 = i % 18 === 0 ? DR - 26 : i % 2 === 0 ? DR - 14 : DR - 8; ticks += `<line x1="${(DR + Math.sin(a) * r1).toFixed(1)}" y1="${(DR - Math.cos(a) * r1).toFixed(1)}" x2="${(DR + Math.sin(a) * DR).toFixed(1)}" y2="${(DR - Math.cos(a) * DR).toFixed(1)}" stroke="${i % 18 === 0 ? C.ink : '#C5CCDA'}" stroke-width="${i % 18 === 0 ? 4 : 2}" stroke-linecap="round"/>`; }
    const dial = lay(PW, PH, `<div style="left:${DC[0] - DR}px;top:${DC[1] - DR}px;width:${2 * DR}px;height:${2 * DR}px">
        <svg width="${2 * DR}" height="${2 * DR}" style="position:absolute;left:0;top:0">${ticks}</svg>
        ${[['N', 0, -1], ['E', 1, 0], ['S', 0, 1], ['W', -1, 0]].map(([s, x, y]) => `<div style="position:absolute;left:${DR + x * (DR - 54) - 20}px;top:${DR + y * (DR - 54) - 18}px;width:40px;text-align:center;font-size:26px;font-weight:800;color:${s === 'N' ? C.red : C.muted}">${s}</div>`).join('')}
        <div class="nd" style="position:absolute;left:${DR - 30}px;top:${DR - 112}px;width:60px;height:224px;transform-origin:30px 112px">
          <svg width="60" height="224" viewBox="0 0 60 224"><path d="M30 0 L52 112 L30 100 L8 112 Z" fill="${C.blue}"/><path d="M30 224 L52 112 L30 124 L8 112 Z" fill="#D3DAE6"/></svg></div>
        <div style="position:absolute;left:${DR - 14}px;top:${DR - 14}px;width:28px;height:28px;border-radius:14px;background:#fff;border:6px solid ${C.ink}"></div></div>`);
    show(dial, DROP + 0.15, FACT0 - 0.3, (t) => `scale(${popS(t, DROP + 0.15, 0.8).toFixed(4)})`);
    const nd = dial.querySelector('.nd');
    const ANG = new Track(-160).to(DROP + 0.2, 45, { w: 9, z: 0.55 }).to(22.5, 38, SP.soft).to(23.5, 46, SP.soft);
    draws.push((t) => { nd.style.transform = `rotate(${ANG.at(t).toFixed(2)}deg)`; });
    cue(DROP + 0.5, 'settle');
    const tile = (x, ic, lab) => `<div style="left:${x}px;top:570px;width:172px;height:150px;border-radius:26px;background:${C.grey};padding:20px 20px">
        <div class="row" style="gap:8px;font-size:20px;font-weight:700;color:${C.muted}">${ico(ic, 20)}${lab}</div>`;
    const tiles = lay(PW, PH, `${tile(24, 'pin', 'Distance')}<div class="dv" style="margin-top:14px;font-size:50px;font-weight:800;color:${C.ink};line-height:1">85 m</div></div>
        ${tile(214, 'nav', 'Direction')}<div style="margin-top:14px;font-size:50px;font-weight:800;color:${C.ink};line-height:1">NE</div></div>
        ${tile(404, 'batt', 'Battery')}<div style="margin-top:14px;font-size:50px;font-weight:800;color:${C.amber};line-height:1">34%</div></div>`);
    show(tiles, 21.5, FACT0 - 0.3);
    cue(21.5, 'pop');
    const dv = tiles.querySelector('.dv');
    const DIST = [85, 62, 41, 23, 12], DIST_T = [21.5, 22.0, 22.5, 23.0, 23.5];
    DIST_T.slice(1).forEach((k) => cue(k, 'tick'));
    draws.push((t) => {
      let i = 0; DIST_T.forEach((k, j) => { if (t >= k) i = j; });
      dv.textContent = `${DIST[i]} m`;
      dv.style.transform = `scale(${bump(t, DIST_T[i], 0.08, 0.07).toFixed(4)})`;
    });
    const walk = lay(PW, PH, `<div class="row" style="left:24px;top:752px;width:${PW - 48}px;height:110px;border-radius:30px;background:${C.blueT};color:${C.blue};justify-content:center;gap:14px;font-size:30px;font-weight:800">${ico('nav', 30)}Head north-east</div>`);
    show(walk, 21.75, 24.0);
    const found = lay(PW, PH, `<div class="row" style="left:24px;top:752px;width:${PW - 48}px;height:110px;border-radius:30px;background:${C.green};color:#fff;justify-content:center;gap:14px;font-size:30px;font-weight:800">${ico('check', 32)}You reached Dewi</div>`);
    show(found, 24.0, FACT0 - 0.3, (t) => `scale(${popS(t, 24.0, 0.85).toFixed(4)})`);
    cue(24.0, 'check');

    // ══════════════ F · 25–28.5  what makes it work: one pill per beat (all from covatom.com)
    const FACTS = [
      ['No internet. No credit. No towers.', C.blue, '#fff'],
      ['No account needed', '#FFFFFF', C.ink],
      ['Encrypted · zero servers', C.node, '#fff'],
      ['50–100 m per group', C.blue, '#fff'],
      ['Bluetooth relays go further', '#FFFFFF', C.ink],
      ['Kilometres with LoRa radio', C.node, '#fff'],
      ['4,000+ downloads in week one', C.blue, '#fff'],
    ];
    const FS = 76, FH = 172;
    FACTS.forEach(([s, bg, col], i) => {
      const k = FACT0 + i * 0.5, last = i === FACTS.length - 1;
      const w = Math.ceil(measure(s, `800 ${FS}px ${F}`)) + 140;
      morph(k - 0.12, 960, 540, w, FH, FH / 2, bg, { w: 24, z: 0.82 });
      const out = last ? END - 0.35 : k + 0.5 - 0.13;
      const e = lay(w, FH, `<div class="row" style="left:0;top:0;width:${w}px;height:${FH}px;justify-content:center;font-size:${FS}px;font-weight:800;letter-spacing:-0.02em;color:${col}">${s}</div>`);
      show(e, k - 0.1, out, '', 0.07);
      cue(k, 'slam', { n: (i % 4) + 1 });
    });
    const tag = W(`<div style="left:0;width:1920px;top:300px;text-align:center;font-size:30px;font-weight:700;letter-spacing:.1em;color:${C.soft}">BUILT FOR THE MOMENT THE SIGNAL DIES</div>`, hud);
    show(tag, FACT0, END - 0.4);
    const real = W(`<div style="left:0;width:1920px;top:712px;text-align:center;font-size:26px;font-weight:600;color:${C.soft}">Android app · about 550 KB · iPhone and laptop join through the browser</div>`, hud);
    show(real, 28.0, END - 0.4);

    // ══════════════ G · 29–34  it folds into the icon, which melts into the logo's navy
    const IC = 300;
    morph(END - 0.3, 960, 380, IC, IC, 72, C.navy, { w: 17, z: 0.82 });
    cue(END - 0.3, 'whoosh', { v: 0.5 }); cue(END, 'slam', { n: 5 }); cue(END, 'settle');
    const icn = lay(IC, IC, `<div style="left:${(IC - 168 * MK_W / MK_H) / 2}px;top:${(IC - 168) / 2}px">${mark(168, '#fff', C.blue)}</div>`);
    show(icn, END + 0.02, null, (t) => `scale(${popS(t, END, 0.6).toFixed(4)})`);
    const word = W(`<div style="left:0;width:1920px;top:560px;text-align:center;font-size:132px;font-weight:800;letter-spacing:-0.04em;line-height:1;color:#fff">covatom</div>`, hud);
    show(word, 29.5, null, (t) => `scale(${popS(t, 29.5, 0.9).toFixed(4)})`); cue(29.5, 'pop');
    const tagl = W(`<div style="left:0;width:1920px;top:722px;text-align:center;font-size:44px;font-weight:600;color:${C.blueL}">Connecting in Crisis.</div>`, hud);
    show(tagl, 30.0, null); cue(30.0, 'swap', { n: 6 });
    const cta = W(`<div class="row" style="left:${960 - 230}px;top:838px;width:460px;height:96px;border-radius:48px;background:${C.blue};color:#fff;justify-content:center;font-size:38px;font-weight:800">covatom.com</div>`, hud);
    show(cta, 31.0, null, (t) => `scale(${(popS(t, 31.0, 0.8) * bump(t, 32.0, 0.04, 0.1)).toFixed(4)})`);
    cue(31.0, 'cta'); cue(31.5, 'shimmer'); cue(32.0, 'tick');
    const free = W(`<div style="left:0;width:1920px;top:962px;text-align:center;font-size:26px;font-weight:600;color:${C.soft}">Free · Android in closed testing on Google Play</div>`, hud);
    show(free, 31.5, null);

    // ───────────────────────── cursor (world space, drives the phone UI)
    const cur = W(`<div style="left:0;top:0;width:0;height:0">
        <svg width="46" height="52" viewBox="0 0 40 46" style="position:absolute;left:-5px;top:-4px"><path d="M4 3 L4 37 L13 29 L19 43 L26 40 L20 26 L33 26 Z" fill="${C.navy}" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/></svg>
        <div class="pl" style="position:absolute;left:34px;top:46px;height:42px;padding:0 18px;border-radius:21px;color:#fff;font-size:22px;font-weight:700;display:flex;align-items:center;white-space:nowrap;border:3px solid #fff"></div>
        <div class="rp" style="position:absolute;left:-34px;top:-34px;width:68px;height:68px;border-radius:34px;border:3px solid ${C.blue}"></div></div>`);
    const rp = cur.querySelector('.rp'), pl = cur.querySelector('.pl');
    const CXT = new Track(1900), CYT = new Track(1100);
    const go = (tArrive, x, y, lead = 0.45) => { CXT.to(tArrive - lead, x, SP.cursor); CYT.to(tArrive - lead, y, SP.cursor); };
    go(4.5, PL + 200, PT + 832, 0.4);
    CXT.to(4.75, PL + 420, SP.cursor); CYT.to(4.75, PT + 720, SP.cursor);
    go(SEND, PL + PW - 70, PT + 832, 0.5);
    CXT.to(SEND + 0.3, PL + 500, SP.cursor); CYT.to(SEND + 0.3, PT + 760, SP.cursor);
    CXT.to(8.6, PL + PW + 60, SP.cursor); CYT.to(8.6, PT + 640, SP.cursor);
    go(CREATE, PL + 330, PT + 834, 0.5);
    go(ROLL, PL + 330, PT + 196, 0.55);
    CXT.to(ROLL + 0.3, PL + 520, SP.cursor); CYT.to(ROLL + 0.3, PT + 300, SP.cursor);
    CXT.to(13.9, 1880, { w: 6, z: 1 }); CYT.to(13.9, 1060, { w: 6, z: 1 });
    // Dewi's hand on the SOS button
    CXT.to(14.9, 1900, SP.snap); CYT.to(14.9, 1000, SP.snap);
    go(HOLD, PCX + 18, PCY + 40, 0.6);
    CXT.to(REL + 0.15, 1900, { w: 7, z: 1 }); CYT.to(REL + 0.15, 1020, { w: 7, z: 1 });
    const CLICKS = [4.5, SEND, CREATE, ROLL, HOLD];
    const CURWIN = [[4.0, 14.2], [15.1, 17.6]];
    draws.push((t) => {
      const x = CXT.at(t), y = CYT.at(t);
      const vx = (CXT.at(t + 0.01) - CXT.at(t - 0.01)) / 0.02;
      let o = 0;
      for (const [a, b] of CURWIN) o = Math.max(o, lin(t, a, a + 0.15) * (1 - lin(t, b - 0.25, b)));
      let s = 1; for (const tc of CLICKS) s *= press(t, tc);
      if (t > HOLD && t < REL) s = Math.min(s, 0.86);
      cur.style.opacity = o.toFixed(3);
      cur.style.visibility = o > 0.001 ? 'visible' : 'hidden';
      cur.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${clamp(-vx * 0.004, -12, 12).toFixed(2)}deg) scale(${s.toFixed(4)})`;
      const dewi = t > 14.5;
      pl.textContent = dewi ? 'Dewi' : 'You';
      pl.style.background = dewi ? C.amber : C.blue;
      pl.style.transform = `translateX(${clamp(-vx * 0.01, -24, 24).toFixed(2)}px)`;
      let rr = null; for (const tc of CLICKS) { const r = ripple(t, tc); if (r) rr = r; }
      rp.style.opacity = rr ? rr.o.toFixed(3) : 0; rp.style.transform = rr ? `scale(${rr.s.toFixed(3)})` : 'none';
      rp.style.borderColor = dewi ? '#fff' : C.blue;
    });

    // ───────────────────────── seek
    window.seek = (t) => {
      const z = camZ(t);
      const hit = (k, a, d = 0.1) => (t >= k ? a * Math.exp(-(t - k) / d) : 0);
      const sh = hit(QUAKE, 16, 0.35) + hit(2.0, 6) + hit(3.0, 4) + hit(FAIL, 3) + hit(REL, 5) + hit(DROP, 10) + hit(END, 4);
      const sx = Math.sin(t * 83) * sh, sy = Math.cos(t * 71) * sh;
      world.style.transform = `translate(${(960 + sx).toFixed(2)}px,${(540 + sy).toFixed(2)}px) scale(${z.toFixed(5)}) translate(-960px,-540px)`;
      hud.style.transform = `translate(${(sx * 0.4).toFixed(2)}px,${(sy * 0.4).toFixed(2)}px)`;
      stage.style.background = C.navy;
      // light pools: cold blue at night, a red pulse during the SOS
      const redK = lin(t, REL - 0.2, REL + 0.2) * (1 - lin(t, DROP, DROP + 0.6));
      const endK = lin(t, END, END + 1);
      bloom.style.background = `radial-gradient(900px 700px at 1360px 540px, rgba(22,119,255,${(0.16 * (1 - redK) * (1 - endK)).toFixed(3)}), rgba(0,0,0,0) 70%),` +
        `radial-gradient(800px 700px at 1500px 640px, rgba(229,56,59,${(0.16 * redK).toFixed(3)}), rgba(0,0,0,0) 70%),` +
        `radial-gradient(900px 600px at 960px 420px, rgba(22,119,255,${(0.14 * endK).toFixed(3)}), rgba(0,0,0,0) 70%)`;
      // mesh
      const meshO = lin(t, MESH_IN - 0.1, MESH_IN + 0.3) * (1 - lin(t, DROP - 0.25, DROP + 0.05));
      svg.style.opacity = meshO.toFixed(3);
      svg.style.visibility = meshO > 0.001 ? 'visible' : 'hidden';
      rangeRing.setAttribute('r', (300 * (0.4 + 0.6 * stepR(t - MESH_IN, SP.soft))).toFixed(1));
      hopLines.forEach(({ e, len }, i) => {
        const k = HOPS[i], p = clamp(stepR(t - (k - 0.4), { w: 14, z: 1 }) * 1.05);
        e.setAttribute('stroke-dashoffset', (len * (1 - p)).toFixed(1));
      });
      mesh.style.visibility = t > MESH_IN - 0.1 && t < DROP + 0.2 ? 'visible' : 'hidden';
      draws.forEach((f) => f(t));
      // hero
      const w = HW.at(t), h = HH.at(t), x = HX.at(t), y = HY.at(t);
      hero.style.left = px(x - w / 2); hero.style.top = px(y - h / 2);
      hero.style.width = px(w); hero.style.height = px(h);
      hero.style.borderRadius = px(Math.min(HR.at(t), Math.min(w, h) / 2));
      hero.style.background = HC.at(t);
      const inMap = t > REL + 0.2 && t < DROP - 0.2;
      const iconK = lin(t, END - 0.3, END + 0.4);
      hero.style.boxShadow = inMap ? '0 0 0 16px rgba(229,56,59,.22)'
        : t >= END - 0.3 ? `0 30px 80px rgba(0,0,0,${(0.35 * (1 - iconK)).toFixed(3)})`
          : (t > 15 && t < REL + 0.2) ? '0 0 0 0 rgba(0,0,0,0), 0 30px 90px rgba(0,0,0,.35)' : '0 30px 90px rgba(0,0,0,.35)';
      let s = popS(t, 0.0, 0.3);
      s *= bump(t, QUAKE + 0.03, 0.12, 0.09) * bump(t, 2.0, 0.06, 0.08) * bump(t, 3.0, 0.1, 0.08);
      if (t > HOLD && t < REL + 0.2) s *= 1 - 0.05 * stepR(t - HOLD, SP.pop) + 0.05 * stepR(t - REL, SP.pop);
      s *= bump(t, REL, 0.1, 0.08) * bump(t, 19.5, 0.12, 0.12);
      s *= bump(t, DROP + 0.03, 0.05, 0.08);
      FACTS.forEach((_, i) => { s *= bump(t, FACT0 + i * 0.5 + 0.02, 0.05, 0.06); });
      s *= bump(t, END + 0.03, 0.06, 0.08);
      hero.style.transform = `scale(${s.toFixed(4)})`;
    };
    window.FILM = {
      width: 1920, height: 1080, bpm: 120, duration: 34.0,
      sections: { intro: [0, 4], build: [17, 21], drop: [21, 23], outro: [29, 34] },
      cues: cues.sort((a, b) => a.t - b.t),
    };
    window.seek(0);
    window.READY = true;
  } catch (err) {
    window.FILM_ERROR = String(err && err.stack || err);
  }
})();
