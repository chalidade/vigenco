// Covatom · "Satu yang online, semua sampai". Portrait 1080×1920, 120 BPM, 32 s.
// One shape, never cut: a blue dot (the logo's lens) → the phone screen (new Kontak, private chat) →
// the sent message becomes a blue halo that hops phone to phone over Bluetooth across a 10-person
// island group → the one phone with internet → (drop) it arcs across the sea to another island →
// it opens into Ibu's phone showing the route → it folds into the app icon.
(async function () {
  try {
    const { clamp, lerp, outQ, inOut, stepR, Track, ColorTrack, SP, vis, applyVis, press, ripple } = M;
    const C = {
      night: '#090F21', panel: '#16234A', node: '#1B2A55', line2: '#2C3D66', island: '#101B3B', islandE: '#22345F',
      navy: '#0F1B35', blue: '#1677FF', blueL: '#7FB2FF', blueT: '#E7F0FF',
      ink: '#0F1B35', muted: '#6B7690', soft: '#9AA7C4', line: '#E3E7EF', grey: '#F1F3F7', bg: '#F3F5F9',
      red: '#E5383B', redT: '#FDECEC', green: '#12A150',
    };
    const F = "'Plus Jakarta Sans'";
    const LOGO = '../../requests/20261129-1800-9zgd/files/01-covatom-logotype-tagline-color-2000.png';
    await Promise.all([
      ...[400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px ${F}`)),
      new Promise((res) => { const im = new Image(); im.onload = res; im.onerror = res; im.src = LOGO; }),
    ].map((p) => p.catch(() => null)));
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
      dcheck: P('<path d="m2 12.5 4.5 4.5L15 8"/><path d="m11 16 1 1 9-9"/>', 2.3),
      send: P('<path d="M5 12h13M12 5l7 7-7 7"/>', 2.6),
      plus: P('<path d="M12 5v14M5 12h14"/>', 2.6),
      nosig: P('<path d="M4 20v-2M9 20v-5M14 20v-8M19 20V7"/><path d="m3 3 18 18" stroke-width="2.4"/>'),
      bt: P('<path d="m7 7 10 10-5 4V3l5 4L7 17"/>'),
      globe: P('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z"/>'),
      globeOff: P('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z"/><path d="m3 3 18 18" stroke-width="2.6"/>'),
      users: P('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'),
      lock: P('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
      user: P('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
      msg: P('<path d="M4 5h16v11H9l-5 4z"/>'),
    };
    const ico = (k, s, col = 'currentColor') => `<span class="ic" style="width:${s}px;height:${s}px;color:${col}">${I[k]}</span>`;

    // covatom mark (paths traced from the brand files)
    const MK_W = 632.9, MK_H = 391.14, MK_X0 = 195.53, MK_Y0 = 316.43;
    const C_PATH = 'M487.23 341.67A195.57 195.57 0 1 0 487.23 682.33A224.1 224.1 0 0 1 430.17 607.57A103.23 103.23 0 1 1 430.17 416.43A224.1 224.1 0 0 1 487.23 341.67Z';
    const O_PATH = 'M510.79 359.21A195.57 195.57 0 1 1 510.79 664.79A194.07 194.07 0 0 0 567.86 592.19A103.23 103.23 0 1 0 567.86 431.81A194.07 194.07 0 0 0 510.79 359.21Z';
    const B_PATH = 'M512 358.26A195.57 195.57 0 0 0 512 665.74A195.57 195.57 0 0 0 569.07 593.16A103.23 103.23 0 0 1 569.07 430.84A195.57 195.57 0 0 0 512 358.26Z';
    const mark = (h, a = '#fff', b = C.blue) => `<svg width="${(h * MK_W / MK_H).toFixed(1)}" height="${h}" viewBox="${MK_X0} ${MK_Y0} ${MK_W} ${MK_H}" style="display:block;flex:none"><path fill="${a}" d="${C_PATH}${O_PATH}"/><path fill="${b}" d="${B_PATH}"/></svg>`;

    // ───────────────────────── key times
    const SEND = 10.5, HOPS = [13.5, 14.5, 15.5], DROP = 20.0, LAND = 21.0, END = 27.0;

    // ───────────────────────── stage colour: night → daylight for the ending
    const BG = new ColorTrack(C.night).to(END - 0.1, C.bg, { w: 12, z: 1 });

    // ───────────────────────── camera (centre + log zoom)
    const IBU = [540, -1450];
    const CX = new Track(540), CY = new Track(960);
    const LZ = new Track(Math.log(1.06)).to(0, 0, SP.cam).to(11.9, Math.log(0.97), SP.cam);
    const PULL = { w: 4.2, z: 1 };
    CY.to(18.0, -400, PULL); LZ.to(18.0, Math.log(0.36), PULL);
    CY.to(LAND + 0.05, IBU[1], { w: 6, z: 1 }); LZ.to(LAND + 0.05, 0, { w: 6, z: 1 });
    const camAt = (t) => [CX.at(t), CY.at(t), Math.exp(LZ.at(t))];

    // ───────────────────────── the map: islands, sea, links (one big world SVG)
    const SV = { x: -1600, y: -2800, w: 4300, h: 5200 };
    const svgWrap = W(`<svg width="${SV.w}" height="${SV.h}" viewBox="${SV.x} ${SV.y} ${SV.w} ${SV.h}" style="left:${SV.x}px;top:${SV.y}px;overflow:visible"></svg>`);
    const svg = svgWrap;
    const NS = 'http://www.w3.org/2000/svg';
    const S = (tag, attrs, parent = svg) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
    const blob = (cx, cy, rx, ry, ph) => {
      let d = '';
      for (let i = 0; i <= 160; i++) {
        const a = (i / 160) * Math.PI * 2;
        const k = 1 + 0.055 * Math.sin(3 * a + ph) + 0.035 * Math.sin(5 * a + ph * 2.1) + 0.02 * Math.sin(9 * a + ph * 0.7);
        d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rx * k).toFixed(1)} ${(cy + Math.sin(a) * ry * k).toFixed(1)}`;
      }
      return d + 'Z';
    };
    const gSea = S('g', {});
    // sea: short wave strokes, seeded
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 70; i++) {
      const x = -900 + rnd() * 2900, y = -1780 + rnd() * 4100;
      if (Math.hypot((x - 540) / 640, (y - 1240) / 760) < 1 || Math.hypot((x - 540) / 560, (y + 1480) / 450) < 1) continue;
      S('path', { d: `M${x.toFixed(0)} ${y.toFixed(0)} q 30 -22 60 0 t 60 0 t 60 0`, stroke: 'rgba(127,178,255,0.22)', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, gSea);
    }
    const gA = S('g', {});
    S('path', { d: blob(540, 1240, 520, 640, 0.6), fill: C.island, stroke: C.islandE, 'stroke-width': 4 }, gA);
    const gB = S('g', {});
    S('path', { d: blob(540, -1480, 440, 330, 2.2), fill: C.island, stroke: C.islandE, 'stroke-width': 4 }, gB);

    // nodes: a 10-person group on island A (invented names)
    const N = [
      ['R', 'Rani', 220, 1580], ['A', 'Adi', 460, 1700], ['D', 'Dewi', 400, 1380], ['S', 'Sari', 170, 1150], ['F', 'Fajar', 690, 1510],
      ['Y', 'Yoga', 590, 1110], ['L', 'Lina', 350, 870], ['T', 'Tono', 890, 1640], ['M', 'Maya', 880, 1260], ['B', 'Bayu', 800, 830],
    ];
    const PATH = [0, 2, 5, 9], NET = 9;
    const gLinks = S('g', {});
    const links = [];
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) {
      const d = Math.hypot(N[i][2] - N[j][2], N[i][3] - N[j][3]);
      if (d < 370) links.push(S('line', { x1: N[i][2], y1: N[i][3], x2: N[j][2], y2: N[j][3], stroke: 'rgba(127,178,255,0.16)', 'stroke-width': 3, 'stroke-dasharray': '2 12', 'stroke-linecap': 'round' }, gLinks));
    }
    // lit Bluetooth hops
    const hopLines = PATH.slice(1).map((n, i) => {
      const a = N[PATH[i]], b = N[n], len = Math.hypot(a[2] - b[2], a[3] - b[3]);
      const e = S('line', { x1: a[2], y1: a[3], x2: b[2], y2: b[3], stroke: C.blue, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': `${len} ${len}` }, gLinks);
      return { e, len };
    });
    // internet arc across the sea
    const P0 = [N[NET][2], N[NET][3]], PC = [1260, -260], P1 = IBU;
    const bez = (p) => [(1 - p) ** 2 * P0[0] + 2 * (1 - p) * p * PC[0] + p * p * P1[0], (1 - p) ** 2 * P0[1] + 2 * (1 - p) * p * PC[1] + p * p * P1[1]];
    const arcD = `M${P0[0]} ${P0[1]} Q${PC[0]} ${PC[1]} ${P1[0]} ${P1[1]}`;
    const arcGhost = S('path', { d: arcD, stroke: 'rgba(127,178,255,0.25)', 'stroke-width': 10, fill: 'none', 'stroke-dasharray': '4 34', 'stroke-linecap': 'round' });
    const arc = S('path', { d: arcD, stroke: C.blue, 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' });
    const arcLen = arc.getTotalLength();
    arc.setAttribute('stroke-dasharray', `${arcLen} ${arcLen}`);

    // ───────────────────────── HERO: the one shape (under the nodes)
    const hero = W(`<div style="overflow:hidden"></div>`);
    const HX = new Track(540), HY = new Track(1220), HW = new Track(44), HH = new Track(44), HR = new Track(22);
    const HC = new ColorTrack(C.blue);
    const morph = (t, x, y, w, h, r, col, sp = SP.shape) => {
      HX.to(t, x, sp); HY.to(t, y, sp); HW.to(t, w, sp); HH.to(t, h, sp); HR.to(t, r, sp); if (col) HC.to(t, col, SP.soft);
    };
    const lay = (w, h, html) => W(`<div class="lay" style="width:${w}px;height:${h}px;margin-left:${-w / 2}px;margin-top:${-h / 2}px">${html}</div>`, hero);

    // mesh layer (nodes, labels) above the hero
    const mesh = W(`<div id="mesh"></div>`);
    const nodeEls = N.map(([l, name, x, y], i) => {
      const e = W(`<div style="left:${x - 60}px;top:${y - 60}px;width:120px;height:120px">
        <div class="c" style="position:absolute;inset:0;border-radius:60px;background:${C.node};border:4px solid ${C.line2};display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:800;color:#fff">${l}</div>
        <div class="bd" style="position:absolute;left:84px;top:-12px;width:52px;height:52px;border-radius:26px;background:#24335E;border:4px solid ${C.night};color:${C.soft};display:flex;align-items:center;justify-content:center"><span class="ic" style="width:28px;height:28px">${I.globeOff}</span></div>
        <div class="bd2" style="position:absolute;left:84px;top:-12px;width:52px;height:52px;border-radius:26px;background:${C.blue};border:4px solid ${C.night};color:#fff;display:flex;align-items:center;justify-content:center"><span class="ic" style="width:28px;height:28px">${I.globe}</span></div>
        <div style="position:absolute;left:-60px;width:240px;top:148px;text-align:center;font-size:30px;font-weight:700;color:${i === 0 ? '#fff' : C.soft}">${name}${i === 0 ? ' <span style="color:' + C.blueL + '">(kamu)</span>' : ''}</div></div>`, mesh);
      return e;
    });
    const NODE_IN = (i) => 12.25 + i * 0.125;
    nodeEls.forEach((e, i) => {
      show(e, NODE_IN(i), null, (t) => `scale(${popS(t, NODE_IN(i), 0.5).toFixed(4)})`);
      cue(NODE_IN(i), 'tick');
      const bd = e.querySelector('.bd'), bd2 = e.querySelector('.bd2'), c = e.querySelector('.c');
      const flip = i === NET ? HOPS[2] : null;
      draws.push((t) => {
        const f = flip != null ? stepR(t - flip, SP.pop) : 0;
        bd.style.opacity = (1 - clamp(f * 2)).toFixed(3);
        bd2.style.opacity = flip != null ? clamp(f * 1.5).toFixed(3) : 0;
        bd2.style.transform = `scale(${(0.4 + 0.6 * f).toFixed(4)})`;
        // node ring lights while it holds the message
        const k = PATH.indexOf(i);
        let lit = 0;
        if (k >= 0) { const tin = k === 0 ? 12.3 : HOPS[k - 1]; const tout = k < 3 ? HOPS[k] - 0.4 : DROP; lit = lin(t, tin - 0.1, tin + 0.1) * (1 - lin(t, tout, tout + 0.25)); }
        c.style.borderColor = lit > 0.5 ? '#fff' : C.line2;
        c.style.background = lit > 0.5 ? C.blue : C.node;
        let s = 1; if (k > 0) s *= bump(t, HOPS[k - 1] + 0.02, 0.1, 0.08);
        c.style.transform = `scale(${s.toFixed(4)})`;
      });
    });
    // Ibu on island B: already online
    const ibuEl = W(`<div style="left:${IBU[0] - 60}px;top:${IBU[1] - 60}px;width:120px;height:120px">
        <div class="c" style="position:absolute;inset:0;border-radius:60px;background:${C.node};border:4px solid ${C.line2};display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:800;color:#fff">I</div>
        <div style="position:absolute;left:84px;top:-12px;width:52px;height:52px;border-radius:26px;background:${C.blue};border:4px solid ${C.night};color:#fff;display:flex;align-items:center;justify-content:center"><span class="ic" style="width:28px;height:28px">${I.globe}</span></div>
        <div style="position:absolute;left:-60px;width:240px;top:148px;text-align:center;font-size:30px;font-weight:700;color:${C.soft}">Ibu</div></div>`, mesh);
    show(ibuEl, 18.3, 21.3, (t) => `scale(${popS(t, 18.3, 0.5).toFixed(4)})`);
    // big map labels for the wide shot (world size ×~2.8)
    const mapLab = (html, x, y, tin, tout, align = 'center', w = 1400) => {
      const e = W(`<div style="left:${align === 'center' ? x - w / 2 : align === 'right' ? x - w : x}px;top:${y}px;width:${w}px;text-align:${align};font-size:84px;font-weight:800;letter-spacing:-0.01em;color:#fff;white-space:nowrap">${html}</div>`, mesh);
      show(e, tin, tout); return e;
    };
    mapLab(`<span style="color:${C.soft}">Pulau kamu</span> · tanpa sinyal`, 540, 1950, 18.5, 21.0);
    mapLab(`<span style="color:${C.soft}">Pulau seberang</span>`, 540, -1060, 18.75, 21.0);
    mapLab(`<span class="row" style="display:inline-flex;gap:22px;color:${C.blueL}">${ico('globe', 80)}lewat internet</span>`, 1010, -330, 20.25, 21.0, 'right');

    // the message rides with the hero as a small chip
    const msgChip = W(`<div class="row" style="left:0;top:0;height:64px;padding:0 24px;border-radius:32px;background:#fff;color:${C.ink};font-size:28px;font-weight:700;gap:12px;box-shadow:0 12px 30px rgba(0,0,0,.35)">${ico('msg', 30, C.blue)}Bu, aku aman.</div>`, mesh);
    const MSGW = 330;

    // group traffic: everyone's messages funnel into the one online phone
    const FUN = [[3, 16.5], [6, 16.75], [8, 17.0], [4, 17.25], [1, 17.5]];
    const funEls = FUN.map(() => W(`<div style="left:-15px;top:-15px;width:30px;height:30px;border-radius:15px;background:${C.blueL};border:4px solid #fff"></div>`, mesh));
    FUN.forEach(([, tk]) => cue(tk, 'tick'));

    // ───────────────────────── captions (HUD, top band)
    const capStep = (tag, title, sub, tin, tout) => {
      const e = W(`<div style="left:60px;width:960px;top:110px;height:340px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
        <div class="row" style="height:52px;padding:0 22px;border-radius:26px;background:rgba(22,119,255,.18);color:${C.blueL};font-size:26px;font-weight:700;letter-spacing:.06em;gap:12px">${tag}</div>
        <div style="margin-top:22px;font-weight:800;font-size:78px;letter-spacing:-0.025em;line-height:1.04;color:#fff">${title}</div>
        <div style="margin-top:18px;font-weight:500;font-size:36px;line-height:1.3;color:${C.soft};max-width:900px">${sub}</div></div>`, hud);
      show(e, tin, tout); return e;
    };

    // ══════════════ A · 0–4  hook
    cue(0.0, 'born');
    const kick = W(`<div class="row" style="left:${540 - 210}px;top:600px;width:420px;height:62px;border-radius:31px;justify-content:center;background:rgba(22,119,255,.18);color:${C.blueL};font-size:28px;font-weight:700;letter-spacing:.08em;gap:12px">${mark(26, '#fff', C.blue)}FITUR BARU</div>`);
    show(kick, 0.5, 3.45, (t) => `scale(${popS(t, 0.5, 0.8).toFixed(4)})`); cue(0.5, 'pop');
    const HOOK = [[1.0, 'Beda pulau.', '#fff', 720], [1.5, 'Tanpa internet.', '#fff', 840], [2.5, 'Tetap sampai.', C.blueL, 960]];
    HOOK.forEach(([k, s, col, y], i) => {
      const e = W(`<div style="left:0;width:1080px;top:${y}px;text-align:center;font-size:112px;font-weight:800;letter-spacing:-0.035em;line-height:1.05;color:${col}">${s}</div>`);
      show(e, k, 3.4 + i * 0.06, (t) => `scale(${(1 + 0.22 * (1 - stepR(t - k, { w: 30, z: 0.9 }))).toFixed(4)})`);
      cue(k, 'slam', { n: i + 1 });
    });
    cue(3.0, 'tick');

    // ══════════════ B · 4–10.5  new: Kontak → private chat
    const PW = 820, PH = 1240, PCX = 540, PCY = 1110, PL = PCX - PW / 2, PT = PCY - PH / 2;
    morph(3.55, PCX, PCY, PW, PH, 64, '#FFFFFF');
    cue(3.55, 'whoosh', { v: 0.6 }); cue(4.0, 'settle');
    capStep('BARU · KONTAK', 'Simpan kontak,<br>chat berdua', 'Tambah orang ke Kontak, lalu kirim pesan pribadi.', 4.2, 10.85);
    cue(4.2, 'swap', { n: 1 });

    const offChip = lay(PW, PH, `<div class="row" style="left:${PW - 48 - 270}px;top:52px;width:270px;height:60px;border-radius:30px;background:${C.redT};color:${C.red};font-size:25px;font-weight:700;gap:10px;justify-content:center">${ico('globeOff', 28)}Tanpa internet</div>`);
    show(offChip, 4.3, 11.8);

    const kHead = lay(PW, PH, `<div style="left:52px;top:44px;font-size:58px;font-weight:800;letter-spacing:-0.02em;color:${C.ink}">Kontak</div>`);
    show(kHead, 4.1, 8.1);
    const kCount0 = lay(PW, PH, `<div style="left:54px;top:122px;font-size:28px;font-weight:600;color:${C.muted}">0 kontak</div>`);
    show(kCount0, 4.15, 6.95);
    const kCount1 = lay(PW, PH, `<div style="left:54px;top:122px;font-size:28px;font-weight:600;color:${C.blue}">1 kontak</div>`);
    show(kCount1, 7.0, 8.1);
    const empty = lay(PW, PH, `<div style="left:0;top:290px;width:${PW}px;display:flex;flex-direction:column;align-items:center;color:${C.soft}">
        <div style="width:150px;height:150px;border-radius:75px;background:${C.grey};display:flex;align-items:center;justify-content:center">${ico('users', 76, C.soft)}</div>
        <div style="margin-top:28px;font-size:38px;font-weight:700;color:${C.muted}">Belum ada kontak</div></div>`);
    show(empty, 4.15, 5.0);
    const addBtn = lay(PW, PH, `<div class="row" style="left:${(PW - 580) / 2}px;top:600px;width:580px;height:124px;border-radius:62px;background:${C.blue};color:#fff;justify-content:center;gap:16px;font-size:40px;font-weight:800">${ico('plus', 40)}Tambah kontak</div>`);
    const ADD = 5.0, SAVE = 6.5, OPEN = 8.0;
    show(addBtn, 4.25, ADD + 0.06, (t) => `scale(${press(t, ADD).toFixed(4)})`);
    cue(ADD, 'click');
    const form = lay(PW, PH, `<div style="left:56px;top:250px;width:${PW - 112}px">
        <div style="font-size:30px;font-weight:700;color:${C.muted}">Nama kontak</div>
        <div class="row" style="margin-top:16px;height:124px;border-radius:30px;border:4px solid ${C.blue};padding:0 32px;font-size:48px;font-weight:700;color:${C.ink}"><span class="ty"></span><span class="ca" style="display:inline-block;width:4px;height:56px;background:${C.blue};margin-left:4px"></span></div>
        <div style="margin-top:22px;font-size:26px;font-weight:500;color:${C.muted}">Tersimpan di HP ini saja</div></div>`);
    show(form, ADD + 0.1, SAVE + 0.1);
    const NAME = 'Ibu', NAME_T = [5.5, 5.625, 5.75];
    const ty = form.querySelector('.ty'), ca = form.querySelector('.ca');
    NAME_T.forEach((k) => cue(k, 'key'));
    const saveBtn = lay(PW, PH, `<div class="row" style="left:56px;top:620px;width:${PW - 112}px;height:116px;border-radius:58px;background:${C.blue};color:#fff;justify-content:center;font-size:40px;font-weight:800">Simpan</div>`);
    show(saveBtn, 6.0, SAVE + 0.1, (t) => `scale(${(popS(t, 6.0, 0.85) * press(t, SAVE)).toFixed(4)})`);
    cue(6.0, 'pop'); cue(SAVE, 'click');
    // the saved contact + the rest of the group
    const row = (y, l, name, sub, extra, bg = C.grey, col = C.blue) => `<div class="row" style="left:40px;top:${y}px;width:${PW - 80}px;height:132px;border-radius:34px;background:${bg};padding:0 26px;gap:24px">
        <div style="width:84px;height:84px;border-radius:42px;background:${col};color:#fff;display:flex;align-items:center;justify-content:center;font-size:38px;font-weight:800;flex:none">${l}</div>
        <div style="flex:1"><div style="font-size:40px;font-weight:800;color:${C.ink};line-height:1.15">${name}</div><div style="font-size:26px;font-weight:600;color:${C.muted}">${sub}</div></div>${extra}</div>`;
    const ibuRow = lay(PW, PH, row(190, 'I', 'Ibu', 'Kontak baru · ketuk untuk chat', `<div style="width:64px;height:64px;border-radius:32px;background:${C.blueT};display:flex;align-items:center;justify-content:center">${ico('check', 34, C.blue)}</div>`, C.blueT));
    show(ibuRow, 7.0, OPEN + 0.12, (t) => `scale(${(popS(t, 7.0, 0.85) * press(t, OPEN)).toFixed(4)})`);
    cue(7.0, 'check');
    const grpHead = lay(PW, PH, `<div style="left:56px;top:384px;font-size:26px;font-weight:700;letter-spacing:.06em;color:${C.soft}">SATU GRUP DI SEKITARMU</div>`);
    show(grpHead, 7.25, OPEN + 0.08);
    [['D', 'Dewi'], ['Y', 'Yoga'], ['B', 'Bayu']].forEach(([l, n], i) => {
      const e = lay(PW, PH, row(436 + i * 148, l, n, 'Di grup pendakian', '', '#fff', '#B6C3DB'));
      show(e, 7.25 + i * 0.25, OPEN + 0.08);
      cue(7.25 + i * 0.25, 'tick');
    });
    cue(OPEN, 'click');
    // private chat
    const CH0 = 8.25;
    const chHead = lay(PW, PH, `<div class="row" style="left:36px;top:40px;height:96px;gap:18px">
        <span class="ic" style="width:44px;height:44px;color:${C.ink}">${I.back}</span>
        <div style="width:84px;height:84px;border-radius:42px;background:${C.blue};color:#fff;display:flex;align-items:center;justify-content:center;font-size:38px;font-weight:800">I</div>
        <div><div style="font-size:44px;font-weight:800;color:${C.ink};line-height:1.1">Ibu</div>
        <div class="row" style="gap:8px;font-size:24px;font-weight:600;color:${C.muted}">${ico('lock', 24)}Pesan pribadi</div></div></div>
        <div style="left:0;top:168px;width:${PW}px;height:2px;background:${C.line}"></div>
        <div class="row" style="left:${PW / 2 - 90}px;top:206px;width:180px;height:50px;border-radius:25px;background:${C.grey};justify-content:center;font-size:24px;font-weight:700;color:${C.muted}">Hari ini</div>
        <div style="left:80px;top:300px;width:${PW - 160}px;text-align:center;font-size:28px;font-weight:500;line-height:1.4;color:${C.soft}">Hanya kamu dan Ibu yang bisa baca pesan ini.</div>`);
    show(chHead, CH0, 11.8);
    cue(CH0, 'swap', { n: 2 });
    const MSG = 'Bu, aku aman.', MSG_T0 = 8.75, MSG_DT = 0.125;
    for (let i = 0; i < MSG.length; i++) cue(MSG_T0 + i * MSG_DT, 'key');
    const inBar = lay(PW, PH, `<div class="row" style="left:40px;top:1090px;width:${PW - 80 - 134}px;height:112px;border-radius:56px;background:${C.grey};padding:0 36px;font-size:40px;font-weight:600;color:${C.ink}"><span class="ph" style="position:absolute;color:${C.soft}">Tulis pesan…</span><span class="ty"></span><span class="ca" style="display:inline-block;width:4px;height:46px;background:${C.blue};margin-left:3px"></span></div>
        <div class="sb" style="left:${PW - 40 - 112}px;top:1090px;width:112px;height:112px;border-radius:56px;background:${C.blue};color:#fff;display:flex;align-items:center;justify-content:center">${ico('send', 48)}</div>`);
    show(inBar, CH0 + 0.05, 11.8);
    const ty2 = inBar.querySelector('.ty'), ca2 = inBar.querySelector('.ca'), ph2 = inBar.querySelector('.ph'), sb = inBar.querySelector('.sb');
    cue(SEND, 'click'); cue(SEND, 'whoosh', { v: 0.35 });
    const bub = lay(PW, PH, `<div style="right:40px;top:820px;padding:26px 34px;border-radius:38px 38px 10px 38px;background:${C.blue};color:#fff;font-size:42px;font-weight:700">Bu, aku aman.</div>`);
    show(bub, SEND + 0.02, 11.8, (t) => `scale(${popS(t, SEND, 0.8).toFixed(4)})`);
    bub.style.transformOrigin = '100% 100%';
    const st1 = lay(PW, PH, `<div class="row" style="right:44px;top:950px;gap:12px;font-size:27px;font-weight:600;color:${C.muted}"><span class="sp" style="display:inline-block;width:26px;height:26px;border-radius:13px;border:4px solid ${C.line};border-top-color:${C.blue}"></span>Mencari jalur…</div>`);
    show(st1, SEND + 0.15, 11.18);
    const sp1 = st1.querySelector('.sp');
    const st2 = lay(PW, PH, `<div class="row" style="right:44px;top:950px;gap:10px;font-size:27px;font-weight:700;color:${C.blue}">${ico('bt', 30)}Tanpa internet · lewat Bluetooth</div>`);
    show(st2, 11.25, 11.8);
    cue(11.25, 'note', { n: 1 });
    draws.push((t) => {
      // typing: contact name, then the message
      const n1 = t < NAME_T[0] ? 0 : clamp(Math.floor((t - NAME_T[0]) / 0.125) + 1, 0, NAME.length);
      ty.textContent = NAME.slice(0, n1);
      ca.style.opacity = (t < NAME_T[2] + 0.1 || Math.floor(t * 2) % 2 === 0) ? 1 : 0;
      const sent = t >= SEND;
      const n2 = sent || t < MSG_T0 ? 0 : clamp(Math.floor((t - MSG_T0) / MSG_DT) + 1, 0, MSG.length);
      ty2.textContent = MSG.slice(0, n2);
      ph2.style.opacity = n2 === 0 ? 1 : 0;
      ca2.style.opacity = (t > MSG_T0 - 0.2 && (t < SEND || Math.floor(t * 2) % 2 === 0)) ? 1 : 0;
      sb.style.transform = `scale(${(press(t, SEND) * bump(t, MSG_T0 + MSG.length * MSG_DT, 0.06, 0.08)).toFixed(4)})`;
      sp1.style.transform = `rotate(${(t * 720).toFixed(1)}deg)`;
    });

    // ══════════════ C · 12–16  the message hops over Bluetooth to the one phone with internet
    capStep('BARU · TANPA INTERNET', 'Lompat lewat<br>Bluetooth', 'Pesan pindah dari HP ke HP di sekitarmu,<br>sampai ketemu yang online.', 11.0, 15.85);
    cue(11.0, 'swap', { n: 3 });
    const HALO = 150;
    morph(11.9, N[0][2], N[0][3], HALO, HALO, HALO / 2, C.blue, { w: 15, z: 0.84 });
    cue(11.9, 'whoosh', { v: 0.55 }); cue(12.3, 'settle');
    PATH.slice(1).forEach((n, i) => {
      const k = HOPS[i], sp = { w: 13, z: 0.9 };
      HX.to(k - 0.42, N[n][2], sp); HY.to(k - 0.42, N[n][3], sp);
      HW.to(k - 0.42, 56, { w: 30, z: 1 }); HH.to(k - 0.42, 56, { w: 30, z: 1 }); HR.to(k - 0.42, 28, { w: 30, z: 1 });
      HW.to(k - 0.1, HALO, SP.pop); HH.to(k - 0.1, HALO, SP.pop); HR.to(k - 0.1, HALO / 2, SP.pop);
      cue(k, 'note', { n: i + 2 });
    });
    cue(HOPS[2], 'toggle');
    const hopChip = W(`<div class="row" style="left:0;top:0;height:54px;padding:0 20px;border-radius:27px;background:${C.blue};color:#fff;font-size:26px;font-weight:800;gap:8px">${ico('bt', 28)}<span class="hc">Lompatan 1</span></div>`, mesh);
    const hcTxt = hopChip.querySelector('.hc');
    const netChip = W(`<div class="row" style="left:${N[NET][2] - 380}px;top:${N[NET][3] - 210}px;height:58px;padding:0 22px;border-radius:29px;background:#fff;color:${C.blue};font-size:28px;font-weight:800;gap:10px">${ico('globe', 30)}Bayu punya internet</div>`, mesh);
    show(netChip, HOPS[2] + 0.25, 17.9, (t) => `scale(${popS(t, HOPS[2] + 0.25, 0.8).toFixed(4)})`);
    cue(HOPS[2] + 0.25, 'pop');

    // ══════════════ D · 16–20  one of ten is online; pull back to the sea
    capStep('1 DARI 10 ONLINE', 'Cukup satu<br>yang punya internet', 'Pesan seluruh grup keluar lewat dia,<br>sampai ke pulau seberang.', 16.0, 21.3);
    cue(16.0, 'swap', { n: 4 });
    cue(17.0, 'riser', { d: 3 });
    cue(18.0, 'whoosh', { v: 0.7 });
    cue(19.0, 'shimmer');
    cue(DROP, 'drop'); cue(DROP, 'whoosh', { v: 1 });
    // flight: the halo shrinks to a comet and rides the arc (override of the tracks below)
    const FLY = { w: 22, z: 1 };
    HW.to(DROP - 0.1, 90, FLY); HH.to(DROP - 0.1, 90, FLY); HR.to(DROP - 0.1, 45, FLY);
    HX.to(LAND, IBU[0], SP.snap); HY.to(LAND, IBU[1], SP.snap);
    HW.to(LAND, HALO, SP.pop); HH.to(LAND, HALO, SP.pop); HR.to(LAND, HALO / 2, SP.pop);
    cue(LAND, 'settle'); cue(LAND, 'check');
    const flyP = (t) => inOut(lin(t, DROP, LAND));

    // ══════════════ E · 21–26.5  it opens into Ibu's phone: the route it took
    const QX = 540, QY = IBU[1] + 150; // card centre: camera on IBU puts it at screen y 1110
    morph(21.3, QX, QY, PW, PH, 64, '#FFFFFF');
    cue(21.3, 'whoosh', { v: 0.5 });
    capStep('SAMPAI DI SEBERANG', 'Ibu langsung terima', '3 lompatan Bluetooth, lalu internet Bayu.', 21.5, 26.55);
    cue(21.5, 'swap', { n: 5 });
    const ibHead = lay(PW, PH, `<div class="row" style="left:36px;top:40px;height:96px;gap:18px">
        <span class="ic" style="width:44px;height:44px;color:${C.ink}">${I.back}</span>
        <div style="width:84px;height:84px;border-radius:42px;background:#B6C3DB;color:#fff;display:flex;align-items:center;justify-content:center;font-size:38px;font-weight:800">R</div>
        <div><div style="font-size:44px;font-weight:800;color:${C.ink};line-height:1.1">Rani</div>
        <div class="row" style="gap:8px;font-size:24px;font-weight:600;color:${C.muted}">${ico('lock', 24)}Pesan pribadi</div></div></div>
        <div class="row" style="left:${PW - 48 - 170}px;top:58px;width:170px;height:60px;border-radius:30px;background:${C.blueT};color:${C.blue};font-size:25px;font-weight:700;gap:10px;justify-content:center">${ico('globe', 28)}Online</div>
        <div style="left:0;top:168px;width:${PW}px;height:2px;background:${C.line}"></div>`);
    show(ibHead, 21.6, 26.55);
    const inBub = lay(PW, PH, `<div style="left:40px;top:206px;padding:26px 34px;border-radius:38px 38px 38px 10px;background:${C.grey};color:${C.ink};font-size:42px;font-weight:700">Bu, aku aman.</div>
        <div style="left:46px;top:330px;font-size:24px;font-weight:600;color:${C.soft}">baru saja</div>`);
    show(inBub, 22.0, 26.55, (t) => `scale(${popS(t, 22.0, 0.8).toFixed(4)})`);
    inBub.style.transformOrigin = '0 0';
    cue(22.0, 'alert');
    const rtHead = lay(PW, PH, `<div style="left:56px;top:420px;font-size:26px;font-weight:700;letter-spacing:.06em;color:${C.soft}">JALUR PESAN</div>`);
    show(rtHead, 22.5, 26.55);
    const ROUTE = [
      ['R', 'Rani', 'Tanpa sinyal', 'globeOff', C.redT, C.red, '#B6C3DB'],
      ['D', 'Dewi', 'Bluetooth', 'bt', C.blueT, C.blue, '#B6C3DB'],
      ['Y', 'Yoga', 'Bluetooth', 'bt', C.blueT, C.blue, '#B6C3DB'],
      ['B', 'Bayu', 'Internet', 'globe', C.blue, '#fff', C.blue],
      ['I', 'Ibu', 'Diterima', 'dcheck', '#E3F6EA', C.green, C.navy],
    ];
    const RT0 = 23.0, RY = (i) => 476 + i * 122;
    const rail = lay(PW, PH, `<div style="left:${56 + 38 - 3}px;top:${RY(0) + 40}px;width:6px;height:${RY(4) - RY(0)}px;border-radius:3px;background:${C.line}"><div class="fl" style="position:absolute;left:0;top:0;width:6px;border-radius:3px;background:${C.blue}"></div></div>`);
    show(rail, RT0, 26.55);
    const railFill = rail.querySelector('.fl');
    ROUTE.forEach(([l, n, chip, ic, cb, cc, av], i) => {
      const k = RT0 + i * 0.5;
      const e = lay(PW, PH, `<div class="row" style="left:56px;top:${RY(i)}px;width:${PW - 112}px;height:80px;gap:24px">
        <div style="width:76px;height:76px;border-radius:38px;background:${av};color:#fff;border:5px solid #fff;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:800;flex:none">${l}</div>
        <div style="flex:1;font-size:38px;font-weight:800;color:${C.ink}">${n}</div>
        <div class="row" style="height:58px;padding:0 22px;border-radius:29px;background:${cb};color:${cc};font-size:26px;font-weight:700;gap:10px">${ico(ic, 28)}${chip}</div></div>`);
      show(e, k, 26.55, (t) => `scale(${popS(t, k, 0.85).toFixed(4)})`);
      cue(k, i === 4 ? 'check' : 'pop', { n: i + 1 });
    });
    const foot = lay(PW, PH, `<div class="row" style="left:0;top:1120px;width:${PW}px;justify-content:center;gap:12px;font-size:30px;font-weight:700;color:${C.blue}">${ico('dcheck', 36)}Terkirim dari pulau tanpa sinyal</div>`);
    show(foot, 25.5, 26.55); cue(25.5, 'shimmer');
    draws.push((t) => { railFill.style.height = px(lerp(0, RY(4) - RY(0), outQ(lin(t, RT0, RT0 + 2.0)))); });

    // ══════════════ F · 27–32  the shape folds into the app icon
    const SY = (y) => y - 960 + IBU[1]; // screen y → world y while the camera rests on IBU
    morph(END - 0.3, 540, SY(640), 380, 380, 88, C.navy, { w: 18, z: 0.84 });
    cue(END - 0.3, 'whoosh', { v: 0.5 }); cue(END, 'slam', { n: 5 }); cue(END, 'settle');
    const icn = lay(380, 380, `<div style="left:${(380 - 214 * MK_W / MK_H) / 2}px;top:${(380 - 214) / 2}px">${mark(214, '#fff', C.blue)}</div>`);
    show(icn, END + 0.02, null, (t) => `scale(${popS(t, END, 0.7).toFixed(4)})`);
    const logo = W(`<div style="left:${540 - 380}px;top:${SY(910)}px;width:760px"><img src="${LOGO}" style="width:760px;display:block"></div>`);
    show(logo, 27.5, null); cue(27.5, 'pop');
    const line = W(`<div style="left:60px;width:960px;top:${SY(1190)}px;text-align:center;font-size:64px;font-weight:800;letter-spacing:-0.025em;line-height:1.1;color:${C.ink}">Satu yang online,<br>semua pesan sampai.</div>`);
    show(line, 28.0, null); cue(28.0, 'swap', { n: 6 });
    const FEATS = [['user', 'Kontak'], ['lock', 'Chat pribadi'], ['bt', 'Relay Bluetooth']];
    // three chips one by one, in a two-row stack so they stay big at phone size
    FEATS.forEach(([ic, s], i) => {
      const k = 28.5 + i * 0.5;
      const e = W(`<div class="row" style="left:${[95, 445, 270][i]}px;top:${SY(i < 2 ? 1400 : 1500)}px;width:${[330, 540, 540][i]}px;height:84px;border-radius:42px;background:#fff;border:3px solid ${C.line};justify-content:center;gap:14px;font-size:34px;font-weight:700;color:${C.ink}">${ico(ic, 34, C.blue)}${s}</div>`);
      show(e, k, null, (t) => `scale(${popS(t, k, 0.7).toFixed(4)})`);
      cue(k, 'pop', { n: i + 1 });
    });
    const pill = W(`<div class="row" style="left:${540 - 330}px;top:${SY(1660)}px;width:660px;height:110px;border-radius:55px;background:${C.blue};color:#fff;justify-content:center;gap:14px;font-size:38px;font-weight:800">Update Covatom sekarang</div>`);
    show(pill, 30.0, null, (t) => `scale(${(popS(t, 30.0, 0.8) * bump(t, 31.0, 0.03, 0.1)).toFixed(4)})`);
    cue(30.0, 'cta'); cue(30.5, 'shimmer'); cue(31.0, 'tick');

    // ───────────────────────── cursor (world space, intro UI only)
    const cur = W(`<div style="left:0;top:0;width:0;height:0">
        <svg width="50" height="56" viewBox="0 0 40 46" style="position:absolute;left:-5px;top:-4px"><path d="M4 3 L4 37 L13 29 L19 43 L26 40 L20 26 L33 26 Z" fill="${C.navy}" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/></svg>
        <div class="pl" style="position:absolute;left:36px;top:50px;height:44px;padding:0 18px;border-radius:22px;background:${C.blue};color:#fff;font-size:23px;font-weight:700;display:flex;align-items:center;white-space:nowrap;border:3px solid #fff">Rani</div>
        <div class="rp" style="position:absolute;left:-36px;top:-36px;width:72px;height:72px;border-radius:36px;border:3px solid ${C.blue}"></div></div>`);
    const rp = cur.querySelector('.rp'), pl = cur.querySelector('.pl');
    const CXT = new Track(1000), CYT = new Track(1860);
    const go = (tArrive, x, y, lead = 0.45) => { CXT.to(tArrive - lead, x, SP.cursor); CYT.to(tArrive - lead, y, SP.cursor); };
    go(ADD, PCX + 60, PT + 662);
    CXT.to(ADD + 0.25, PCX + 300, SP.cursor); CYT.to(ADD + 0.25, PT + 470, SP.cursor);
    go(SAVE, PCX + 40, PT + 678, 0.5);
    go(OPEN, PCX + 80, PT + 256, 0.55);
    CXT.to(OPEN + 0.3, PCX + 330, SP.cursor); CYT.to(OPEN + 0.3, PT + 820, SP.cursor);
    go(SEND, PL + PW - 40 - 56, PT + 1146, 0.5);
    CXT.to(SEND + 0.35, 1040, SP.cursor); CYT.to(SEND + 0.35, 1900, SP.cursor);
    const CLICKS = [ADD, SAVE, OPEN, SEND];
    const CURWIN = [[4.25, 11.0]];
    draws.push((t) => {
      const x = CXT.at(t), y = CYT.at(t);
      const vx = (CXT.at(t + 0.01) - CXT.at(t - 0.01)) / 0.02;
      let o = 0;
      for (const [a, b] of CURWIN) o = Math.max(o, lin(t, a, a + 0.15) * (1 - lin(t, b - 0.2, b)));
      let s = 1; for (const tc of CLICKS) s *= press(t, tc);
      cur.style.opacity = o.toFixed(3);
      cur.style.visibility = o > 0.001 ? 'visible' : 'hidden';
      cur.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${clamp(-vx * 0.004, -12, 12).toFixed(2)}deg) scale(${s.toFixed(4)})`;
      pl.style.transform = `translateX(${clamp(-vx * 0.01, -24, 24).toFixed(2)}px)`;
      let rr = null; for (const tc of CLICKS) { const r = ripple(t, tc); if (r) rr = r; }
      rp.style.opacity = rr ? rr.o.toFixed(3) : 0; rp.style.transform = rr ? `scale(${rr.s.toFixed(3)})` : 'none';
    });

    // ───────────────────────── seek
    const heroPos = (t) => {
      let x = HX.at(t), y = HY.at(t);
      if (t >= DROP && t < LAND + 0.08) { const b = bez(flyP(t)); const m = t < LAND ? 1 : 1 - lin(t, LAND, LAND + 0.08); x = lerp(x, b[0], m); y = lerp(y, b[1], m); }
      return [x, y];
    };
    window.seek = (t) => {
      const [cx, cy, z] = camAt(t);
      const hit = (k, a) => (t >= k ? a * Math.exp(-(t - k) / 0.1) : 0);
      const sh = hit(DROP, 9) + hit(LAND, 5) + hit(END, 4) + hit(1.0, 3) + hit(1.5, 3) + hit(2.5, 5);
      world.style.transform = `translate(${(540 + Math.sin(t * 83) * sh).toFixed(2)}px,${(960 + Math.cos(t * 71) * sh).toFixed(2)}px) scale(${z.toFixed(5)}) translate(${(-cx).toFixed(2)}px,${(-cy).toFixed(2)}px)`;
      stage.style.background = BG.at(t);
      const nightK = 1 - lin(t, END - 0.1, END + 0.5);
      bloom.style.background = `radial-gradient(1000px 1000px at 540px 1150px, rgba(22,119,255,${(0.2 * nightK).toFixed(3)}), rgba(0,0,0,0) 70%)`;
      // map layers
      const mapO = lin(t, 11.95, 12.4) * (1 - lin(t, END - 0.35, END));
      gA.setAttribute('opacity', mapO.toFixed(3));
      gB.setAttribute('opacity', (lin(t, 17.9, 18.6) * (1 - lin(t, END - 0.35, END))).toFixed(3));
      gSea.setAttribute('opacity', (lin(t, 17.9, 18.8) * (1 - lin(t, 22.0, 22.6))).toFixed(3));
      gLinks.setAttribute('opacity', (lin(t, 12.6, 13.0) * (1 - lin(t, 21.2, 21.6))).toFixed(3));
      mesh.style.opacity = (1 - lin(t, END - 0.35, END)).toFixed(3);
      mesh.style.visibility = t > END ? 'hidden' : 'visible';
      svgWrap.style.visibility = t > END ? 'hidden' : 'visible';
      hopLines.forEach(({ e, len }, i) => {
        const k = HOPS[i], p = clamp(stepR(t - (k - 0.42), { w: 13, z: 1 }) * 1.05);
        e.setAttribute('stroke-dashoffset', (len * (1 - p)).toFixed(1));
      });
      const ap = t < DROP ? 0 : flyP(t);
      arc.setAttribute('stroke-dashoffset', (arcLen * (1 - ap)).toFixed(1));
      arc.setAttribute('opacity', (1 - lin(t, 22.0, 22.5)).toFixed(3));
      arcGhost.setAttribute('opacity', (lin(t, 18.6, 19.2) * (1 - lin(t, 22.0, 22.5))).toFixed(3));
      draws.forEach((f) => f(t));
      // hero
      const w = HW.at(t), h = HH.at(t), [x, y] = heroPos(t);
      hero.style.left = px(x - w / 2); hero.style.top = px(y - h / 2);
      hero.style.width = px(w); hero.style.height = px(h);
      hero.style.borderRadius = px(Math.min(HR.at(t), Math.min(w, h) / 2));
      hero.style.background = HC.at(t);
      const inMap = t > 12.0 && t < 21.4;
      hero.style.boxShadow = t > END - 0.1 ? '0 30px 80px rgba(15,27,53,.22)' : inMap ? '0 0 0 14px rgba(22,119,255,.18)' : '0 30px 90px rgba(0,0,0,.35)';
      let s = popS(t, 0.0, 0.4);
      HOOK.forEach(([k]) => { s *= bump(t, k + 0.03, 0.25, 0.09); });
      s *= bump(t, 3.0, 0.15, 0.08);
      s *= bump(t, 19.0, 0.12, 0.25) * bump(t, 19.5, 0.12, 0.12);
      s *= bump(t, END + 0.03, 0.05, 0.08);
      hero.style.transform = `scale(${s.toFixed(4)})`;
      // the message chip rides above the hero on the island
      const mo = lin(t, 12.3, 12.55) * (1 - lin(t, HOPS[2] + 0.1, HOPS[2] + 0.22));
      msgChip.style.opacity = mo.toFixed(3);
      msgChip.style.visibility = mo > 0.001 ? 'visible' : 'hidden';
      const mxC = clamp(x - MSGW / 2, 40, 1040 - MSGW);
      msgChip.style.transform = `translate(${mxC.toFixed(2)}px,${(y - 210).toFixed(2)}px) scale(${(0.85 + 0.15 * stepR(t - 12.3, SP.pop)).toFixed(4)})`;
      // hop counter chip: beside the hero, below the message
      const hk = HOPS.filter((k) => t >= k - 0.05).length;
      const ho = lin(t, HOPS[0] - 0.05, HOPS[0] + 0.1) * (1 - lin(t, HOPS[2] + 0.1, HOPS[2] + 0.22));
      hopChip.style.opacity = ho.toFixed(3);
      hopChip.style.visibility = ho > 0.001 ? 'visible' : 'hidden';
      hcTxt.textContent = `Lompatan ${Math.max(1, hk)}`;
      const hx = x < 600 ? x + 100 : x - 330;
      hopChip.style.transform = `translate(${hx.toFixed(2)}px,${(y + 40).toFixed(2)}px) scale(${bump(t, HOPS[Math.max(0, hk - 1)], 0.1, 0.07).toFixed(4)})`;
      // group traffic
      FUN.forEach(([i, tk], j) => {
        const p = lin(t, tk - 0.45, tk), e = funEls[j];
        const on = t > tk - 0.45 && t < tk + 0.05;
        e.style.visibility = on ? 'visible' : 'hidden';
        const q = outQ(p), a = N[i], b = N[NET];
        e.style.transform = `translate(${lerp(a[2], b[2], q).toFixed(2)}px,${lerp(a[3], b[3], q).toFixed(2)}px) scale(${(1 - 0.5 * q).toFixed(3)})`;
      });
    };
    window.FILM = {
      width: 1080, height: 1920, bpm: 120, duration: 32.0,
      sections: { intro: [0, 4], build: [16, 20], drop: [20, 22], outro: [27, 32] },
      cues: cues.sort((a, b) => a.t - b.t),
    };
    window.seek(0);
    window.READY = true;
  } catch (err) {
    window.FILM_ERROR = String(err && err.stack || err);
  }
})();
