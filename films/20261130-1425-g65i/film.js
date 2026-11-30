// Covatom · "The red button". Landscape 1920×1080, 120 BPM, 60 s.
// One family, one quake, one shape: Ibu's phone (Senior mode) → the glass of tea that ripples → black →
// Dimas's dialer (call failed) → Covatom: no signal, 3 phones connected → it shrinks into a dot on the dark
// kampung → push to Ibu: her phone, the red button, hold 3 s → SOS hops window to window → Dimas's phone
// floods red → compass, metres falling → walkie-talkie → (drop) two rings meet → meeting point + roll call →
// Rina's chat in another city → the app icon and the closing line.
(async function () {
  try {
    const { clamp, lerp, outQ, stepR, Track, ColorTrack, SP, vis, applyVis, press, ripple } = M;
    const C = {
      navy: '#0F1B35', node: '#1B2A55', line2: '#2C3D66', deep: '#16234A',
      blue: '#1677FF', blueL: '#7FB2FF', blueT: '#E7F0FF',
      ink: '#0F1B35', muted: '#6B7690', soft: '#9AA7C4', line: '#E3E7EF', grey: '#F1F3F7',
      red: '#E5383B', redT: '#FDECEC', green: '#12A150', greenT: '#E3F6EA', amber: '#C97A00', amberT: '#FFF3DC',
      pink: '#E2557F', orange: '#F08A24', warm: '#F3E3C6', tea: '#8A4A1F',
    };
    const F = "'Plus Jakarta Sans'";
    await Promise.all([400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px ${F}`).catch(() => null)));
    await document.fonts.load(`italic 500 40px ${F}`).catch(() => null);
    await document.fonts.ready;

    const cues = [];
    const cue = (t, k, o = {}) => cues.push({ t, k, ...o });
    const stage = document.getElementById('stage');
    const bloom = document.getElementById('bloom');
    const fx = document.getElementById('fx');
    const world = document.getElementById('world');
    const hud = document.getElementById('hud');
    const draws = [];
    const W = (html, parent = world) => { const d = document.createElement('div'); d.innerHTML = html.trim(); const e = d.firstElementChild; if (!e.style.position) e.style.position = 'absolute'; parent.appendChild(e); return e; };
    const show = (e, tin, tout, extra = '', d = 0.12) => draws.push((t) => applyVis(e, vis(t, tin, tout, d), typeof extra === 'function' ? extra(t) : extra));
    const popS = (t, tin, s0 = 0.6) => s0 + (1 - s0) * stepR(t - tin, SP.pop);
    const bump = (t, tc, a = 0.06, d = 0.08) => 1 + a * Math.exp(-(((t - tc) / d) ** 2));
    const lin = (t, a, b) => clamp((t - a) / (b - a));
    const px = (v) => v.toFixed(2) + 'px';

    const P = (d, sw = 2) => `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    const I = {
      check: P('<path d="M20 6 9 17l-5-5"/>', 2.8),
      mic: P('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', 2.2),
      phone: P('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>', 2.2),
      nav: P('<path d="M12 2 19 21 12 17 5 21z" fill="currentColor"/>', 1.6),
      back: P('<path d="m15 5-7 7 7 7"/>', 2.4),
      walk: P('<circle cx="13" cy="4" r="2"/><path d="m9 21 3-7 3 3v5M7 12l3-4 4 1 3 4"/>', 2.2),
      drop: P('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>', 2.2),
      wave: P('<path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/>', 2.4),
      flag: P('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', 2.2),
      bt: P('<path d="m7 7 10 10-5 4V3l5 4L7 17"/>', 2.2),
    };
    const bars = (n, col) => `<svg width="30" height="20" viewBox="0 0 30 20">${[0, 1, 2, 3].map((i) => `<rect x="${i * 8}" y="${14 - i * 4}" width="5" height="${6 + i * 4}" rx="1.5" fill="${col}" opacity="${i < n ? 1 : 0.22}"/>`).join('')}</svg>`;
    // Covatom mark (vector, from the brand files)
    const MK_W = 632.9, MK_H = 391.14, MK_X0 = 195.53, MK_Y0 = 316.43;
    const C_PATH = 'M487.23 341.67A195.57 195.57 0 1 0 487.23 682.33A224.1 224.1 0 0 1 430.17 607.57A103.23 103.23 0 1 1 430.17 416.43A224.1 224.1 0 0 1 487.23 341.67Z';
    const O_PATH = 'M510.79 359.21A195.57 195.57 0 1 1 510.79 664.79A194.07 194.07 0 0 0 567.86 592.19A103.23 103.23 0 1 0 567.86 431.81A194.07 194.07 0 0 0 510.79 359.21Z';
    const B_PATH = 'M512 358.26A195.57 195.57 0 0 0 512 665.74A195.57 195.57 0 0 0 569.07 593.16A103.23 103.23 0 0 1 569.07 430.84A195.57 195.57 0 0 0 512 358.26Z';
    const mark = (h, a = '#fff', b = C.blue) => `<svg width="${(h * MK_W / MK_H).toFixed(1)}" height="${h}" viewBox="${MK_X0} ${MK_Y0} ${MK_W} ${MK_H}" style="display:block;flex:none"><path fill="${a}" d="${C_PATH}${O_PATH}"/><path fill="${b}" d="${B_PATH}"/></svg>`;
    const av = (l, col, d, fs) => `<div style="width:${d}px;height:${d}px;border-radius:${d / 2}px;background:${col};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:${fs}px;flex:none">${l}</div>`;

    // ───────────────────────── geometry
    const PW = 420, PH = 860, PR = 62;
    const RX = 1290, CX = 960, PY = 530;
    const sx = (cx, x) => cx - PW / 2 + x, sy = (y) => PY - PH / 2 + y;   // phone space → world

    // ───────────────────────── key times (all on the 120 BPM grid)
    const TOG = 1.0, SEN = 1.5, PUSH = 4.0, PULL = 5.0;
    const NIGHT = 6.0, QUAKE = 7.0, BLACK = 9.5;
    const DIAL = 10.0, FAIL = 11.0, OPEN = 12.75, COV = 13.0, SHRINK = 14.5, MAP1 = 15.0, PUSHI = 16.0, IBU = 16.6;
    const HOLD = 18.5, SENT = 21.5, MAP2 = 22.0, HOPS = [22.5, 23.0, 23.5, 23.75, 24.0], PUSHD = 24.25, DSOS = 25.0;
    const COMING = 26.0, GUIDE = 26.5, RUN = 27.0, CORNER = 32.0, WALKIE = 35.0, TALK0 = 35.5, TALK1 = 37.5, HEARS = 38.0;
    const DROP = 40.0, MEET = 46.0, ROLL = 47.5, ALLSAFE = 50.0, RINA = 52.0, MSG = 52.5, TYPE0 = 54.0, SEND = 55.0;
    const END = 56.0, DUR = 60.0;

    // ───────────────────────── stage colour + camera
    const BG = new ColorTrack(C.warm)
      .to(NIGHT - 0.1, '#2A1C11', { w: 6, z: 1 })
      .to(BLACK, '#030409', { w: 40, z: 1 })
      .to(DIAL, '#0A1124', { w: 5, z: 1 })
      .to(RUN, '#070B16', { w: 6, z: 1 })
      .to(DROP, '#211A26', { w: 8, z: 1 })
      .to(MEET, '#12203E', { w: 5, z: 1 })
      .to(RINA, '#0D1630', { w: 6, z: 1 })
      .to(END - 0.2, C.navy, { w: 6, z: 1 });
    const camZ = new Track(1.0)
      .to(0, 1.04, { w: 1.2, z: 1 }).to(NIGHT, 1.0, SP.cam).to(QUAKE, 1.05, { w: 1.5, z: 1 }).to(DIAL, 1.0, SP.cam)
      .to(IBU, 1.03, { w: 1.4, z: 1 }).to(MAP2, 1.0, SP.cam).to(RUN, 1.06, { w: 1, z: 1 }).to(WALKIE, 1.0, SP.cam)
      .to(DROP, 1.05, { w: 2, z: 1 }).to(MEET, 1.0, SP.cam).to(RINA, 1.03, { w: 1.4, z: 1 }).to(END, 1.0, SP.cam);

    // ───────────────────────── FX layer: bulb, alley walls
    const bulb = W(`<div style="left:${CX - 40}px;top:-20px;width:80px;height:340px;transform-origin:40px 0">
      <div style="position:absolute;left:38px;top:0;width:4px;height:300px;background:#3A2A1C"></div>
      <div class="b" style="position:absolute;left:14px;top:290px;width:52px;height:52px;border-radius:26px;background:#FFD08A"></div></div>`, fx);
    const bulbB = bulb.querySelector('.b');
    const walls = [];
    for (let i = 0; i < 18; i++) {
      const side = i % 2, h = 180 + ((i * 97) % 220), w = 40 + ((i * 53) % 70);
      walls.push({ e: W(`<div style="width:${w}px;height:${h}px;border-radius:10px;background:#16213D"></div>`, fx), side, h, w, ph: (i * 211) % 1920, sp: 900 + (i % 3) * 500 });
    }

    // ───────────────────────── MAP: the dark kampung, top-down
    const map = W(`<div id="map"></div>`);
    const MN = { D: [1640, 250], n1: [1500, 385], n2: [1375, 520], n3: [1240, 650], n4: [1105, 790], I: [985, 930] };
    const CHAIN = ['I', 'n4', 'n3', 'n2', 'n1', 'D'];
    const OTHERS = [[1760, 520], [1580, 690], [1250, 300], [1030, 520], [1420, 880], [1790, 840], [860, 700], [1120, 380], [700, 420], [560, 820], [1880, 380]];
    {
      let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
      let roofs = '';
      for (let gy = -1; gy < 10; gy++) for (let gx = -1; gx < 15; gx++) {
        const w = 96 + rnd() * 40, h = 70 + rnd() * 30, x = gx * 146 + (gy % 2) * 40 + rnd() * 16, y = gy * 122 + rnd() * 14;
        roofs += `<div style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;width:${w.toFixed(0)}px;height:${h.toFixed(0)}px;border-radius:10px;background:#131E3B;border-top:3px solid #1C2A4F"></div>`;
      }
      W(`<div style="left:0;top:0;width:1920px;height:1080px">${roofs}</div>`, map).querySelectorAll('div').forEach((d) => { d.style.position = 'absolute'; });
    }
    const NS = 'http://www.w3.org/2000/svg';
    const msvg = W(`<svg width="1920" height="1080" viewBox="0 0 1920 1080" style="left:0;top:0;overflow:visible"></svg>`, map);
    const S = (tag, attrs, parent = msvg) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
    for (let i = 0; i < CHAIN.length - 1; i++) {
      const a = MN[CHAIN[i]], b = MN[CHAIN[i + 1]];
      S('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: 'rgba(127,178,255,0.22)', 'stroke-width': 4, 'stroke-dasharray': '2 14', 'stroke-linecap': 'round' });
    }
    const hopLines = CHAIN.slice(1).map((k, i) => {
      const a = MN[CHAIN[i]], b = MN[k], len = Math.hypot(a[0] - b[0], a[1] - b[1]);
      return { e: S('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: C.red, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': `${len} ${len}`, 'stroke-dashoffset': len }), len };
    });
    const hopRings = CHAIN.map((k) => S('circle', { cx: MN[k][0], cy: MN[k][1], r: 40, fill: 'none', stroke: C.red, 'stroke-width': 5, opacity: 0 }));
    const ND = 72;
    const otherEls = OTHERS.map(([x, y]) => W(`<div style="left:${x - 14}px;top:${y - 14}px;width:28px;height:28px;border-radius:14px;background:#2C3D66"></div>`, map));
    const nodeEl = {};
    for (const k of CHAIN) {
      const [x, y] = MN[k], big = k === 'D' || k === 'I', d = big ? ND : 44;
      const lbl = k === 'D' ? 'Dimas' : k === 'I' ? 'Ibu' : '';
      nodeEl[k] = W(`<div style="left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px">
        <div class="c" style="position:absolute;inset:0;border-radius:${d / 2}px;background:${k === 'D' ? C.blue : k === 'I' ? C.pink : '#2C3D66'};display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:800;color:#fff">${big ? lbl[0] : ''}</div>
        ${lbl ? `<div style="position:absolute;left:${d / 2 - 100}px;width:200px;top:${d + 8}px;text-align:center;font-size:26px;font-weight:700;color:#fff">${lbl}</div>` : ''}</div>`, map);
    }
    // map camera: screen = A + s·(p − F)
    const MS = new Track(2.2), MAx = new Track(960), MAy = new Track(540), MFx = new Track(MN.D[0]), MFy = new Track(MN.D[1]);
    const MSP = { w: 10, z: 1 };
    const mapTo = (t, Ax, Ay, Fx, Fy, s, sp = MSP) => { MAx.to(t, Ax, sp); MAy.to(t, Ay, sp); MFx.to(t, Fx, sp); MFy.to(t, Fy, sp); MS.to(t, s, sp); };
    const mapSet = (t, Ax, Ay, Fx, Fy, s) => mapTo(t, Ax, Ay, Fx, Fy, s, SP.snap);
    mapTo(MAP1 + 0.05, MN.D[0], MN.D[1], MN.D[0], MN.D[1], 1);
    mapSet(PUSHI, MN.I[0], MN.I[1], MN.I[0], MN.I[1], 1);
    mapTo(PUSHI + 0.01, 960, 540, MN.I[0], MN.I[1], 2.4);
    mapSet(MAP2 - 0.05, 960, 540, MN.I[0], MN.I[1], 2.4);
    mapTo(MAP2 + 0.05, MN.I[0], MN.I[1], MN.I[0], MN.I[1], 1);
    mapSet(PUSHD, MN.D[0], MN.D[1], MN.D[0], MN.D[1], 1);
    mapTo(PUSHD + 0.01, 960, 540, MN.D[0], MN.D[1], 2.4);
    const MAPWIN = [[MAP1, IBU], [MAP2, DSOS]];
    const inMap = (t) => MAPWIN.some(([a, b]) => t >= a && t < b);

    // ───────────────────────── HERO: the one shape
    const hero = W(`<div style="overflow:hidden"></div>`);
    const HX = new Track(RX), HY = new Track(PY), HW = new Track(60), HH = new Track(60), HR = new Track(30), HROT = new Track(0);
    const HC = new ColorTrack('#FFFFFF');
    const morph = (t, x, y, w, h, r, col, sp = SP.shape) => {
      HX.to(t, x, sp); HY.to(t, y, sp); HW.to(t, w, sp); HH.to(t, h, sp); HR.to(t, r, sp); if (col) HC.to(t, col, SP.soft);
    };
    const snapTo = (t, x, y, w, h, r, col) => { morph(t, x, y, w, h, r, null, SP.snap); if (col) HC.to(t, col, SP.snap); };
    const lay = (w, h, html) => W(`<div class="lay" style="width:${w}px;height:${h}px;margin-left:${-w / 2}px;margin-top:${-h / 2}px">${html}</div>`, hero);
    const scr = (html) => lay(PW, PH, html);
    const A = (x, y, w, h, inner, st = '') => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${inner}</div>`;
    const statusBar = (time, col, n) => A(30, 18, 360, 30, `<div class="row" style="justify-content:space-between;height:30px;font-size:20px;font-weight:700;color:${col}"><span>${time}</span><span class="bars">${bars(n, col)}</span></div>`);

    // phone born
    morph(0, RX, PY, PW, PH, PR, '#FFFFFF', { w: 14, z: 0.86 });

    // ══════════════ A · 0–6  the porch: Senior mode, the red button planted
    const s0 = scr(statusBar('18:04', C.ink, 4) +
      A(28, 70, 364, 50, `<div class="row" style="gap:14px;font-size:36px;font-weight:800;color:${C.ink}"><span style="color:${C.ink}">‹</span>Profile</div>`) +
      A(28, 150, 364, 120, `<div class="row" style="gap:18px;height:120px;padding:0 22px;border-radius:26px;background:${C.grey}">${av('I', C.pink, 72, 32)}<div><div style="font-size:28px;font-weight:800;color:${C.ink}">Ibu Ratna</div><div style="font-size:19px;font-weight:600;color:${C.muted}">Family · 3 people</div></div></div>`) +
      A(34, 310, 300, 30, `<div style="font-size:18px;font-weight:700;letter-spacing:.1em;color:${C.muted}">DISPLAY</div>`) +
      A(28, 350, 364, 116, `<div class="row" style="height:116px;padding:0 22px;border-radius:26px;background:#fff;border:2px solid ${C.line};justify-content:space-between"><div><div style="font-size:26px;font-weight:800;color:${C.ink}">Senior mode</div><div style="font-size:17px;font-weight:600;color:${C.muted};white-space:normal;width:210px;line-height:1.3">Big buttons: SOS, I'm safe, Talk</div></div><div class="tg" style="position:relative;width:80px;height:46px;border-radius:23px;background:${C.line}"><div class="kn" style="position:absolute;top:5px;height:36px;border-radius:18px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.18)"></div></div></div>`) +
      A(28, 490, 364, 100, `<div class="row" style="height:100px;padding:0 22px;border-radius:26px;background:#fff;border:2px solid ${C.line};gap:16px"><div style="width:44px;height:44px;color:${C.red}">${I.drop}</div><div><div style="font-size:24px;font-weight:800;color:${C.ink}">Medical card</div><div style="font-size:17px;font-weight:600;color:${C.muted}">Blood type O · penicillin</div></div></div>`));
    show(s0, 0.15, SEN - 0.15, '', 0.1);
    const tg = s0.querySelector('.tg'), kn = s0.querySelector('.kn');
    const KL = new Track(5).to(TOG, 39, { w: 17, z: 0.9 }), KR = new Track(41).to(TOG, 75, { w: 32, z: 0.9 });
    const TGC = new ColorTrack(C.line).to(TOG, C.blue, SP.text);
    draws.push((t) => { kn.style.left = px(KL.at(t)); kn.style.width = px(KR.at(t) - KL.at(t)); tg.style.background = TGC.at(t); });
    cue(0, 'born'); cue(TOG, 'toggle'); cue(SEN, 'swap', { n: 1 });

    // senior home (shared by three screens)
    const senior = (time, col, nb, extra = '', label = '') => statusBar(time, col, nb) +
      A(28, 66, 364, 44, `<div class="row" style="gap:12px;font-size:30px;font-weight:800;color:${C.ink}">${mark(26, C.ink, C.blue)}Covatom</div>`) +
      A(28, 128, 364, 50, `<div class="row" style="gap:10px;height:50px;padding:0 18px;border-radius:25px;background:${C.grey};width:max-content;font-size:20px;font-weight:700;color:${C.ink}">${av('I', C.pink, 32, 16)}Ibu Ratna</div>`) +
      A(85, 265, 250, 250, `<svg class="ring" width="290" height="290" viewBox="0 0 290 290" style="position:absolute;left:-20px;top:-20px;overflow:visible"><circle cx="145" cy="145" r="138" fill="none" stroke="${C.redT}" stroke-width="10"/><circle class="arc" cx="145" cy="145" r="138" fill="none" stroke="${C.red}" stroke-width="10" stroke-linecap="round" transform="rotate(-90 145 145)" stroke-dasharray="0 1000"/></svg><div class="sos" style="position:absolute;inset:0;border-radius:125px;background:${C.red};display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff"><div class="w" style="font-size:76px;font-weight:800;letter-spacing:-0.02em;line-height:1">SOS</div><div class="h" style="margin-top:6px;font-size:20px;font-weight:800;letter-spacing:.16em">HOLD</div></div>`) +
      (label ? A(28, 540, 364, 34, `<div style="text-align:center;font-size:24px;font-weight:800;color:${C.red}">${label}</div>`) : '') +
      A(28, 598, 364, 96, `<div class="row" style="height:96px;border-radius:28px;background:${C.green};justify-content:center;gap:14px;color:#fff;font-size:34px;font-weight:800"><span style="width:34px;height:34px">${I.check}</span>I'm safe</div>`) +
      A(28, 710, 364, 96, `<div class="row" style="height:96px;border-radius:28px;background:${C.blue};justify-content:center;gap:14px;color:#fff;font-size:34px;font-weight:800"><span style="width:34px;height:34px">${I.mic}</span>Talk</div>`) + extra;
    const s1 = scr(senior('18:04', C.ink, 4));
    show(s1, SEN, NIGHT - 0.3, '', 0.1);
    const s1sos = s1.querySelector('.sos');
    const PULSES = [2.0, 2.5, 3.0];
    const s1ring = W(`<div style="position:absolute;left:${85 - 10}px;top:${265 - 10}px;width:270px;height:270px;border-radius:135px;border:6px solid ${C.red}"></div>`, s1);
    draws.push((t) => {
      let s = 1; PULSES.forEach((p) => { s *= bump(t, p, 0.06, 0.08); });
      s1sos.style.transform = `scale(${s.toFixed(4)})`;
      let rr = null; PULSES.forEach((p) => { const r = ripple(t, p, 0.5); if (r) rr = r; });
      s1ring.style.opacity = rr ? (rr.o * 1.6).toFixed(3) : 0;
      s1ring.style.transform = rr ? `scale(${(0.9 + 0.35 * (rr.s - 0.3) / 1.3).toFixed(3)})` : 'none';
    });
    cue(2.0, 'pop'); cue(2.5, 'note', { n: 3 }); cue(3.0, 'note', { n: 5 });
    // Ibu pushes the phone away, Dimas presses it back into her hands
    HX.to(PUSH, RX + 230, { w: 12, z: 0.9 }); HROT.to(PUSH, 7, { w: 12, z: 0.9 });
    HX.to(PULL, RX, { w: 12, z: 0.9 }); HROT.to(PULL, 0, { w: 12, z: 0.9 });
    cue(PUSH, 'drag', { d: 0.5 }); cue(PUSH + 0.5, 'release'); cue(PULL, 'drag', { d: 0.5 }); cue(PULL + 0.5, 'release'); cue(PULL + 0.5, 'settle');

    // ══════════════ B · 6–10  night: the phone becomes the glass of tea; the bulb swings; black
    morph(NIGHT, CX, 560, 400, 400, 200, C.tea, { w: 12, z: 0.86 });
    HC.to(BLACK, '#0A0A10', { w: 40, z: 1 });
    const glass = lay(400, 400, `<div style="left:0;top:0;width:400px;height:400px;border-radius:200px;border:16px solid rgba(255,230,200,.28)"></div>
      ${[0, 1, 2, 3].map((i) => `<div class="rp" style="left:${200 - 60 - i * 40}px;top:${200 - 60 - i * 40}px;width:${120 + i * 80}px;height:${120 + i * 80}px;border-radius:50%;border:3px solid rgba(255,214,160,.5)"></div>`).join('')}
      <div style="left:80px;top:70px;width:90px;height:44px;border-radius:50%;background:rgba(255,240,215,.35);transform:rotate(-30deg)"></div>`);
    show(glass, NIGHT + 0.15, BLACK, '', 0.25);
    const rps = [...glass.querySelectorAll('.rp')];
    draws.push((t) => {
      const q = lin(t, QUAKE, QUAKE + 0.4);
      rps.forEach((e, i) => {
        const ph = (t - QUAKE) * 3.2 - i * 0.25;
        const s = 1 + q * 0.12 * Math.sin(ph * Math.PI * 2);
        e.style.transform = `scale(${s.toFixed(4)})`;
        e.style.opacity = (q * (0.9 - i * 0.18)).toFixed(3);
      });
    });
    cue(NIGHT, 'whoosh', { v: 0.35 }); cue(6.5, 'settle');
    cue(QUAKE, 'drop'); cue(7.5, 'tick'); cue(7.75, 'tick'); cue(8.0, 'slam', { n: 1 }); cue(8.5, 'tick'); cue(8.75, 'tick'); cue(9.0, 'drop'); cue(BLACK, 'slam', { n: 0 });
    const chip = (txt, tin, tout, col = '#fff', bg = 'rgba(255,255,255,.1)') => {
      const e = W(`<div class="row" style="left:140px;top:96px;height:54px;padding:0 24px;border-radius:27px;background:${bg};color:${col};font-size:24px;font-weight:700;letter-spacing:.02em">${txt}</div>`, hud);
      show(e, tin, tout); return e;
    };
    chip('18:04 · Ibu Ratna’s porch', 0.25, NIGHT - 0.3, C.ink, 'rgba(15,27,53,.08)');
    chip('21:46 · Ibu, alone at home', NIGHT + 0.25, BLACK - 0.2, '#FFE2BE', 'rgba(255,214,160,.12)');

    // ══════════════ C · 10–15  Dimas: call failed → Covatom still sees 3 phones
    snapTo(DIAL - 0.3, CX, 560, 400, 400, 200, null);
    morph(DIAL, CX, PY, PW, PH, PR, '#0B1226', { w: 14, z: 0.86 });
    HC.to(DIAL, '#111A33', { w: 10, z: 1 });
    const dial = scr(`${A(30, 18, 360, 30, `<div class="row" style="justify-content:space-between;height:30px;font-size:20px;font-weight:700;color:#fff"><span>21:47</span><span class="bw"></span></div>`)}
      ${A(135, 170, 150, 150, av('I', C.pink, 150, 64))}
      ${A(0, 350, 420, 60, `<div style="text-align:center;font-size:46px;font-weight:800;color:#fff">Ibu</div>`)}
      <div class="st0" style="left:0;top:418px;width:420px;text-align:center;font-size:24px;font-weight:600;color:${C.soft}">Calling…</div>
      <div class="st1" style="left:0;top:418px;width:420px;text-align:center;font-size:24px;font-weight:800;color:#FF8A8C">Call failed · No service</div>
      ${A(170, 560, 80, 80, `<div style="width:80px;height:80px;border-radius:40px;background:${C.red};color:#fff;padding:20px;transform:rotate(135deg)">${I.phone}</div>`)}
      <div class="op" style="left:40px;top:720px;width:340px;height:80px;border-radius:24px;background:#fff;display:flex;align-items:center;justify-content:center;gap:12px;font-size:26px;font-weight:800;color:${C.ink}">${mark(24, C.ink, C.blue)}Open Covatom</div>`);
    show(dial, DIAL + 0.1, COV - 0.12, '', 0.1);
    const bw = dial.querySelector('.bw');
    show(dial.querySelector('.st0'), DIAL + 0.2, FAIL - 0.1, '', 0.08);
    show(dial.querySelector('.st1'), FAIL, null, (t) => `translateX(${(Math.sin((t - FAIL) * 70) * 10 * Math.exp(-(t - FAIL) / 0.15)).toFixed(2)}px)`);
    show(dial.querySelector('.op'), 12.25, null, (t) => `scale(${(popS(t, 12.25, 0.8) * press(t, OPEN)).toFixed(4)})`);
    const BARS = [10.5, 10.75, FAIL];
    draws.push((t) => { const n = 3 - BARS.filter((b) => t >= b).length; bw.innerHTML = bars(n, n ? '#fff' : '#FF8A8C'); });
    cue(DIAL, 'born'); cue(10.5, 'tick'); cue(10.75, 'tick'); cue(FAIL, 'alert');
    [11.5, 12.0].forEach((k) => cue(k, 'note', { n: 0 })); cue(12.25, 'pop'); cue(OPEN, 'click'); cue(COV, 'swap', { n: 2 });
    HC.to(COV - 0.1, '#FFFFFF', SP.text);
    const covH = scr(statusBar('21:47', C.ink, 0) +
      A(28, 66, 364, 44, `<div class="row" style="gap:12px;font-size:30px;font-weight:800;color:${C.ink}">${mark(26, C.ink, C.blue)}Covatom</div>`) +
      `<div class="pill" style="left:28px;top:126px;height:46px;padding:0 18px;border-radius:23px;background:${C.blueT};display:flex;align-items:center;gap:10px;font-size:20px;font-weight:700;color:${C.navy};white-space:nowrap"><span style="width:10px;height:10px;border-radius:5px;background:${C.blue}"></span>No signal · 3 phones connected</div>` +
      A(32, 206, 300, 26, `<div style="font-size:17px;font-weight:700;letter-spacing:.1em;color:${C.muted}">PEOPLE NEARBY</div>`) +
      [['B', 'Pak Budi', C.amber], ['W', 'Bu Wati', C.green], ['Y', 'Yoga', '#7A5AF8']].map(([l, n, c], i) =>
        `<div class="nb" style="left:28px;top:${244 + i * 92}px;width:364px;height:80px;border-radius:22px;background:${C.grey};display:flex;align-items:center;gap:16px;padding:0 18px">${av(l, c, 50, 22)}<div><div style="font-size:23px;font-weight:800;color:${C.ink}">${n}</div><div style="font-size:16px;font-weight:600;color:${C.muted}">Nearby · direct</div></div></div>`).join('') +
      A(28, 540, 364, 80, `<div class="row" style="height:80px;padding:0 18px;border-radius:22px;border:2px solid ${C.line};gap:16px">${av('I', C.pink, 50, 22)}<div><div style="font-size:23px;font-weight:800;color:${C.ink}">Ibu Ratna</div><div style="font-size:16px;font-weight:600;color:${C.muted}">Family · out of range</div></div></div>`) +
      A(0, 760, 420, 100, `<div style="position:absolute;left:0;top:20px;width:420px;height:80px;border-top:2px solid ${C.line}"></div><div style="position:absolute;left:170px;top:0;width:80px;height:80px;border-radius:40px;background:${C.red};color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800">SOS</div>`));
    show(covH, COV + 0.05, SHRINK - 0.1, '', 0.1);
    show(covH.querySelector('.pill'), 13.5, null, (t) => `scale(${popS(t, 13.5, 0.7).toFixed(4)})`);
    covH.querySelectorAll('.nb').forEach((e, i) => show(e, 13.75 + i * 0.25, null, (t) => `scale(${popS(t, 13.75 + i * 0.25, 0.85).toFixed(4)})`));
    cue(13.5, 'pop'); [13.75, 14.0, 14.25].forEach((k) => cue(k, 'tick'));
    chip('21:47 · Dimas, three streets away', DIAL + 0.25, SHRINK);
    // shrink into his dot on the map
    morph(SHRINK, 960, 540, ND * 2.2, ND * 2.2, ND * 1.1, C.blue, { w: 15, z: 1 });
    cue(SHRINK, 'whoosh', { v: 0.5 }); cue(MAP1, 'settle'); cue(15.5, 'pop');
    chip('Blackout · no towers, no power', MAP1 + 0.2, PUSHI + 0.4);

    // ══════════════ D · 16.6–22  Ibu: the red button, held for 3 seconds
    const ibuS = () => ND * MS.at(IBU);
    snapTo(IBU - 0.02, MAx.at(IBU) + MS.at(IBU) * (MN.I[0] - MFx.at(IBU)), MAy.at(IBU) + MS.at(IBU) * (MN.I[1] - MFy.at(IBU)), ibuS(), ibuS(), ibuS() / 2, C.pink);
    morph(IBU, RX, PY, PW, PH, PR, '#FFFFFF', { w: 12, z: 0.86 });
    cue(PUSHI, 'whoosh', { v: 0.6 }); cue(IBU, 'born');
    const s2 = scr(senior('21:48', C.ink, 0, '', 'Hold for 3 seconds'));
    show(s2, IBU + 0.1, SENT - 0.05, '', 0.08);
    const s2sos = s2.querySelector('.sos'), s2arc = s2.querySelector('.arc'), s2w = s2.querySelector('.w'), s2h = s2.querySelector('.h');
    const cnt = ['3', '2', '1'].map((n, i) => { const e = W(`<div style="left:85px;top:${265 + 70}px;width:250px;text-align:center;font-size:96px;font-weight:800;color:#fff;line-height:1">${n}</div>`, s2); show(e, HOLD + i + 0.02, HOLD + i + 0.92, '', 0.08); return e; });
    draws.push((t) => {
      const p = lin(t, HOLD, SENT), C2 = 2 * Math.PI * 138;
      s2arc.setAttribute('stroke-dasharray', `${(C2 * p).toFixed(1)} 1000`);
      const held = t >= HOLD && t < SENT;
      s2w.style.opacity = held ? 0 : 1; s2h.style.opacity = held ? 0 : 1;
      let s = held ? 0.94 : 1; [17.0, 18.0].forEach((k) => { s *= bump(t, k, 0.05, 0.1); }); [19.5, 20.5].forEach((k) => { s *= bump(t, k, 0.04, 0.07); });
      s2sos.style.transform = `scale(${s.toFixed(4)})`;
    });
    cue(17.0, 'note', { n: 0 }); cue(18.0, 'note', { n: 0 });
    cue(HOLD, 'click'); cue(HOLD, 'riser', { d: 3 }); cue(19.5, 'tick'); cue(20.5, 'tick');
    HC.to(SENT, C.red, { w: 30, z: 1 });
    const sent = scr(`${A(0, 300, 420, 120, `<div style="text-align:center;font-size:72px;font-weight:800;color:#fff;letter-spacing:-0.02em">SOS sent</div>`)}${A(40, 410, 340, 80, `<div style="text-align:center;font-size:24px;font-weight:600;color:#FFD9DA;white-space:normal;line-height:1.35">Every phone nearby<br>sounds the alarm</div>`)}`);
    show(sent, SENT + 0.02, SENT + 0.38, '', 0.08);
    cue(SENT, 'alert'); cue(SENT, 'slam', { n: 3 });
    chip('21:48 · Ibu, under the cupboard', IBU + 0.2, MAP2 - 0.2);
    // shrink into her red dot, the alarm hops window to window
    morph(SENT + 0.25, 960, 540, ND * 2.4, ND * 2.4, ND * 1.2, null, { w: 16, z: 1 });
    cue(MAP2, 'whoosh', { v: 0.5 });
    HOPS.forEach((k, i) => cue(k, 'pop'));
    chip('310 m between them', MAP2 + 0.2, PUSHD + 0.5);

    // ══════════════ E · 25–27  Dimas's phone floods red
    const dS = () => ND * MS.at(DSOS);
    snapTo(DSOS - 0.02, MAx.at(DSOS) + MS.at(DSOS) * (MN.D[0] - MFx.at(DSOS)), MAy.at(DSOS) + MS.at(DSOS) * (MN.D[1] - MFy.at(DSOS)), dS(), dS(), dS() / 2, C.red);
    morph(DSOS, CX, PY, PW, PH, PR, '#D92D32', { w: 13, z: 0.86 });
    cue(PUSHD, 'whoosh', { v: 0.6 }); cue(DSOS, 'alert'); cue(25.5, 'note', { n: 4 });
    const dsos = scr(`${A(28, 70, 200, 40, `<div class="row" style="height:40px;padding:0 16px;border-radius:20px;background:rgba(255,255,255,.18);width:max-content;font-size:17px;font-weight:800;letter-spacing:.08em;color:#fff">SOS · FAMILY</div>`)}
      ${A(150, 130, 120, 120, `<div style="width:120px;height:120px;border-radius:60px;background:#fff;box-shadow:0 0 0 14px rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:800;color:${C.pink}">I</div>`)}
      ${A(0, 282, 420, 60, `<div style="text-align:center;font-size:44px;font-weight:800;color:#fff;letter-spacing:-0.01em">Ibu needs help</div>`)}
      ${A(28, 360, 364, 110, `<div class="row" style="height:110px;border-radius:26px;background:#1A1416;padding:0 22px;gap:18px"><div style="width:62px;height:62px;border-radius:31px;background:#fff;color:${C.red};padding:15px;transform:rotate(-135deg)">${I.nav}</div><div><div style="font-size:44px;font-weight:800;color:#fff;line-height:1">310 m</div><div style="margin-top:6px;font-size:19px;font-weight:600;color:#D7C6C8">to the southwest</div></div></div>`)}
      ${A(28, 490, 364, 44, `<div class="row" style="height:44px;padding:0 16px;border-radius:22px;background:rgba(255,255,255,.16);width:max-content;gap:10px;font-size:18px;font-weight:700;color:#fff"><span style="width:20px;height:20px">${I.drop}</span>Blood type O · Allergy penicillin</div>`)}
      ${A(28, 546, 364, 44, `<div class="row" style="height:44px;padding:0 16px;border-radius:22px;background:rgba(255,255,255,.16);width:max-content;gap:10px;font-size:18px;font-weight:700;color:#fff"><span style="width:20px;height:20px">${I.bt}</span>Relayed by 4 phones nearby</div>`)}
      <div class="gd"style="left:28px;top:640px;width:364px;height:74px;border-radius:22px;background:#fff;display:flex;align-items:center;justify-content:center;gap:12px;font-size:26px;font-weight:800;color:${C.red}"><span style="width:26px;height:26px">${I.nav}</span>Guide me to Ibu</div>
      <div class="cm" style="left:28px;top:730px;width:176px;height:70px;border-radius:22px;border:2px solid rgba(255,255,255,.55);display:flex;align-items:center;justify-content:center;gap:10px;font-size:23px;font-weight:800;color:#fff"><span style="width:24px;height:24px">${I.walk}</span>I'm coming</div>
      ${A(216, 730, 176, 70, `<div class="row" style="height:70px;border-radius:22px;border:2px solid rgba(255,255,255,.55);justify-content:center;gap:10px;font-size:23px;font-weight:800;color:#fff"><span style="width:22px;height:22px">${I.phone}</span>Call</div>`)}`);
    show(dsos, DSOS + 0.08, RUN - 0.12, '', 0.1);
    const cm = dsos.querySelector('.cm'), gd = dsos.querySelector('.gd');
    draws.push((t) => {
      const on = t >= COMING;
      cm.style.background = on ? '#fff' : 'transparent'; cm.style.color = on ? C.red : '#fff';
      cm.style.transform = `scale(${(press(t, COMING) * bump(t, COMING + 0.12, 0.05, 0.08)).toFixed(4)})`;
      gd.style.transform = `scale(${press(t, GUIDE).toFixed(4)})`;
    });
    cue(COMING, 'click'); cue(COMING + 0.125, 'check'); cue(GUIDE, 'click');
    chip('21:49 · Dimas', DSOS + 0.2, RUN);

    // ══════════════ F · 27–35  the run: compass, metres falling
    HC.to(RUN - 0.1, '#111C38', SP.text);
    morph(RUN, CX, PY, PW, PH, PR, null, { w: 14, z: 0.9 });
    cue(RUN, 'swap', { n: 3 }); cue(RUN, 'whoosh', { v: 0.5 });
    const DIST = [310, 290, 265, 240, 220, 195, 170, 150, 125, 105, 90, 75, 60, 50, 40];
    const D0 = 27.5;
    const comp = scr(`${A(30, 66, 360, 50, `<div style="font-size:34px;font-weight:800;color:#fff">Compass</div>`)}
      ${A(30, 112, 360, 30, `<div style="font-size:18px;font-weight:600;color:${C.soft}">Direction and distance, no internet</div>`)}
      <div class="dial" style="left:45px;top:170px;width:330px;height:330px;border-radius:165px;border:3px solid ${C.line2};background:#0C1530">
        ${Array.from({ length: 36 }, (_, i) => `<div style="position:absolute;left:163px;top:6px;width:4px;height:${i % 9 === 0 ? 20 : 10}px;border-radius:2px;background:${i % 9 === 0 ? '#fff' : C.line2};transform-origin:2px 159px;transform:rotate(${i * 10}deg)"></div>`).join('')}
        ${[['N', 0], ['E', 90], ['S', 180], ['W', 270]].map(([l, a]) => `<div style="position:absolute;left:145px;top:30px;width:40px;text-align:center;font-size:24px;font-weight:800;color:${l === 'N' ? '#FF8A8C' : C.soft};transform-origin:20px 135px;transform:rotate(${a}deg)">${l}</div>`).join('')}
      </div>
      <div class="arr" style="left:150px;top:275px;width:120px;height:120px;color:${C.red}">${I.nav}</div>
      ${A(0, 528, 420, 34, `<div style="text-align:center;font-size:26px;font-weight:700;color:#fff">Ibu <span style="color:#FF8A8C">· SOS</span></div>`)}
      <div class="dd" style="left:0;top:566px;width:420px;height:110px;overflow:hidden"></div>
      ${A(0, 680, 420, 34, `<div style="text-align:center;font-size:24px;font-weight:600;color:${C.soft}">to the southwest</div>`)}
      ${A(28, 748, 364, 64, `<div class="row" style="height:64px;border-radius:22px;background:rgba(229,56,59,.16);justify-content:center;gap:10px;font-size:21px;font-weight:700;color:#FF8A8C"><span style="width:22px;height:22px">${I.walk}</span>You replied: I'm coming</div>`)}`);
    show(comp, RUN + 0.08, WALKIE - 0.12, '', 0.1);
    const dd = comp.querySelector('.dd'), dialEl = comp.querySelector('.dial'), arr = comp.querySelector('.arr');
    DIST.forEach((v, i) => {
      const k = D0 + i * 0.5, e = W(`<div style="left:0;top:0;width:420px;text-align:center;font-size:104px;font-weight:800;letter-spacing:-0.03em;color:#fff;line-height:110px">${v}<span style="font-size:52px;color:${C.soft}"> m</span></div>`, dd);
      show(e, i === 0 ? RUN + 0.1 : k - 0.04, i === DIST.length - 1 ? WALKIE - 0.12 : k + 0.5 - 0.08, '', 0.07);
      if (i) cue(k, 'tick');
    });
    const HEAD = new Track(0).to(CORNER, 90, { w: 9, z: 0.86 });
    const ARR = new Track(-38).to(CORNER, -10, { w: 9, z: 0.86 });
    draws.push((t) => {
      const wob = Math.sin(t * Math.PI * 2) * 3;
      dialEl.style.transform = `rotate(${(HEAD.at(t) + wob * 0.5).toFixed(2)}deg)`;
      arr.style.transform = `rotate(${(ARR.at(t) - wob).toFixed(2)}deg)`;
    });
    cue(CORNER, 'whoosh', { v: 0.7 });
    chip('21:49 · 310 m to go', RUN + 0.2, WALKIE - 0.2);

    // ══════════════ G · 35–40  walkie-talkie: "I'm coming, Bu" → Ibu hears him
    HC.to(WALKIE - 0.1, '#1B2A55', SP.text);
    morph(WALKIE, RX, PY, PW, PH, PR, null, { w: 12, z: 0.88 });
    cue(WALKIE, 'swap', { n: 4 });
    const wk = scr(`${A(30, 66, 360, 50, `<div style="font-size:34px;font-weight:800;color:#fff">Walkie-talkie</div>`)}
      ${A(30, 112, 360, 30, `<div style="font-size:18px;font-weight:600;color:${C.soft}">Family · Ibu, Dimas, Rina</div>`)}
      ${[0, 1, 2].map((i) => `<div class="wr" style="left:${210 - 70 - i * 40}px;top:${330 - 70 - i * 40}px;width:${140 + i * 80}px;height:${140 + i * 80}px;border-radius:50%;border:3px solid rgba(127,178,255,${0.5 - i * 0.14})"></div>`).join('')}
      ${A(160, 280, 100, 100, `<div style="width:100px;height:100px;border-radius:50px;background:#2C3D66;color:#fff;padding:28px">${I.wave}</div>`)}
      <div class="wl0" style="left:0;top:500px;width:420px;text-align:center;font-size:26px;font-weight:700;color:#fff">Hold the button to talk</div>
      <div class="wl1" style="left:0;top:500px;width:420px;text-align:center;font-size:26px;font-weight:800;color:${C.blueL}">You are talking…</div>
      ${A(95, 560, 230, 60, `<div class="row" style="gap:25px;justify-content:center">${av('I', C.pink, 56, 24)}${av('D', C.blue, 56, 24)}${av('R', C.orange, 56, 24)}</div>`)}
      <div class="mic" style="left:135px;top:650px;width:150px;height:150px;border-radius:75px;background:${C.blue};color:#fff;padding:40px">${I.mic}</div>`);
    show(wk, WALKIE + 0.08, HEARS - 0.12, '', 0.1);
    show(wk.querySelector('.wl0'), WALKIE + 0.1, TALK0 + 0.05, '', 0.07);
    show(wk.querySelector('.wl1'), TALK0 + 0.1, HEARS - 0.12, '', 0.07);
    const mic = wk.querySelector('.mic'), wrs = [...wk.querySelectorAll('.wr')];
    draws.push((t) => {
      const held = t >= TALK0 && t < TALK1;
      mic.style.transform = `scale(${((held ? 0.9 : 1) * press(t, TALK0) * bump(t, TALK1 + 0.05, 0.06, 0.08)).toFixed(4)})`;
      wrs.forEach((e, i) => {
        const a = held ? 0.5 + 0.5 * Math.sin((t - TALK0) * Math.PI * 4 - i * 0.9) : 0;
        e.style.transform = `scale(${(1 + 0.08 * a).toFixed(4)})`;
        e.style.borderColor = held ? `rgba(127,178,255,${(0.35 + 0.5 * a * (1 - i * 0.25)).toFixed(3)})` : `rgba(127,178,255,${(0.5 - i * 0.14).toFixed(2)})`;
      });
    });
    cue(TALK0, 'toggle'); cue(36.0, 'note', { n: 2 }); cue(36.5, 'note', { n: 4 }); cue(37.0, 'note', { n: 5 }); cue(TALK1, 'release');
    chip('21:50 · Dimas, still running', WALKIE + 0.2, HEARS - 0.1);
    // Ibu's phone: "Dimas is talking"
    HC.to(HEARS - 0.1, '#FFFFFF', SP.text);
    cue(HEARS, 'swap', { n: 5 });
    const hears = scr(senior('21:50', C.ink, 0, `<div class="bn" style="left:16px;top:118px;width:388px;height:88px;border-radius:26px;background:${C.navy};display:flex;align-items:center;gap:14px;padding:0 18px;color:#fff">${av('D', C.blue, 54, 24)}<div style="font-size:27px;font-weight:800;flex:1">Dimas is talking</div><span style="width:34px;height:34px;color:${C.blueL}">${I.wave}</span></div>
      <div class="cm2" style="left:28px;top:536px;width:364px;height:46px;border-radius:23px;background:${C.greenT};display:flex;align-items:center;justify-content:center;gap:10px;font-size:20px;font-weight:800;color:${C.green}"><span style="width:22px;height:22px">${I.walk}</span>Dimas is coming · 40 m</div>`));
    show(hears, HEARS + 0.06, DROP - 0.35, '', 0.1);
    show(hears.querySelector('.bn'), HEARS + 0.1, null, (t) => `scale(${popS(t, HEARS + 0.1, 0.8).toFixed(4)})`);
    show(hears.querySelector('.cm2'), 38.5, null, (t) => `scale(${popS(t, 38.5, 0.8).toFixed(4)})`);
    hears.querySelector('.arc').setAttribute('stroke-dasharray', '1000 0');
    cue(38.5, 'pop'); cue(39.0, 'riser', { d: 1 });
    chip('21:50 · Ibu hears him', HEARS + 0.2, DROP - 0.2);

    // ══════════════ H · 40–46  (drop) the door opens: two rings meet
    const RD = 300, HOLE = 176;
    morph(DROP - 0.3, 1220, 520, RD, RD, RD / 2, C.pink, { w: 15, z: 0.82 });
    const hole1 = lay(RD, RD, `<div class="ho" style="left:${(RD - HOLE) / 2}px;top:${(RD - HOLE) / 2}px;width:${HOLE}px;height:${HOLE}px;border-radius:50%"></div>`);
    show(hole1, DROP - 0.1, MEET - 0.2, '', 0.1);
    const ho1 = hole1.querySelector('.ho');
    const dimRing = W(`<div style="left:0;top:0;width:${RD}px;height:${RD}px;border-radius:50%;background:${C.blue}"><div class="ho" style="position:absolute;left:${(RD - HOLE) / 2}px;top:${(RD - HOLE) / 2}px;width:${HOLE}px;height:${HOLE}px;border-radius:50%"></div></div>`);
    world.insertBefore(dimRing, hero);
    const ho2 = dimRing.querySelector('.ho');
    const DRX = new Track(2300).to(DROP - 0.3, 1220 + 190, { w: 15, z: 0.8 }).to(MEET, 960, { w: 15, z: 1 });
    show(dimRing, DROP - 0.3, MEET - 0.2, (t) => `translate(${(DRX.at(t) - RD / 2).toFixed(2)}px, ${(520 - RD / 2).toFixed(2)}px)`, 0.1);
    const rl = (txt, x, col) => { const e = W(`<div style="left:${x - 120}px;top:700px;width:240px;text-align:center;font-size:30px;font-weight:800;color:${col}">${txt}</div>`); show(e, DROP + 0.25, MEET - 0.2); return e; };
    rl('Ibu', 1170, '#FFB3C7'); rl('Dimas', 1460, C.blueL);
    draws.push((t) => { const c = BG.at(t); ho1.style.background = c; ho2.style.background = c; });
    cue(DROP, 'drop'); cue(DROP, 'slam', { n: 4 }); cue(DROP + 0.5, 'settle'); cue(44.0, 'note', { n: 3 }); cue(45.0, 'shimmer');
    chip('21:53 · the door opens', DROP + 0.2, MEET - 0.2, '#FFE2BE', 'rgba(255,214,160,.12)');

    // ══════════════ I · 46–52  meeting point + roll call
    const CW = 1000;
    HROT.to(MEET, 0);
    morph(MEET, 960, 540, CW, 250, 40, C.amberT, { w: 13, z: 0.86 });
    morph(ROLL, 960, 540, CW, 720, 40, null, { w: 12, z: 0.9 });
    const ann = W(`<div style="left:50%;top:0;width:${CW}px;height:250px;margin-left:${-CW / 2}px">
      <div style="position:absolute;left:56px;top:50px;display:flex;align-items:center;gap:12px;font-size:22px;font-weight:800;letter-spacing:.08em;color:${C.amber}"><span style="width:26px;height:26px">${I.flag}</span>ANNOUNCEMENT · NEIGHBOURHOOD</div>
      <div style="position:absolute;left:56px;top:96px;font-size:64px;font-weight:800;letter-spacing:-0.02em;color:${C.ink}">Meeting point: School Field 2</div></div>`, hero);
    show(ann, MEET + 0.12, ALLSAFE + 1.8, '', 0.1);
    const PEOPLE = [['I', 'Ibu Ratna', C.pink], ['D', 'Dimas', C.blue], ['B', 'Pak Budi', C.amber], ['W', 'Bu Wati', C.green]];
    const roll = W(`<div style="left:50%;top:230px;width:${CW}px;height:490px;margin-left:${-CW / 2}px">
      <div style="position:absolute;left:56px;top:6px;font-size:22px;font-weight:800;letter-spacing:.08em;color:${C.muted}">ROLL CALL</div>
      ${PEOPLE.map(([l, n, c], i) => `<div style="position:absolute;left:40px;top:${48 + i * 90}px;width:${CW - 80}px;height:78px;border-radius:24px;background:#fff;display:flex;align-items:center;gap:18px;padding:0 20px">${av(l, c, 52, 22)}<div style="font-size:30px;font-weight:800;color:${C.ink};flex:1">${n}</div><div class="rs" style="height:48px;padding:0 20px;border-radius:24px;display:flex;align-items:center;gap:10px;font-size:22px;font-weight:800"></div></div>`).join('')}
      <div class="all" style="position:absolute;left:${CW / 2 - 210}px;top:420px;width:420px;height:58px;border-radius:29px;background:${C.green};color:#fff;display:flex;align-items:center;justify-content:center;gap:12px;font-size:26px;font-weight:800"><span style="width:26px;height:26px">${I.check}</span>Everyone is safe</div></div>`, hero);
    show(roll, ROLL + 0.12, ALLSAFE + 1.8, '', 0.1);
    const rs = [...roll.querySelectorAll('.rs')], CHK = [48.0, 48.5, 49.0, 49.5];
    draws.push((t) => rs.forEach((e, i) => {
      const ok = t >= CHK[i];
      e.innerHTML = ok ? `<span style="width:22px;height:22px;display:inline-flex">${I.check}</span>Safe` : 'Waiting…';
      e.style.background = ok ? C.greenT : C.grey; e.style.color = ok ? C.green : C.muted;
      e.style.transform = `scale(${bump(t, CHK[i] + 0.03, 0.12, 0.07).toFixed(4)})`;
    }));
    show(roll.querySelector('.all'), ALLSAFE, null, (t) => `scale(${popS(t, ALLSAFE, 0.7).toFixed(4)})`);
    cue(MEET, 'whoosh', { v: 0.5 }); cue(46.5, 'pop'); cue(ROLL, 'swap', { n: 2 }); CHK.forEach((k) => cue(k, 'check')); cue(ALLSAFE, 'cta'); cue(50.5, 'shimmer'); cue(51.0, 'settle');
    chip('22:20 · School Field 2', MEET + 0.2, RINA - 0.2);

    // ══════════════ J · 52–56  Rina, another city: "I'm safe, dear"
    HC.to(RINA - 0.1, '#FFFFFF', SP.text);
    morph(RINA, RX, PY, PW, PH, PR, null, { w: 12, z: 0.88 });
    const REPLY = 'Thank God, Bu.';
    const chat = scr(statusBar('22:24', C.ink, 4) +
      A(20, 62, 380, 80, `<div class="row" style="gap:14px;height:80px"><span style="width:26px;height:26px;color:${C.ink}">${I.back}</span>${av('I', C.pink, 54, 24)}<div><div style="font-size:26px;font-weight:800;color:${C.ink}">Ibu</div><div style="font-size:16px;font-weight:600;color:${C.muted}">Family · far contact</div></div></div>`) +
      `<div style="left:20px;top:152px;width:380px;height:2px;background:${C.line}"></div>` +
      A(100, 190, 296, 120, `<div style="padding:16px 20px;border-radius:24px 24px 6px 24px;background:${C.blue};color:#fff;font-size:22px;font-weight:600;line-height:1.35;white-space:normal">Bu, are you okay? I saw the news.<div style="margin-top:6px;font-size:15px;opacity:.75">21:49</div></div>`) +
      `<div class="in" style="left:24px;top:330px;width:300px"><div style="padding:16px 20px;border-radius:24px 24px 24px 6px;background:${C.grey};color:${C.ink};font-size:24px;font-weight:700;line-height:1.35;white-space:normal">I'm safe, dear. Dimas is with me.<div style="margin-top:6px;font-size:15px;color:${C.muted}">22:24</div></div></div>` +
      `<div class="out" style="left:186px;top:480px;width:210px"><div style="padding:16px 20px;border-radius:24px 24px 6px 24px;background:${C.blue};color:#fff;font-size:22px;font-weight:600">${REPLY}</div></div>` +
      A(20, 760, 380, 70, `<div class="row" style="height:70px;border-radius:35px;background:${C.grey};padding:0 24px;font-size:22px;font-weight:600;color:${C.ink}"><span class="ty"></span><span class="ca" style="width:2px;height:28px;background:${C.blue};margin-left:2px"></span></div>`));
    show(chat, RINA + 0.08, END - 0.35, '', 0.1);
    show(chat.querySelector('.in'), MSG, null, (t) => `scale(${popS(t, MSG, 0.7).toFixed(4)})`);
    show(chat.querySelector('.out'), SEND + 0.05, null, (t) => `scale(${popS(t, SEND + 0.05, 0.7).toFixed(4)})`);
    const ty = chat.querySelector('.ty'), ca = chat.querySelector('.ca');
    for (let i = 0; i < REPLY.length; i++) cue(TYPE0 + i * 0.0625, 'key');
    draws.push((t) => {
      const n = t >= SEND ? 0 : clamp(Math.floor((t - TYPE0) / 0.0625) + 1, 0, REPLY.length);
      ty.textContent = REPLY.slice(0, n);
      ca.style.opacity = t > 53.0 && t < SEND && Math.floor(t * 4) % 2 === 0 ? 1 : 0.15;
    });
    cue(RINA, 'whoosh', { v: 0.5 }); cue(MSG, 'pop'); cue(53.0, 'note', { n: 5 }); cue(SEND, 'click'); cue(SEND + 0.05, 'pop');
    chip('22:24 · Rina, in another city', RINA + 0.2, END - 0.3);

    // ══════════════ K · 56–60  the icon + the closing line
    const IC = 210;
    morph(END - 0.3, 960, 270, IC, IC, IC * 0.22, C.navy, { w: 15, z: 0.84 });
    const icn = lay(IC, IC, `<div style="left:${(IC - 92 * MK_W / MK_H) / 2}px;top:${(IC - 92) / 2}px">${mark(92, '#fff', C.blue)}</div>`);
    show(icn, END + 0.02, null, (t) => `scale(${popS(t, END, 0.6).toFixed(4)})`);
    cue(END - 0.3, 'whoosh', { v: 0.4 }); cue(END, 'slam', { n: 5 }); cue(END + 0.5, 'settle');
    const line = W(`<div style="left:0;width:1920px;top:430px;text-align:center;font-size:84px;font-weight:800;letter-spacing:-0.03em;line-height:1.08;color:#fff">When the signal is gone,<br>we don’t lose each other.</div>`, hud);
    show(line, END + 0.25, null);
    const sub = W(`<div style="left:0;width:1920px;top:648px;text-align:center;font-size:36px;font-style:italic;font-weight:500;color:${C.blueL}">Saat sinyal hilang, kita tidak saling kehilangan.</div>`, hud);
    show(sub, 57.0, null); cue(57.0, 'swap', { n: 6 });
    const word = W(`<div class="row" style="left:0;width:1920px;top:770px;justify-content:center;gap:22px;font-size:30px;font-weight:600;color:${C.soft}"><span style="font-size:44px;font-weight:800;letter-spacing:-0.03em;color:#fff">covatom</span><span style="width:2px;height:36px;background:${C.line2}"></span>Chat, talk and SOS without signal.</div>`, hud);
    show(word, 58.0, null); cue(58.0, 'cta');
    const url = W(`<div class="row" style="left:${960 - 170}px;top:862px;width:340px;height:76px;border-radius:38px;background:${C.blue};justify-content:center;color:#fff;font-size:30px;font-weight:800">covatom.com</div>`, hud);
    show(url, 58.5, null, (t) => `scale(${(popS(t, 58.5, 0.8) * bump(t, 59.0, 0.04, 0.1)).toFixed(4)})`);
    cue(58.5, 'shimmer'); cue(59.0, 'tick');

    // ───────────────────────── captions: dialogue (English + Indonesian subtitle), left column
    const say = (who, en, id, tin, tout, dark = false, whoCol) => {
      const col = dark ? C.ink : '#fff', soft = dark ? '#5B6478' : C.soft;
      const e = W(`<div style="left:140px;width:780px;top:0;height:1080px;display:flex;flex-direction:column;justify-content:center">
        <div style="font-size:22px;font-weight:800;letter-spacing:.12em;color:${whoCol}">${who}</div>
        <div style="margin-top:18px;font-size:62px;font-weight:800;letter-spacing:-0.025em;line-height:1.1;color:${col}">${en}</div>
        <div style="margin-top:22px;font-size:34px;font-style:italic;font-weight:500;line-height:1.3;color:${soft}">${id}</div></div>`, hud);
      show(e, tin, tout); return e;
    };
    say('DIMAS · OFF-SCREEN', '“If anything ever happens, Bu, hold the red button.”', 'Kalau ada apa-apa, Bu, tahan tombol merah ini.', 0.5, 3.3, true, C.blue);
    say('IBU, LAUGHING', '“I’ll never understand these phones.”', 'Ibu nggak akan ngerti HP begituan.', 3.5, NIGHT - 0.3, true, C.pink);
    say('THIS AFTERNOON', '“…hold the red button.”', '…tahan tombol merah ini.', HOLD + 0.1, SENT - 0.15, false, C.soft);
    say('DIMAS · THROUGH HER PHONE', '“I’m coming, Bu. Hold on.”', 'Dimas datang, Bu. Tunggu.', 36.0, HEARS + 1.6, false, C.blueL);
    say('IBU · WHISPERING', '“I held the button.”', 'Ibu tahan tombolnya.', 41.0, 42.85, false, '#FFB3C7');
    say('DIMAS', '“I know. I’m here.”', 'Iya, Bu. Dimas di sini.', 43.0, MEET - 0.2, false, C.blueL);
    say('IBU · TO RINA', '“I’m safe, dear. Dimas is with me.”', 'Ibu aman, Nak. Sama Dimas.', MSG + 0.25, END - 0.3, false, '#FFB3C7');
    cue(0.5, 'swap', { n: 1 }); cue(3.5, 'swap', { n: 3 }); cue(41.0, 'swap', { n: 2 }); cue(43.0, 'swap', { n: 4 });

    // ───────────────────────── cursors
    const mkCursor = (name, col) => {
      const e = W(`<div style="left:0;top:0;width:0;height:0">
        <svg width="46" height="52" viewBox="0 0 40 46" style="position:absolute;left:-5px;top:-4px"><path d="M4 3 L4 37 L13 29 L19 43 L26 40 L20 26 L33 26 Z" fill="${col}" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/></svg>
        <div class="pl" style="position:absolute;left:34px;top:46px;height:42px;padding:0 18px;border-radius:21px;background:${col};color:#fff;font-size:22px;font-weight:700;display:flex;align-items:center;white-space:nowrap;border:3px solid #fff">${name}</div>
        <div class="rp" style="position:absolute;left:-34px;top:-34px;width:68px;height:68px;border-radius:34px;border:3px solid ${col}"></div></div>`);
      return { e, pl: e.querySelector('.pl'), rp: e.querySelector('.rp'), X: new Track(0), Y: new Track(0), clicks: [], wins: [], holds: [], drags: [], jit: [] };
    };
    const cD = mkCursor('Dimas', C.blue), cI = mkCursor('Ibu', C.pink);
    const go = (c, tA, x, y, lead = 0.45, sp = SP.cursor) => { c.X.to(tA - lead, x, sp); c.Y.to(tA - lead, y, sp); };
    const at = (c, t, x, y) => { c.X.to(t, x, SP.snap); c.Y.to(t, y, SP.snap); };
    // Dimas, the porch
    at(cD, 0, 1720, 980);
    go(cD, TOG, sx(RX, 360), sy(408), 0.55);
    go(cD, 2.0, sx(RX, 230), sy(400), 0.45);
    go(cD, 2.5, sx(RX, 262), sy(430), 0.3); go(cD, 3.0, sx(RX, 228), sy(394), 0.3);
    go(cD, 4.4, 1760, 980, 0.9, { w: 6, z: 1 });
    go(cD, PULL, sx(RX + 230, 300), sy(560), 0.45);
    cD.drags.push([PULL, PULL + 0.5, 300 - PW / 2, 560 - PH / 2]);
    go(cD, 6.0, 1800, 960, 0.4, { w: 6, z: 1 });
    cD.clicks.push(TOG, PULL, PULL + 0.5); cD.wins.push([0.3, 5.9]);
    // Dimas, the dialer
    at(cD, 12.0, 1500, 1000);
    go(cD, OPEN, sx(CX, 240), sy(760), 0.6);
    go(cD, 14.2, 1500, 1000, 0.5, { w: 6, z: 1 });
    cD.clicks.push(OPEN); cD.wins.push([12.2, 14.2]);
    // Dimas, the SOS screen
    at(cD, 25.0, 1400, 1060);
    go(cD, COMING, sx(CX, 130), sy(765), 0.55);
    go(cD, GUIDE, sx(CX, 236), sy(677), 0.4);
    go(cD, 27.2, 1500, 1060, 0.5, { w: 6, z: 1 });
    cD.clicks.push(COMING, GUIDE); cD.wins.push([25.3, 27.0]);
    // Dimas, the walkie-talkie
    at(cD, 34.6, 1700, 1080);
    go(cD, TALK0, sx(RX, 220), sy(724), 0.5);
    go(cD, 38.0, 1700, 1080, 0.4, { w: 6, z: 1 });
    cD.clicks.push(TALK0, TALK1); cD.holds.push([TALK0, TALK1]); cD.wins.push([34.9, 37.9]);
    // Ibu, the porch: she pushes the phone away
    at(cI, 3.0, 1040, 1000);
    go(cI, PUSH, sx(RX, 90), sy(520), 0.5);
    cI.drags.push([PUSH, PUSH + 0.5, 90 - PW / 2, 520 - PH / 2]);
    go(cI, 5.0, 1080, 1000, 0.4, { w: 6, z: 1 });
    cI.clicks.push(PUSH, PUSH + 0.5); cI.wins.push([3.45, 4.95]);
    // Ibu, the floor: her shaking hand reaches the button
    at(cI, IBU, sx(RX, 380), 1150);
    go(cI, HOLD, sx(RX, 262), sy(472), 1.7, { w: 4.2, z: 1 });
    go(cI, 22.2, sx(RX, 300), 1150, 0.5, { w: 6, z: 1 });
    cI.clicks.push(HOLD, SENT); cI.holds.push([HOLD, SENT]); cI.wins.push([IBU + 0.1, 21.9]); cI.jit.push([IBU, SENT, 5]);
    const drawCursor = (c, t) => {
      let x = c.X.at(t), y = c.Y.at(t);
      for (const [a, b, ox, oy] of c.drags) if (t >= a && t < b) { x = HX.at(t) + ox; y = HY.at(t) + oy; }
      for (const [a, b, amp] of c.jit) if (t >= a && t < b) { x += Math.sin(t * 37) * amp; y += Math.cos(t * 29) * amp * 0.8; }
      const vx = (c.X.at(t + 0.01) - c.X.at(t - 0.01)) / 0.02;
      let o = 0; for (const [a, b] of c.wins) o = Math.max(o, lin(t, a, a + 0.15) * (1 - lin(t, b - 0.25, b)));
      let s = 1; for (const tc of c.clicks) s *= press(t, tc);
      for (const [a, b] of c.holds) if (t > a && t < b) s = Math.min(s, 0.86);
      for (const [a, b] of c.drags) if (t > a && t < b) s = Math.min(s, 0.88);
      c.e.style.opacity = o.toFixed(3); c.e.style.visibility = o > 0.001 ? 'visible' : 'hidden';
      c.e.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${clamp(-vx * 0.004, -12, 12).toFixed(2)}deg) scale(${s.toFixed(4)})`;
      c.pl.style.transform = `translateX(${clamp(-vx * 0.01, -24, 24).toFixed(2)}px)`;
      let rr = null; for (const tc of c.clicks) { const r = ripple(t, tc); if (r) rr = r; }
      c.rp.style.opacity = rr ? rr.o.toFixed(3) : 0; c.rp.style.transform = rr ? `scale(${rr.s.toFixed(3)})` : 'none';
    };
    draws.push((t) => { drawCursor(cD, t); drawCursor(cI, t); });

    // ───────────────────────── seek
    window.seek = (t) => {
      const z = camZ.at(t);
      const hit = (k, a, d = 0.1) => (t >= k ? a * Math.exp(-(t - k) / d) : 0);
      const quake = t >= QUAKE && t < BLACK ? 5 + 7 * Math.sin(lin(t, QUAKE, BLACK) * Math.PI) : 0;
      const sh = quake + hit(QUAKE, 14, 0.3) + hit(8.0, 10) + hit(9.0, 12) + hit(BLACK, 8) + hit(FAIL, 3) + hit(SENT, 6) + hit(DSOS, 5) + hit(DROP, 10) + hit(END, 4);
      const sxx = Math.sin(t * 83) * sh, syy = Math.cos(t * 71) * sh;
      const run = t >= RUN && t < WALKIE ? Math.abs(Math.sin(t * Math.PI * 2)) * 6 : 0;
      world.style.transform = `translate(${(960 + sxx).toFixed(2)}px,${(540 + syy - run).toFixed(2)}px) scale(${z.toFixed(5)}) translate(-960px,-540px)`;
      hud.style.transform = `translate(${(sxx * 0.4).toFixed(2)}px,${(syy * 0.4).toFixed(2)}px)`;
      const bg = BG.at(t);
      stage.style.background = bg;
      // light pools
      const gold = 1 - lin(t, NIGHT - 0.2, NIGHT + 0.4);
      const sw = t >= QUAKE ? Math.sin((t - QUAKE) * 4.2) * (8 + 22 * lin(t, QUAKE, BLACK)) : Math.sin(t * 1.3) * 2;
      const bulbOn = t >= NIGHT - 0.1 && t < BLACK ? 1 - 0.5 * (t > 9.2 ? Math.abs(Math.sin(t * 60)) : 0) : 0;
      const bx = 960 + Math.sin(sw * Math.PI / 180) * 320;
      const red = lin(t, IBU, IBU + 0.6) * (1 - lin(t, MAP2 - 0.3, MAP2)) + lin(t, DSOS - 0.2, DSOS + 0.3) * (1 - lin(t, RUN, RUN + 0.5));
      const redX = t < MAP2 ? RX : CX, pulse = 0.75 + 0.25 * Math.sin(t * Math.PI * 2);
      const torch = lin(t, DROP - 0.1, DROP + 0.3) * (1 - lin(t, MEET, MEET + 0.6));
      const lantern = lin(t, MEET, MEET + 0.6) * (1 - lin(t, RINA, RINA + 0.6));
      const city = lin(t, RINA, RINA + 0.6) * (1 - lin(t, END - 0.3, END + 0.3));
      const endK = lin(t, END - 0.3, END + 0.8);
      bloom.style.background = [
        `radial-gradient(1100px 800px at 1700px 120px, rgba(255,184,92,${(0.55 * gold).toFixed(3)}), rgba(0,0,0,0) 70%)`,
        `radial-gradient(900px 700px at 260px 980px, rgba(255,140,90,${(0.18 * gold).toFixed(3)}), rgba(0,0,0,0) 70%)`,
        `radial-gradient(760px 640px at ${bx.toFixed(0)}px 420px, rgba(255,196,120,${(0.32 * bulbOn).toFixed(3)}), rgba(0,0,0,0) 70%)`,
        `radial-gradient(760px 700px at ${redX}px 540px, rgba(229,56,59,${(0.34 * red * pulse).toFixed(3)}), rgba(0,0,0,0) 70%)`,
        `radial-gradient(1000px 760px at 1300px 300px, rgba(255,200,130,${(0.26 * torch).toFixed(3)}), rgba(0,0,0,0) 70%)`,
        `radial-gradient(1000px 700px at 960px 900px, rgba(255,170,80,${(0.2 * lantern).toFixed(3)}), rgba(0,0,0,0) 70%)`,
        `radial-gradient(900px 700px at 1500px 400px, rgba(22,119,255,${(0.2 * city).toFixed(3)}), rgba(0,0,0,0) 70%)`,
        `radial-gradient(1000px 640px at 960px 420px, rgba(22,119,255,${(0.16 * endK).toFixed(3)}), rgba(0,0,0,0) 70%)`,
      ].join(',');
      // bulb
      bulb.style.opacity = (t >= NIGHT - 0.1 && t < BLACK + 0.05 ? lin(t, NIGHT - 0.1, NIGHT + 0.3) : 0).toFixed(3);
      bulb.style.transform = `rotate(${sw.toFixed(2)}deg)`;
      bulbB.style.background = bulbOn > 0 ? `rgba(255,208,138,${bulbOn.toFixed(2)})` : '#2A2A30';
      // alley walls
      const wallO = lin(t, RUN, RUN + 0.3) * (1 - lin(t, WALKIE - 0.3, WALKIE));
      walls.forEach((wl) => {
        wl.e.style.visibility = wallO > 0.001 ? 'visible' : 'hidden';
        if (wallO <= 0.001) return;
        const span = 760, x0 = wl.side ? 1080 + 60 : 60;
        const p = (((wl.ph - (t - RUN) * wl.sp) % span) + span) % span;
        const x = wl.side ? x0 + span - p : x0 + p;
        wl.e.style.opacity = (wallO * 0.9).toFixed(3);
        wl.e.style.transform = `translate(${x.toFixed(1)}px, ${(540 - wl.h / 2 + (wl.side ? 40 : -40)).toFixed(1)}px)`;
      });
      // map
      const mapO = MAPWIN.reduce((o, [a, b]) => Math.max(o, lin(t, a - 0.02, a) * (1 - lin(t, b + 0.15, b + 0.45))), 0);
      map.style.visibility = mapO > 0.001 ? 'visible' : 'hidden';
      map.style.opacity = mapO.toFixed(3);
      if (mapO > 0.001) {
        const s = MS.at(t);
        map.style.transform = `translate(${MAx.at(t).toFixed(2)}px,${MAy.at(t).toFixed(2)}px) scale(${s.toFixed(5)}) translate(${(-MFx.at(t)).toFixed(2)}px,${(-MFy.at(t)).toFixed(2)}px)`;
        const ibuRed = t >= SENT;
        nodeEl.I.querySelector('.c').style.background = ibuRed ? C.red : C.pink;
        nodeEl.I.querySelector('.c').style.transform = `scale(${(bump(t, 15.5, 0.25, 0.1)).toFixed(4)})`;
        CHAIN.slice(1).forEach((k, i) => {
          const lit = t >= HOPS[i];
          const c = nodeEl[k].querySelector('.c');
          c.style.background = lit ? C.red : k === 'D' ? C.blue : '#2C3D66';
          c.style.transform = `scale(${bump(t, HOPS[i] + 0.02, 0.3, 0.09).toFixed(4)})`;
        });
        hopLines.forEach(({ e, len }, i) => {
          const a = i === 0 ? MAP2 + 0.15 : HOPS[i - 1], p = lin(t, a, HOPS[i]);
          e.setAttribute('stroke-dashoffset', (len * (1 - outQ(p))).toFixed(1));
        });
        hopRings.forEach((e, i) => {
          const k = i === 0 ? SENT + 0.6 : HOPS[i - 1], x = (t - k) / 0.6;
          if (x < 0 || x > 1) { e.setAttribute('opacity', 0); return; }
          e.setAttribute('r', (36 + 70 * outQ(x)).toFixed(1)); e.setAttribute('opacity', (0.8 * (1 - x)).toFixed(3));
        });
        otherEls.forEach((e, i) => {
          const lit = t >= HOPS[2] + (i % 4) * 0.125;
          e.style.background = lit ? '#FF8A8C' : '#2C3D66';
        });
      }
      draws.forEach((f) => f(t));
      // hero
      const w = HW.at(t), h = HH.at(t), x = HX.at(t), y = HY.at(t);
      hero.style.left = px(x - w / 2); hero.style.top = px(y - h / 2);
      hero.style.width = px(w); hero.style.height = px(h);
      hero.style.borderRadius = px(Math.min(HR.at(t), Math.min(w, h) / 2));
      hero.style.background = HC.at(t);
      hero.style.visibility = inMap(t) ? 'hidden' : 'visible';
      const lightShadow = t < NIGHT ? '0 40px 90px rgba(90,50,10,.28)' : '0 40px 100px rgba(0,0,0,.45)';
      hero.style.boxShadow = (t > SHRINK && t < IBU + 0.3) || (t > SENT && t < DSOS + 0.3) || (t > DROP - 0.3 && t < MEET) ? 'none' : lightShadow;
      let s = popS(t, 0.0, 0.4);
      s *= bump(t, TOG + 0.05, 0.03, 0.08) * bump(t, QUAKE + 0.03, 0.05, 0.09) * bump(t, 8.0, 0.04, 0.08) * bump(t, FAIL, 0.03, 0.08);
      s *= bump(t, SENT + 0.02, 0.06, 0.08) * bump(t, DSOS + 0.4, 0.03, 0.1) * bump(t, DROP + 0.03, 0.06, 0.09) * bump(t, ALLSAFE + 0.03, 0.03, 0.08) * bump(t, END + 0.03, 0.06, 0.08);
      hero.style.transform = `rotate(${HROT.at(t).toFixed(2)}deg) scale(${s.toFixed(4)})`;
    };
    window.FILM = {
      width: 1920, height: 1080, bpm: 120, duration: DUR,
      sections: { intro: [0, 22], features: [27, 38], drop: [40, 46], outro: [54, 60] },
      cues: cues.sort((a, b) => a.t - b.t),
    };
    window.seek(0);
    window.READY = true;
  } catch (err) {
    window.FILM_ERROR = String(err && err.stack || err);
  }
})();
