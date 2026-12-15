// Covatom · "WhatsApp vs Covatom: ada internet, tanpa internet". Portrait 1080×1920 (Instagram Story), 120 BPM, 42 s.
// Story: with internet both apps deliver (light world) → Covatom's own internet mode (no phone number, far
// walkie-talkie, sealed over open Nostr relays) → the lights go out → WhatsApp waits, Covatom still delivers
// phone to phone → the phone shrinks into a node of the offline mesh (Wi-Fi Direct, Bluetooth hops, bridge, SOS)
// → (drop) one phone in the crowd has internet: the message hops over Bluetooth to it and flies to Ibu in another
// city, sealed → scoreboard → logo.
(async function () {
  try {
    const { clamp, lerp, outQ, stepR, Track, ColorTrack, SP, vis, applyVis } = M;
    const C = {
      night: '#090F21', panel: '#131E3D', node: '#1B2A55', line2: '#2C3D66',
      ink: '#0E1A33', muted: '#6B7690', soft: '#9AA7C4', bg: '#F3F5F9', line: '#E3E7EF',
      blue: '#1677FF', blueL: '#7FB2FF', blueT: '#E7F0FF',
      red: '#E5383B', redL: '#FF8A8C', green: '#12A150', greenT: '#E3F6EA', amber: '#F5A524',
    };
    const F = "'PJS'";
    const LOGO_C = 'assets/covatom-logotype-color.svg';
    const LOGO_D = 'assets/covatom-logotype-on-dark.svg';
    await Promise.all([
      ...[400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px ${F}`)),
      ...[LOGO_C, LOGO_D].map((src) => new Promise((res) => { const im = new Image(); im.onload = res; im.onerror = res; im.src = src; })),
    ].map((p) => p.catch(() => null)));
    await document.fonts.ready;

    const cues = [];
    const cue = (t, k, o = {}) => cues.push({ t, k, ...o });
    const stage = document.getElementById('stage');
    const draws = [];
    const W = (html, parent = stage) => { const d = document.createElement('div'); d.innerHTML = html.trim(); const e = d.firstElementChild; e.style.position = 'absolute'; parent.appendChild(e); return e; };
    const show = (e, tin, tout, extra = '', d = 0.12) => draws.push((t) => applyVis(e, vis(t, tin, tout, d), typeof extra === 'function' ? extra(t) : extra));
    const popS = (t, tin, s0 = 0.6) => s0 + (1 - s0) * stepR(t - tin, SP.pop);
    const bump = (t, tc, a = 0.06, d = 0.08) => 1 + a * Math.exp(-(((t - tc) / d) ** 2));
    const lin = (t, a, b) => clamp((t - a) / (b - a));
    const px = (v) => v.toFixed(2) + 'px';

    // icons: one stroke weight, round caps
    const P = (d, sw = 2) => `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    const I = {
      check: P('<path d="M20 6 9 17l-5-5"/>', 2.8),
      dcheck: P('<path d="m1.5 12.5 4.5 4.5L14.5 8"/><path d="m10.5 16 1 1 9-9"/>', 2.3),
      clock: P('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', 2.2),
      x: P('<path d="M6 6l12 12M18 6 6 18"/>', 2.8),
      wifi: P('<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M5.5 12.5a9.5 9.5 0 0 1 13 0"/><path d="M8.7 16a5 5 0 0 1 6.6 0"/><circle cx="12" cy="19.2" r="0.6" fill="currentColor"/>', 2.2),
      wifiOff: P('<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M5.5 12.5a9.5 9.5 0 0 1 13 0"/><path d="M8.7 16a5 5 0 0 1 6.6 0"/><path d="m3 3 18 18" stroke-width="2.6"/>', 2.2),
      sig: P('<path d="M4 20v-3M9 20v-6M14 20v-9M19 20V6"/>', 2.6),
      nosig: P('<path d="M4 20v-3M9 20v-6M14 20v-9M19 20V6" opacity=".35"/><path d="m3 3 18 18" stroke-width="2.6"/>', 2.6),
      bt: P('<path d="m7 7 10 10-5 4V3l5 4L7 17"/>', 2.2),
      globe: P('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z"/>'),
      lock: P('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 2.2),
      at: P('<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>', 2.2),
      mic: P('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', 2.2),
      send: P('<path d="M5 12h13M12 5l7 7-7 7"/>', 2.6),
      link: P('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', 2.2),
      alert: P('<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.2v.1"/>', 2.2),
    };
    const ico = (k, s, col = 'currentColor') => `<span class="ic" style="width:${s}px;height:${s}px;color:${col}">${I[k]}</span>`;

    // covatom mark (paths traced from the brand files)
    const MK_W = 632.9, MK_H = 391.14, MK_X0 = 195.53, MK_Y0 = 316.43;
    const C_PATH = 'M487.23 341.67A195.57 195.57 0 1 0 487.23 682.33A224.1 224.1 0 0 1 430.17 607.57A103.23 103.23 0 1 1 430.17 416.43A224.1 224.1 0 0 1 487.23 341.67Z';
    const O_PATH = 'M510.79 359.21A195.57 195.57 0 1 1 510.79 664.79A194.07 194.07 0 0 0 567.86 592.19A103.23 103.23 0 1 0 567.86 431.81A194.07 194.07 0 0 0 510.79 359.21Z';
    const B_PATH = 'M512 358.26A195.57 195.57 0 0 0 512 665.74A195.57 195.57 0 0 0 569.07 593.16A103.23 103.23 0 0 1 569.07 430.84A195.57 195.57 0 0 0 512 358.26Z';
    const mark = (h, a = '#fff', b = C.blue) => `<svg width="${(h * MK_W / MK_H).toFixed(1)}" height="${h}" viewBox="${MK_X0} ${MK_Y0} ${MK_W} ${MK_H}" style="display:block;flex:none"><path fill="${a}" d="${C_PATH}${O_PATH}"/><path fill="${b}" d="${B_PATH}"/></svg>`;

    // ───────────────────────── key times
    const T = {
      net: 3.5, send1: 5.5, tick1: 6.5, mode: 9.0, cards: [9.75, 11.25, 12.75],
      off: 15.0, back: 15.5, send2: 16.5, deliv2: 17.5, verdict: 18.0,
      mesh: 21.75, chips: [23.0, 24.0, 25.0], sos: 26.0,
      hybrid: 27.5, hops: [28.5, 29.0, 29.5], DROP: 30.0, land: 30.75, sealed: 31.25,
      score: 33.5, rows: [34.0, 34.5, 35.0, 35.5], outro: 38.0, END: 42.0,
    };

    // ───────────────────────── background: light (internet) → night (blackout) → light (outro)
    const BG = new ColorTrack(C.bg).to(T.off + 0.05, C.night, { w: 26, z: 1 }).to(T.outro, C.bg, { w: 10, z: 1 });
    const bgEl = W(`<div style="left:0;top:0;width:1080px;height:1920px"></div>`);
    // soft light pools that follow the mood
    const pool = W(`<div style="left:-240px;top:-300px;width:1560px;height:1560px;border-radius:50%;background:radial-gradient(closest-side, rgba(22,119,255,.16), rgba(22,119,255,0))"></div>`);
    const pool2 = W(`<div style="left:-200px;top:1100px;width:1480px;height:1200px;border-radius:50%;background:radial-gradient(closest-side, rgba(22,119,255,.10), rgba(22,119,255,0))"></div>`);
    // blackout flicker layer
    const flick = W(`<div style="left:0;top:0;width:1080px;height:1920px;background:#000"></div>`);
    const FLICK = [[T.off, 0.9], [T.off + 0.06, 0.1], [T.off + 0.125, 0.75], [T.off + 0.19, 0.2], [T.off + 0.25, 0.95], [T.off + 0.375, 0.0]];

    // ───────────────────────── top band: kicker + title
    const kicker = (html, bg, col, tin, tout) => {
      const e = W(`<div style="left:0;width:1080px;top:226px;height:64px;display:flex;justify-content:center"><div class="row" style="height:64px;padding:0 28px;border-radius:32px;background:${bg};color:${col};font-size:28px;font-weight:800;letter-spacing:.08em;gap:14px">${html}</div></div>`);
      show(e, tin, tout, (t) => `scale(${popS(t, tin, 0.8).toFixed(4)})`);
      return e;
    };
    const title = (html, col, tin, tout, size = 74) => {
      const e = W(`<div style="left:70px;width:940px;top:300px;height:220px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${size}px;line-height:1.1;font-weight:800;letter-spacing:-0.025em;color:${col}"><div>${html}</div></div>`);
      show(e, tin, tout);
      cue(tin, 'swap', { n: 2 });
      return e;
    };

    // ───────────────────────── HOOK (0 – 3.5)
    const hookWA = W(`<div style="left:0;width:1080px;top:600px;text-align:center;font-size:150px;font-weight:800;letter-spacing:-0.04em;color:${C.ink}">WhatsApp</div>`);
    const hookVS = W(`<div style="left:0;width:1080px;top:800px;display:flex;justify-content:center"><div class="row" style="width:132px;height:132px;border-radius:66px;justify-content:center;background:${C.ink};color:#fff;font-size:54px;font-weight:800;font-style:italic">vs</div></div>`);
    const hookCV = W(`<div style="left:0;width:1080px;top:990px;display:flex;justify-content:center"><img src="${LOGO_C}" style="width:720px;display:block"></div>`);
    const hookSub = W(`<div style="left:90px;width:900px;top:1280px;text-align:center;font-size:50px;line-height:1.25;font-weight:600;color:${C.muted}">Bedanya baru kelihatan<br><b style="color:${C.ink};font-weight:800">saat internet hilang.</b></div>`);
    show(hookWA, 0.5, 3.35, (t) => `scale(${(popS(t, 0.5, 0.7) * bump(t, 0.5, 0.04)).toFixed(4)})`);
    show(hookVS, 1.0, 3.35, (t) => `scale(${popS(t, 1.0, 0.3).toFixed(4)}) rotate(${(-12 * (1 - stepR(t - 1.0, SP.pop))).toFixed(2)}deg)`);
    show(hookCV, 1.5, 3.35, (t) => `scale(${(popS(t, 1.5, 0.7) * bump(t, 1.5, 0.04)).toFixed(4)})`);
    show(hookSub, 2.25, 3.35);
    cue(0.5, 'slam', { n: 0 }); cue(1.0, 'pop'); cue(1.5, 'slam', { n: 2 }); cue(2.25, 'whoosh', { v: 0.4 });

    // ───────────────────────── kickers & titles per scene
    kicker(`${ico('wifi', 32)}ADA INTERNET`, C.greenT, C.green, T.net, T.mode - 0.1);
    title(`Ada internet?<br><span style="color:${C.green}">Dua-duanya lancar.</span>`, C.ink, T.net + 0.25, T.mode - 0.12);
    kicker(`${ico('globe', 32)}MODE INTERNET COVATOM`, C.blueT, C.blue, T.mode, T.off - 0.12);
    title(`Tapi mode internet<br><span style="color:${C.blue}">Covatom beda.</span>`, C.ink, T.mode + 0.25, T.off - 0.12);
    kicker(`${ico('wifiOff', 32)}TANPA INTERNET`, 'rgba(229,56,59,.18)', C.redL, T.off + 0.4, T.mesh - 0.1);
    title(`Sinyal hilang.<br><span style="color:${C.soft}">Pesannya gimana?</span>`, '#fff', T.off + 0.5, T.deliv2 - 0.12);
    title(`WhatsApp tertahan.<br><span style="color:${C.blueL}">Covatom tetap sampai.</span>`, '#fff', T.deliv2 + 0.25, T.mesh - 0.12);
    kicker(`${ico('bt', 32)}HP KE HP, TANPA SINYAL`, 'rgba(22,119,255,.2)', C.blueL, T.mesh + 0.25, T.hybrid - 0.12);
    title(`Covatom bikin<br><span style="color:${C.blueL}">jaringan sendiri.</span>`, '#fff', T.mesh + 0.5, T.hybrid - 0.12);
    kicker(`${ico('globe', 32)}YANG CUMA ADA DI COVATOM`, C.blue, '#fff', T.hybrid, T.score - 0.12);
    title(`Satu HP ada internet?<br><span style="color:${C.blueL}">Pesanmu ikut terbawa.</span>`, '#fff', T.hybrid + 0.25, T.score - 0.12, 70);
    kicker(`RINGKASNYA`, 'rgba(255,255,255,.1)', '#fff', T.score, T.outro - 0.12);
    title(`Bedanya di mana?`, '#fff', T.score + 0.1, T.outro - 0.12);

    // ───────────────────────── phones
    const PW = 410, PH = 800;
    const makePhone = (kind) => {
      const cv = kind === 'cv';
      const head = cv
        ? `<div style="font-size:24px;font-weight:600;color:${C.blue}" class="row">${ico('at', 22)}ibu.ratna</div>`
        : `<div style="font-size:24px;font-weight:600;color:${C.muted}">+62 812 •••• ••••</div>`;
      const bub = (id, text, top) => `<div class="${id}" style="position:absolute;right:20px;top:${top}px;max-width:300px;padding:18px 22px 14px;border-radius:26px 26px 8px 26px;background:${cv ? C.blue : '#DDE3EC'};color:${cv ? '#fff' : C.ink};font-size:27px;font-weight:600;line-height:1.25">
          ${text}<div class="row meta" style="justify-content:flex-end;gap:6px;margin-top:6px;font-size:19px;font-weight:600;opacity:.85;height:26px"></div></div>`;
      const e = W(`<div style="left:0;top:0;width:${PW}px;height:${PH}px;transform-origin:${PW / 2}px ${PH / 2}px">
        <div style="position:absolute;inset:0;border-radius:64px;background:#0A0F1E;box-shadow:0 40px 90px rgba(9,15,33,.28), inset 0 0 0 2px rgba(255,255,255,.08)"></div>
        <div class="scr" style="position:absolute;left:14px;top:14px;right:14px;bottom:14px;border-radius:52px;background:#EEF1F6;overflow:hidden">
          <div class="row" style="position:absolute;left:0;right:0;top:0;height:54px;padding:0 34px;justify-content:space-between;font-size:20px;font-weight:700;color:${C.ink}">
            <span>09:41</span><span class="row" style="gap:8px"><span class="s1">${ico('sig', 24)}</span><span class="s2" style="position:absolute;right:34px">${ico('nosig', 24, C.red)}</span></span></div>
          <div class="row" style="position:absolute;left:0;right:0;top:54px;height:104px;padding:0 24px;gap:16px;background:#fff;border-bottom:1px solid ${C.line}">
            <div class="row" style="width:64px;height:64px;border-radius:32px;justify-content:center;background:${cv ? C.blueT : '#E6E9EF'};color:${cv ? C.blue : C.muted};font-size:28px;font-weight:800">I</div>
            <div><div style="font-size:30px;font-weight:800;color:${C.ink}">Ibu</div>${head}</div></div>
          ${bub('b1', 'Bu, aku sudah sampai.', 196)}
          ${bub('b2', 'Kumpul di masjid ya, aman semua?', 360)}
          <div class="st" style="position:absolute;right:22px;top:540px;font-size:21px;font-weight:700;text-align:right;white-space:nowrap"></div>
          <div class="row" style="position:absolute;left:18px;right:18px;bottom:22px;height:76px;gap:12px">
            <div class="row" style="flex:1;height:76px;border-radius:38px;background:#fff;padding:0 26px;font-size:24px;font-weight:500;color:${C.soft}">Tulis pesan</div>
            <div class="row" style="width:76px;height:76px;border-radius:38px;justify-content:center;background:${cv ? C.blue : C.ink};color:#fff">${ico(cv ? 'mic' : 'send', 32)}</div></div>
          ${cv ? `<div class="wk" style="position:absolute;left:0;right:0;bottom:0;height:250px;background:#fff;border-radius:40px 40px 0 0;box-shadow:0 -14px 40px rgba(14,26,51,.12);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px">
              <div class="mc" style="position:relative;width:118px;height:118px">
                <div class="rg" style="position:absolute;inset:0;border-radius:59px;background:${C.blue};opacity:.25"></div>
                <div class="row" style="position:absolute;inset:0;border-radius:59px;justify-content:center;background:${C.blue};color:#fff">${ico('mic', 52)}</div></div>
              <div style="font-size:23px;font-weight:700;color:${C.ink}">Bicara ke Ibu · <span class="wt">0:01</span></div></div>` : ''}
        </div></div>`);
      const q = (s) => e.querySelector(s);
      return { e, b1: q('.b1'), b2: q('.b2'), m1: q('.b1 .meta'), m2: q('.b2 .meta'), st: q('.st'), s1: q('.s1'), s2: q('.s2'), wk: q('.wk'), rg: q('.rg'), wt: q('.wt') };
    };
    const wa = makePhone('wa'), cv = makePhone('cv');
    // labels above phones
    const labWA = W(`<div class="row" style="left:0;top:0;width:${PW}px;justify-content:center;height:60px;font-size:40px;font-weight:800;letter-spacing:-0.02em">WhatsApp</div>`);
    const labCV = W(`<div class="row" style="left:0;top:0;width:${PW}px;justify-content:center;height:60px;gap:12px;font-size:40px;font-weight:800;letter-spacing:-0.02em"><span class="mk"></span>Covatom</div>`);
    labCV.querySelector('.mk').innerHTML = mark(34, 'currentColor', C.blue);
    const LABC = new ColorTrack(C.ink).to(T.off + 0.05, '#ffffff', { w: 26, z: 1 });

    // phone tracks: x, y, scale, opacity
    const mk = (x) => ({ X: new Track(x), Y: new Track(1000 + 260), S: new Track(0.9), O: new Track(0) });
    const pw = mk(285), pc = mk(795);
    [pw, pc].forEach((p, i) => { const d = i * 0.125; p.Y.to(T.net + 0.5 + d, 1045, SP.shape); p.S.to(T.net + 0.5 + d, 1, SP.shape); p.O.to(T.net + 0.5 + d, 1, SP.text); });
    cue(T.net + 0.5, 'whoosh', { v: 0.5 });
    // mode: WhatsApp leaves left, Covatom takes the centre, smaller, to make room for the cards
    pw.X.to(T.mode, -360, SP.soft); pw.O.to(T.mode + 0.1, 0, SP.text);
    pc.X.to(T.mode, 540, SP.shape); pc.Y.to(T.mode, 860, SP.shape); pc.S.to(T.mode, 0.66, SP.shape);
    cue(T.mode, 'whoosh', { v: 0.6 });
    // blackout: both return side by side
    pw.X.to(T.back, 285, SP.shape); pw.O.to(T.back, 1, SP.text);
    pc.X.to(T.back, 795, SP.shape); pc.Y.to(T.back, 1045, SP.shape); pc.S.to(T.back, 1, SP.shape);
    cue(T.back, 'whoosh', { v: 0.6 });
    // mesh: WhatsApp drops away, Covatom folds into the first node of the mesh
    pw.Y.to(T.mesh, 1240, SP.soft); pw.S.to(T.mesh, 0.8, SP.soft); pw.O.to(T.mesh, 0, { w: 20, z: 1 });
    const N0 = [170, 1200];
    pc.X.to(T.mesh, N0[0], { w: 11, z: 1 }); pc.Y.to(T.mesh, N0[1], { w: 11, z: 1 }); pc.S.to(T.mesh, 0.11, { w: 11, z: 1 });
    pc.O.to(T.mesh + 0.32, 0, { w: 30, z: 1 });
    cue(T.mesh, 'whoosh', { v: 0.7 });

    const placePhone = (t, ph, p, lab) => {
      const x = p.X.at(t), y = p.Y.at(t), s = p.S.at(t), o = clamp(p.O.at(t));
      const vis_ = o > 0.003;
      ph.e.style.visibility = vis_ ? 'visible' : 'hidden';
      ph.e.style.opacity = o.toFixed(3);
      ph.e.style.transform = `translate(${px(x - PW / 2)},${px(y - PH / 2)}) scale(${s.toFixed(4)})`;
      // label rides above, fades faster when the phone shrinks
      const lo = o * clamp((s - 0.6) / 0.3) * (t > T.mode && t < T.back - 0.2 && ph === cv ? 0 : 1);
      lab.style.visibility = lo > 0.003 ? 'visible' : 'hidden';
      lab.style.opacity = lo.toFixed(3);
      lab.style.color = LABC.at(t);
      lab.style.transform = `translate(${px(x - PW / 2)},${px(y - (PH / 2) * s - 84)})`;
    };

    // phone content
    const bubbleIn = (b, tin) => draws.push((t) => applyVis(b, vis(t, tin, null), `scale(${popS(t, tin, 0.85).toFixed(4)})`));
    [wa, cv].forEach((ph) => { bubbleIn(ph.b1, T.send1); bubbleIn(ph.b2, T.send2); });
    [wa, cv].forEach((ph) => { ph.b1.style.transformOrigin = '100% 100%'; ph.b2.style.transformOrigin = '100% 100%'; });
    cue(T.send1, 'pop'); cue(T.send2, 'pop');
    cue(T.tick1, 'check'); cue(T.deliv2, 'check');
    const metaHTML = {
      sent: (cvKind) => `<span>09:41</span>${ico('dcheck', 24, cvKind ? '#fff' : C.blue)}`,
      clock: `<span>09:52</span>${ico('clock', 22, C.muted)}`,
      one: `<span>09:52</span>${ico('check', 20)}`,
    };
    let cache = new Map();
    const setHTML = (el, html) => { if (cache.get(el) !== html) { el.innerHTML = html; cache.set(el, html); } };

    // walkie overlay on the Covatom phone during the far walkie card
    const WK_IN = T.cards[1], WK_OUT = T.cards[2] + 1.6;
    cue(WK_IN + 0.25, 'toggle');

    // ───────────────────────── Covatom internet-mode cards (9 – 15)
    const card = (i, icon, head, body, tin) => {
      const e = W(`<div class="row" style="left:70px;width:940px;top:${1150 + i * 176}px;height:156px;padding:0 34px;gap:28px;border-radius:36px;background:#fff;box-shadow:0 18px 50px rgba(14,26,51,.08)">
        <div class="row" style="width:92px;height:92px;border-radius:28px;justify-content:center;background:${C.blueT};color:${C.blue}">${ico(icon, 46)}</div>
        <div style="white-space:normal"><div style="font-size:38px;font-weight:800;color:${C.ink};letter-spacing:-0.02em">${head}</div>
        <div style="font-size:26px;font-weight:600;color:${C.muted};margin-top:4px;line-height:1.3">${body}</div></div></div>`);
      show(e, tin, T.off - 0.12, (t) => `scale(${popS(t, tin, 0.85).toFixed(4)})`);
      cue(tin, 'pop'); cue(tin + 0.02, 'swap', { n: i + 3 });
      return e;
    };
    card(0, 'at', 'Tanpa nomor HP', 'Cukup @username. Nomormu tetap privat.', T.cards[0]);
    card(1, 'mic', 'Walkie-talkie jarak jauh', 'Tahan &amp; bicara ke kota lain. ±0,3 MB/menit.', T.cards[1]);
    card(2, 'lock', 'Disegel ujung ke ujung', 'Lewat relay Nostr terbuka. Relay tak bisa baca.', T.cards[2]);

    // ───────────────────────── blackout verdict labels under the phones
    const verdict = (x, html, bg, col, tin) => {
      const e = W(`<div style="left:${x - 230}px;width:460px;top:1478px;display:flex;justify-content:center"><div class="row" style="height:74px;padding:0 26px;border-radius:37px;background:${bg};color:${col};gap:12px;font-size:28px;font-weight:800">${html}</div></div>`);
      show(e, tin, T.mesh - 0.1, (t) => `scale(${popS(t, tin, 0.8).toFixed(4)})`);
      return e;
    };
    verdict(285, `${ico('x', 28)}Nunggu internet`, 'rgba(229,56,59,.16)', C.redL, T.verdict);
    verdict(795, `${ico('check', 28)}Langsung HP ke HP`, C.blue, '#fff', T.verdict + 0.25);
    cue(T.verdict, 'note', { n: 0 }); cue(T.verdict + 0.25, 'note', { n: 4 });
    const verdictSub = W(`<div style="left:70px;width:940px;top:1580px;text-align:center;font-size:28px;font-weight:600;color:${C.soft};line-height:1.35">Covatom nyambung lewat Wi‑Fi Direct &amp; Bluetooth.<br>Tanpa sinyal, tanpa kuota, tanpa server.</div>`);
    show(verdictSub, T.verdict + 0.75, T.mesh - 0.1);

    // ───────────────────────── the mesh (21.75 – 33.5)
    const N = [
      ['K', 'Kamu', N0[0], N0[1]], ['R', 'Rani', 380, 1030], ['A', 'Adi', 175, 850], ['D', 'Dewi', 410, 1300],
      ['S', 'Sari', 640, 880], ['B', 'Bayu', 650, 1210], ['F', 'Fajar', 895, 1340], ['N', 'Nina', 900, 720],
    ];
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', 1080); svg.setAttribute('height', 1920); svg.setAttribute('viewBox', '0 0 1080 1920');
    svg.style.cssText = 'position:absolute;left:0;top:0;overflow:visible';
    stage.appendChild(svg);
    const S = (tag, attrs, parent = svg) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
    const L = (i, j, attrs) => S('line', { x1: N[i][2], y1: N[i][3], x2: N[j][2], y2: N[j][3], 'stroke-linecap': 'round', ...attrs });
    const len = (i, j) => Math.hypot(N[i][2] - N[j][2], N[i][3] - N[j][3]);
    // faint possible links
    const ghost = [];
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) if (len(i, j) < 360) ghost.push(L(i, j, { stroke: 'rgba(127,178,255,.16)', 'stroke-width': 3, 'stroke-dasharray': '2 12' }));
    // Wi-Fi Direct group: solid lines among the first four
    const WG = [[0, 1], [0, 2], [1, 2], [0, 3], [1, 3]];
    const wLines = WG.map(([i, j]) => ({ e: L(i, j, { stroke: C.blue, 'stroke-width': 7 }), l: len(i, j) }));
    // Bluetooth hops: Kamu → Rani → Sari → Nina (dashed, travels)
    const BH = [[0, 1], [1, 4], [4, 7]];
    const bLines = BH.map(([i, j]) => ({ e: L(i, j, { stroke: C.blueL, 'stroke-width': 7, 'stroke-dasharray': '1 16' }), l: len(i, j) }));
    // bridge: Dewi — Bayu — Fajar
    const BR = [[3, 5], [5, 6]];
    const brLines = BR.map(([i, j]) => ({ e: L(i, j, { stroke: '#fff', 'stroke-width': 6 }), l: len(i, j) }));
    // internet arc: Nina → Ibu's card (bottom)
    const ARC0 = [N[7][2], N[7][3]], ARCC = [1120, 1160], ARC1 = [880, 1520];
    const arcD = `M${ARC0[0]} ${ARC0[1]} Q${ARCC[0]} ${ARCC[1]} ${ARC1[0]} ${ARC1[1]}`;
    const arcGhost = S('path', { d: arcD, stroke: 'rgba(127,178,255,.3)', 'stroke-width': 8, fill: 'none', 'stroke-dasharray': '3 26', 'stroke-linecap': 'round' });
    const arc = S('path', { d: arcD, stroke: C.blue, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' });
    const arcLen = arc.getTotalLength();
    arc.setAttribute('stroke-dasharray', `${arcLen} ${arcLen}`);
    const bez = (p) => [(1 - p) ** 2 * ARC0[0] + 2 * (1 - p) * p * ARCC[0] + p * p * ARC1[0], (1 - p) ** 2 * ARC0[1] + 2 * (1 - p) * p * ARCC[1] + p * p * ARC1[1]];
    // SOS ripples from Adi
    const sosR = [0, 1, 2].map(() => S('circle', { cx: N[2][2], cy: N[2][3], r: 50, fill: 'none', stroke: C.red, 'stroke-width': 6 }));

    const mesh = W(`<div style="left:0;top:0;width:0;height:0;overflow:visible"></div>`);
    const NODE_IN = (i) => T.mesh + 0.25 + i * 0.125;
    const nodeEls = N.map(([l, name, x, y], i) => {
      const e = W(`<div style="left:${x - 50}px;top:${y - 50}px;width:100px;height:100px">
        <div class="c" style="position:absolute;inset:0;border-radius:50px;background:${C.node};border:4px solid ${C.line2};display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:800;color:#fff">${l}</div>
        <div class="g" style="position:absolute;left:68px;top:-14px;width:50px;height:50px;border-radius:25px;background:${C.blue};border:4px solid ${C.night};color:#fff;display:flex;align-items:center;justify-content:center;opacity:0"><span class="ic" style="width:26px;height:26px">${I.globe}</span></div>
        <div style="position:absolute;left:-70px;width:240px;top:110px;text-align:center;font-size:26px;font-weight:700;color:${i === 0 ? '#fff' : C.soft}">${name}</div></div>`, mesh);
      show(e, NODE_IN(i), T.score - 0.1, (t) => `scale(${popS(t, NODE_IN(i), 0.4).toFixed(4)})`);
      cue(NODE_IN(i), 'tick');
      return e;
    });
    // badges: bridge on Bayu, SOS on Adi, "ada internet" on Nina
    const badge = (i, html, bg, col, tin, tout, dx = 0) => {
      const e = W(`<div style="left:${N[i][2] - 150 + dx}px;width:300px;top:${N[i][3] - 104}px;display:flex;justify-content:center"><div class="row" style="height:46px;padding:0 16px;border-radius:23px;background:${bg};color:${col};gap:8px;font-size:22px;font-weight:800">${html}</div></div>`, mesh);
      show(e, tin, tout, (t) => `scale(${popS(t, tin, 0.6).toFixed(4)})`);
      cue(tin, 'pop');
      return e;
    };
    badge(5, `${ico('link', 22)}Jembatan`, '#fff', C.ink, T.chips[2] + 0.25, T.hybrid - 0.1);
    badge(2, `${ico('alert', 22)}SOS`, C.red, '#fff', T.sos, T.hybrid - 0.1);
    badge(7, `${ico('globe', 22)}Ada internet`, C.blue, '#fff', T.hybrid + 0.5, T.score - 0.1, -60);
    cue(T.sos, 'alert');

    // feature chips under the mesh
    const chip = (i, icon, html, tin) => {
      const e = W(`<div class="row" style="left:70px;width:940px;top:${1440 + i * 92}px;height:78px;padding:0 26px;gap:18px;border-radius:24px;background:rgba(255,255,255,.07);font-size:29px;font-weight:600;color:#fff">
        <span class="row" style="width:48px;height:48px;border-radius:14px;justify-content:center;background:${C.blue}">${ico(icon, 28, '#fff')}</span><span>${html}</span></div>`);
      show(e, tin, T.hybrid - 0.12, (t) => `translateX(${(-40 * (1 - stepR(t - tin, SP.soft))).toFixed(2)}px)`);
      cue(tin, 'pop'); cue(tin + 0.02, 'swap', { n: 5 + i });
      return e;
    };
    chip(0, 'wifi', '<b>Wi‑Fi Direct</b>: chat, walkie-talkie, telepon', T.chips[0]);
    chip(1, 'bt', '<b>Bluetooth</b>: kabar diteruskan sampai 8 HP', T.chips[1]);
    chip(2, 'link', '<b>HP jembatan</b>: jangkauan makin jauh', T.chips[2]);

    // the travelling message chip (hybrid)
    const msg = W(`<div class="row" style="left:0;top:0;height:60px;padding:0 22px;border-radius:30px;background:#fff;color:${C.ink};font-size:26px;font-weight:700;gap:10px;box-shadow:0 12px 30px rgba(0,0,0,.35)">${ico('lock', 26, C.blue)}Bu, aku aman.</div>`, mesh);
    const MSGW = 250;
    const MSG_IN = T.hybrid + 0.75;
    cue(MSG_IN, 'pop');
    T.hops.forEach((k, i) => cue(k, 'drag', { d: 0.25 }));
    T.hops.forEach((k, i) => cue(k + 0.25, 'tick'));
    cue(T.DROP - 2.0, 'riser', { d: 2.0 });
    cue(T.DROP, 'drop'); cue(T.DROP, 'whoosh', { v: 0.9 });
    cue(T.land, 'slam', { n: 3 });
    const hopPos = (t) => {
      // position of the message along Kamu → Rani → Sari → Nina, each hop starts at T.hops[k]
      let pos = [N[0][2], N[0][3]];
      BH.forEach(([i, j], k) => {
        const p = outQ(lin(t, T.hops[k], T.hops[k] + 0.4));
        if (t >= T.hops[k]) pos = [lerp(N[i][2], N[j][2], p), lerp(N[i][3], N[j][3], p)];
      });
      return pos;
    };
    const flyP = (t) => { const x = lin(t, T.DROP, T.land); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };

    // Ibu's card (receives the message)
    const ibu = W(`<div style="left:90px;width:900px;top:1500px;height:200px;border-radius:40px;background:#fff;box-shadow:0 30px 80px rgba(0,0,0,.4);padding:26px 34px;color:${C.ink}">
        <div class="row" style="gap:18px"><div class="row" style="width:64px;height:64px;border-radius:32px;justify-content:center;background:${C.blueT};color:${C.blue};font-size:28px;font-weight:800">I</div>
        <div><div style="font-size:30px;font-weight:800">Ibu · beda kota</div><div class="row" style="gap:8px;font-size:22px;font-weight:600;color:${C.green}">${ico('globe', 20)}online</div></div>
        <div class="row ibm" style="margin-left:auto;height:60px;padding:0 22px;border-radius:24px 24px 24px 8px;background:${C.grey || '#EEF1F6'};font-size:27px;font-weight:700">Bu, aku aman.</div></div>
        <div class="ibw" style="position:absolute;left:34px;top:122px;font-size:24px;font-weight:600;color:${C.soft}">Belum ada kabar…</div><div class="row ibs" style="gap:10px;margin-top:22px;font-size:24px;font-weight:600;color:${C.muted}">${ico('lock', 24, C.blue)}Disegel. HP perantara &amp; relay tidak bisa membaca.</div></div>`, mesh);
    show(ibu, T.hybrid + 1.0, T.score - 0.12, (t) => `scale(${(popS(t, T.hybrid + 1.0, 0.85) * bump(t, T.land + 0.02, 0.05, 0.09)).toFixed(4)})`);
    const ibm = ibu.querySelector('.ibm'), ibs = ibu.querySelector('.ibs'), ibw = ibu.querySelector('.ibw');
    draws.push((t) => { ibw.style.opacity = (1 - lin(t, T.land - 0.1, T.land + 0.05)).toFixed(3); });
    draws.push((t) => { applyVis(ibm, vis(t, T.land, null), `scale(${popS(t, T.land, 0.6).toFixed(4)})`); applyVis(ibs, vis(t, T.sealed, null)); });
    const viaChip = W(`<div class="row" style="left:0;top:0;height:50px;padding:0 18px;border-radius:25px;background:rgba(22,119,255,.22);color:${C.blueL};gap:10px;font-size:24px;font-weight:800">${ico('bt', 24)}<span class="vt">Bluetooth</span></div>`, mesh);
    const vt = viaChip.querySelector('.vt');

    // ───────────────────────── scoreboard (33.5 – 38)
    const SB_TOP = 560;
    const sbHead = W(`<div class="row" style="left:70px;width:940px;top:${SB_TOP}px;height:90px;font-size:34px;font-weight:800">
        <div style="flex:1"></div><div style="width:200px;text-align:center;color:${C.soft}">WhatsApp</div>
        <div class="row" style="width:220px;justify-content:center;gap:10px;color:#fff">${mark(28, '#fff', C.blue)}Covatom</div></div>`);
    show(sbHead, T.score + 0.25, T.outro - 0.12);
    const ROWS = [['Ada internet', true], ['Tanpa internet', false], ['Tanpa nomor HP', false], ['Titip lewat HP teman yang online', false]];
    const yes = (bg, col) => `<span class="row" style="width:76px;height:76px;border-radius:38px;justify-content:center;background:${bg};color:${col}">${ico('check', 40)}</span>`;
    const no = `<span class="row" style="width:76px;height:76px;border-radius:38px;justify-content:center;background:rgba(255,255,255,.08);color:${C.soft}">${ico('x', 36)}</span>`;
    ROWS.forEach(([lab, waOk], i) => {
      const tin = T.rows[i];
      const e = W(`<div class="row" style="left:70px;width:940px;top:${SB_TOP + 110 + i * 170}px;height:150px;padding:0 0 0 36px;border-radius:32px;background:rgba(255,255,255,.06)">
        <div style="flex:1;white-space:normal;font-size:36px;font-weight:800;line-height:1.15;color:#fff;padding-right:10px">${lab}</div>
        <div class="row" style="width:200px;justify-content:center">${waOk ? yes('rgba(255,255,255,.14)', '#fff') : no}</div>
        <div class="row" style="width:220px;justify-content:center">${yes(C.blue, '#fff')}</div></div>`);
      show(e, tin, T.outro - 0.12, (t) => `translateY(${(30 * (1 - stepR(t - tin, SP.soft))).toFixed(2)}px)`);
      cue(tin, waOk ? 'check' : 'slam', { n: i });
    });
    const sbNote = W(`<div style="left:70px;width:940px;top:${SB_TOP + 110 + 4 * 170 + 20}px;text-align:center;font-size:27px;font-weight:600;color:${C.soft};line-height:1.35">Foto (±60 KB), pesan suara 1 menit &amp; walkie-talkie jarak jauh<br>butuh internet di kedua HP.</div>`);
    show(sbNote, T.rows[3] + 0.75, T.outro - 0.12);

    // ───────────────────────── outro (38 – 42)
    const oLogo = W(`<div style="left:0;width:1080px;top:690px;display:flex;justify-content:center"><img src="${LOGO_C}" style="width:740px;display:block"></div>`);
    const oTag = W(`<div style="left:0;width:1080px;top:905px;text-align:center;font-size:40px;font-weight:700;letter-spacing:.02em;color:${C.muted}">Connecting in Crisis</div>`);
    const oLine = W(`<div style="left:90px;width:900px;top:1050px;text-align:center;font-size:58px;line-height:1.15;font-weight:800;letter-spacing:-0.02em;color:${C.ink}">Pasang sekarang,<br>sebelum sinyal hilang.</div>`);
    const oCta = W(`<div style="left:0;width:1080px;top:1270px;display:flex;justify-content:center"><div class="row" style="height:100px;padding:0 54px;border-radius:50px;background:${C.blue};color:#fff;font-size:44px;font-weight:800;letter-spacing:-0.01em">covatom.com</div></div>`);
    const oSmall = W(`<div style="left:0;width:1080px;top:1400px;text-align:center;font-size:30px;font-weight:600;color:${C.muted}">Gratis · Android &amp; iPhone</div>`);
    show(oLogo, T.outro + 0.25, null, (t) => `scale(${(popS(t, T.outro + 0.25, 0.7) * bump(t, T.outro + 0.27, 0.04)).toFixed(4)})`);
    show(oTag, T.outro + 0.75, null);
    show(oLine, T.outro + 1.25, null);
    show(oCta, T.outro + 1.75, null, (t) => `scale(${(popS(t, T.outro + 1.75, 0.7) * bump(t, T.outro + 2.75, 0.06, 0.06)).toFixed(4)})`);
    show(oSmall, T.outro + 2.0, null);
    cue(T.outro + 0.25, 'slam', { n: 2 }); cue(T.outro + 1.25, 'swap', { n: 1 }); cue(T.outro + 1.75, 'cta'); cue(T.outro + 2.75, 'click');

    // ───────────────────────── frame
    const drawLine = (o, p) => { o.e.setAttribute('stroke-dashoffset', (o.l * (1 - p)).toFixed(1)); };
    wLines.forEach((o) => o.e.setAttribute('stroke-dasharray', `${o.l} ${o.l}`));
    brLines.forEach((o) => o.e.setAttribute('stroke-dasharray', `${o.l} ${o.l}`));

    window.seek = (t) => {
      bgEl.style.background = BG.at(t);
      // light pools: blue on light, deeper on night
      const nightK = clamp(lin(t, T.off, T.off + 0.4) * (1 - lin(t, T.outro, T.outro + 0.6)));
      pool.style.opacity = (0.7 + 0.5 * nightK).toFixed(3);
      pool.style.transform = `translate(${(40 * Math.sin(t * 0.35)).toFixed(1)}px,${(30 * Math.cos(t * 0.3)).toFixed(1)}px)`;
      pool2.style.opacity = (0.6 + 0.6 * nightK).toFixed(3);
      // flicker
      let fo = 0;
      if (t >= FLICK[0][0] && t < FLICK[FLICK.length - 1][0] + 0.2) { for (const [k, v] of FLICK) if (t >= k) fo = v; if (t >= FLICK[FLICK.length - 1][0]) fo = 0; }
      flick.style.opacity = fo.toFixed(3);

      draws.forEach((f) => f(t));

      // phones
      placePhone(t, wa, pw, labWA);
      placePhone(t, cv, pc, labCV);
      const offline = t >= T.off;
      [wa, cv].forEach((ph) => { ph.s1.style.opacity = offline ? 0 : 1; ph.s2.style.opacity = offline ? 1 : 0; });
      setHTML(wa.m1, metaHTML.sent(false)); setHTML(cv.m1, metaHTML.sent(true));
      const tk = t >= T.tick1;
      wa.m1.style.visibility = cv.m1.style.visibility = tk ? 'visible' : 'hidden';
      wa.m1.style.transform = cv.m1.style.transform = `scale(${tk ? bump(t, T.tick1 + 0.02, 0.25, 0.07).toFixed(4) : 1})`;
      // second message
      setHTML(wa.m2, metaHTML.clock);
      setHTML(cv.m2, t >= T.deliv2 ? `<span>09:52</span>${ico('dcheck', 24, '#fff')}` : `<span>09:52</span>${ico('check', 20, '#fff')}`);
      wa.m2.style.transform = `rotate(0deg)`;
      cv.m2.style.transform = `scale(${bump(t, T.deliv2 + 0.02, 0.25, 0.07).toFixed(4)})`;
      // status line under message 2
      const stIn = T.send2 + 0.4;
      const dots = '.'.repeat(1 + (Math.floor((t - stIn) * 2.5) % 3 + 3) % 3);
      setHTML(wa.st, `<span class="row" style="gap:8px;color:${C.muted};justify-content:flex-end">${ico('clock', 22)}Menunggu jaringan${dots}</span>`);
      setHTML(cv.st, t < T.deliv2
        ? `<span class="row" style="gap:8px;color:${C.muted};justify-content:flex-end">${ico('wifi', 22)}Lewat Wi‑Fi Direct${dots}</span>`
        : `<span class="row" style="gap:8px;color:${C.blue};justify-content:flex-end">${ico('dcheck', 24)}Terkirim ke Rani, Adi, Dewi</span>`);
      [wa, cv].forEach((ph) => applyVis(ph.st, vis(t, stIn, null)));
      if (t >= T.deliv2) cv.st.style.transform = `scale(${bump(t, T.deliv2 + 0.02, 0.06, 0.08).toFixed(4)})`;
      // walkie sheet
      const wkp = stepR(t - (WK_IN + 0.1), SP.soft) - stepR(t - WK_OUT, SP.soft);
      cv.wk.style.transform = `translateY(${(260 * (1 - wkp)).toFixed(1)}px)`;
      cv.wk.style.visibility = wkp > 0.002 ? 'visible' : 'hidden';
      const ph = ((t - WK_IN) % 0.5 + 0.5) % 0.5 / 0.5;
      cv.rg.style.transform = `scale(${(1 + 0.45 * ph).toFixed(3)})`;
      cv.rg.style.opacity = (0.35 * (1 - ph)).toFixed(3);
      cv.wt.textContent = `0:0${clamp(Math.floor(t - WK_IN) + 1, 1, 9)}`;

      // mesh layer visibility
      const meshOn = t > T.mesh && t < T.score + 0.2;
      svg.style.visibility = meshOn ? 'visible' : 'hidden';
      const mo = lin(t, T.mesh + 0.2, T.mesh + 0.6) * (1 - lin(t, T.score - 0.1, T.score + 0.15));
      svg.style.opacity = mo.toFixed(3);
      ghost.forEach((g) => g.setAttribute('opacity', 1));
      wLines.forEach((o, i) => drawLine(o, clamp(stepR(t - (T.chips[0] + i * 0.06), { w: 12, z: 1 }))));
      wLines.forEach((o) => o.e.setAttribute('opacity', (1 - 0.6 * lin(t, T.chips[1], T.chips[1] + 0.3)).toFixed(3)));
      // bluetooth hops: lit during chip 1 (as a chain), dim, then lit again hop by hop in the hybrid
      bLines.forEach((o, k) => {
        const a = lin(t, T.chips[1] + k * 0.25, T.chips[1] + k * 0.25 + 0.2) * (1 - 0.65 * lin(t, T.chips[2], T.chips[2] + 0.3));
        const b = t >= T.hops[k] ? lin(t, T.hops[k], T.hops[k] + 0.3) : 0;
        o.e.setAttribute('opacity', Math.max(a, b).toFixed(3));
        o.e.setAttribute('stroke-dashoffset', (-t * 30).toFixed(1));
      });
      brLines.forEach((o, i) => { drawLine(o, clamp(stepR(t - (T.chips[2] + i * 0.25), { w: 12, z: 1 }))); o.e.setAttribute('opacity', (1 - 0.7 * lin(t, T.hybrid, T.hybrid + 0.3)).toFixed(3)); });
      // SOS ripples
      sosR.forEach((c, i) => {
        const x = ((t - T.sos - i * 0.33) % 1.0 + 1.0) % 1.0;
        const on = t >= T.sos + i * 0.33 && t < T.hybrid - 0.1;
        c.setAttribute('r', (50 + 420 * outQ(x)).toFixed(1));
        c.setAttribute('opacity', on ? (0.8 * (1 - x)).toFixed(3) : 0);
      });
      // node rings: SOS red on Adi, message holder blue during hops
      nodeEls.forEach((e, i) => {
        const c = e.querySelector('.c'), g = e.querySelector('.g');
        let bg = C.node, bd = C.line2, s = 1;
        if (i === 2 && t >= T.sos && t < T.hybrid) { bg = C.red; bd = '#fff'; s *= bump(t, T.sos + 0.02, 0.15, 0.08); }
        if (i === 5 && t >= T.chips[2] + 0.25 && t < T.hybrid) { bd = '#fff'; }
        const path = [0, 1, 4, 7];
        const k = path.indexOf(i);
        if (k >= 0 && t >= MSG_IN) {
          const tin = k === 0 ? MSG_IN : T.hops[k - 1] + 0.4;
          const tout = k < 3 ? T.hops[k] + 0.1 : T.score;
          if (t >= tin && t < tout) { bg = C.blue; bd = '#fff'; }
          if (k > 0) s *= bump(t, T.hops[k - 1] + 0.42, 0.12, 0.08);
        }
        if (i === 0 && t < T.mesh + 1.0) bd = '#fff';
        c.style.background = bg; c.style.borderColor = bd; c.style.transform = `scale(${s.toFixed(4)})`;
        if (i === 7) { const f = stepR(t - (T.hybrid + 0.5), SP.pop); g.style.opacity = t > T.hybrid + 0.5 && t < T.score ? clamp(f * 1.5).toFixed(3) : 0; g.style.transform = `scale(${(0.4 + 0.6 * f).toFixed(3)})`; }
      });
      // internet arc
      const ap = t < T.DROP ? 0 : flyP(t);
      arc.setAttribute('stroke-dashoffset', (arcLen * (1 - ap)).toFixed(1));
      arc.setAttribute('opacity', (1 - lin(t, T.score - 0.2, T.score)).toFixed(3));
      arcGhost.setAttribute('opacity', (lin(t, T.hybrid + 0.5, T.hybrid + 1.0) * (1 - lin(t, T.score - 0.2, T.score))).toFixed(3));
      // travelling message
      let mp = hopPos(t);
      if (t >= T.DROP) mp = bez(flyP(t));
      const mvis = lin(t, MSG_IN, MSG_IN + 0.2) * (1 - lin(t, T.land - 0.05, T.land + 0.05));
      msg.style.visibility = mvis > 0.002 ? 'visible' : 'hidden';
      msg.style.opacity = mvis.toFixed(3);
      const mx = clamp(mp[0] - MSGW / 2, 30, 1050 - MSGW);
      msg.style.transform = `translate(${px(mx)},${px(mp[1] - 120)}) scale(${(popS(t, MSG_IN, 0.6) * bump(t, T.DROP, 0.1, 0.08)).toFixed(4)})`;
      // via chip: Bluetooth during hops, Internet on the arc
      const vOn = lin(t, T.hops[0], T.hops[0] + 0.2) * (1 - lin(t, T.land, T.land + 0.15));
      viaChip.style.visibility = vOn > 0.002 ? 'visible' : 'hidden';
      viaChip.style.opacity = vOn.toFixed(3);
      const inet = t >= T.DROP;
      vt.textContent = inet ? 'Internet (Nostr)' : `Bluetooth · lompatan ${Math.min(3, T.hops.filter((k) => t >= k).length)}`;
      viaChip.style.background = inet ? C.blue : 'rgba(22,119,255,.22)';
      viaChip.style.color = inet ? '#fff' : C.blueL;
      const vw = inet ? 280 : 330;
      viaChip.style.transform = `translate(${px(clamp(mp[0] - vw / 2, 30, 1050 - vw))},${px(mp[1] - 190)}) scale(${bump(t, T.DROP, 0.1, 0.08).toFixed(4)})`;
    };
    window.FILM = {
      width: 1080, height: 1920, bpm: 120, duration: T.END,
      sections: { intro: [0, 3.5], build: [T.off, T.mesh], drop: [T.DROP, T.DROP + 2], outro: [T.outro, T.END] },
      cues: cues.sort((a, b) => a.t - b.t),
    };
    window.seek(0);
    window.READY = true;
  } catch (err) {
    window.FILM_ERROR = String(err && err.stack || err);
  }
})();
