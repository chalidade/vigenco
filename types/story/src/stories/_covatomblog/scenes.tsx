// Scene library for the Covatom blog films: one short vertical film per blog post, in English and Indonesian.
// Every scene times its actions as fractions of its own length, so the same picture fits either language's
// narration. Text on screen comes from the language strings in films.ts. Not a story itself (no story.json).
import type { FC } from "react";
import { interpolateColors, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { SceneProps } from "../../lib/Story";
import { rand, tween, wave } from "../../lib/kit";
import { Bars, C, Canvas, Chip, City, Link, Mark, Motes, Node, Person, Phone, Ripples, Sky, Stars, Tower, Txt, W, H } from "./parts";

export type L = Record<string, string>;
const pop = (f: number, t: number, len = 12) => tween(f, t, t + len, 0, 1);
const useT = (frames: number) => (x: number) => Math.round(frames * x);

const PEOPLE = [
  { color: "#e07a5f", skin: "#d9a07a", hair: "#2b1d1a" },
  { color: "#7a9e7e", skin: "#b57a55", hair: "#151018" },
  { color: "#f2cc8f", skin: "#c98d64", hair: "#3a2a20" },
  { color: "#6d83c6", skin: "#e3b18f", hair: "#5a3b2a" },
];

/** A headline at the top that pops in. */
const Head: FC<{ f: number; t: number; text: string; y?: number; size?: number }> = ({ f, t, text, y = 230, size = 76 }) => (
  <Txt x={540} y={y} size={size} opacity={pop(f, t)} stroke>{text}</Txt>
);

// ---------------------------------------------------------------- hooks (the problem)

/** The quake: the city shakes, windows die, the phone loses its signal. */
export const quake = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tShake = T(0.15), tOff = T(0.35), tSig = T(0.5), tLost = T(0.72);
  const shake = tween(f, tShake - 12, tShake, 0, 16) - tween(f, tLost - 20, tLost + 25, 0, 12);
  const bars = Math.round(4 - tween(f, tSig, tLost, 0, 4));
  const lost = pop(f, tLost);
  const zoom = tween(f, 0, frames, 1, 1.08);
  return (
    <Canvas shake={shake}>
      <Sky id="q1" top="#0a0f2a" bottom="#24305e" />
      <Stars opacity={0.6} n={30} />
      <City base={1500} color="#141b3c" lit={(i) => { const off = tOff - 6 + rand(i) * 40; return f < off - 4 ? 1 : f < off ? Math.floor(f / 2) % 2 : 0; }} />
      <rect y={1500} width={W} height={H} fill="#0a0e22" />
      <Motes color="#c9b89a" opacity={tween(f, tShake, tShake + 30, 0, 0.45)} n={36} />
      <g transform={`translate(540 760) scale(${zoom}) translate(-540 -760)`}>
        <Phone id="q" x={540} y={740} s={1.05} glow={lost > 0 ? "redGlow" : "tealGlow"} screen={interpolateColors(lost, [0, 1], ["#16224f", "#1d0f1c"])}>
          <Txt x={30} y={46} size={26} anchor="start">21:47</Txt>
          <Bars x={252} y={46} n={bars} color={bars === 0 ? C.sos : "#fff"} s={1.1} />
          <Txt x={174} y={250} size={108} opacity={1 - lost * 0.6}>21:47</Txt>
          <Txt x={174} y={305} size={30} color="#aab3d6" opacity={1 - lost * 0.6}>{L.day}</Txt>
          <g opacity={lost} transform={`translate(174 470) scale(${0.6 + 0.4 * lost})`}>
            <circle r={78} fill={C.sos} opacity={0.18} />
            <path d="M-38 -38 L38 38 M38 -38 L-38 38" stroke={C.sos} strokeWidth={18} strokeLinecap="round" />
          </g>
          <Txt x={174} y={610} size={34} color={C.sos} opacity={lost}>{L.noSignal}</Txt>
        </Phone>
      </g>
      <rect width={W} height={H} fill="#000" opacity={tween(f, tOff, tOff + 40, 0, 0.25)} />
    </Canvas>
  );
};

/** A dim room: a worried person types a message that never sends. */
export const failed = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tType = T(0.42), tSend = T(0.55), tFail = T(0.75);
  const msg = L.msg;
  const typed = msg.slice(0, Math.floor(tween(f, 8, tType, 0, msg.length)));
  const sent = pop(f, tSend - 4), fail = pop(f, tFail, 10);
  return (
    <Canvas>
      <Sky id="f2" top="#141a38" bottom="#0a0d20" />
      <g transform="translate(70 240)">
        <rect width={300} height={380} rx={10} fill="#0b1030" stroke="#2a3360" strokeWidth={14} />
        <path d="M0 260 h60 v-70 h50 v100 h70 v-130 h60 v80 h60 V380 H0Z" fill="#070a1c" />
        <line x1={150} y1={0} x2={150} y2={380} stroke="#2a3360" strokeWidth={10} />
      </g>
      <g transform={`translate(860 300) rotate(${-14 + wave(f, 2, 60)})`}>
        <rect x={-90} y={-70} width={180} height={140} rx={8} fill="#3b2f2a" />
        <rect x={-76} y={-56} width={152} height={112} fill="#2a3a5a" />
        {[-40, 0, 40].map((x, i) => <circle key={i} cx={x} cy={0} r={18 - i * 2} fill="#e0b080" opacity={0.6} />)}
      </g>
      <rect y={1440} width={W} height={H} fill="#0a0c1a" />
      <Motes color="#a9a4c8" opacity={0.3} n={24} />
      <Person x={250} y={1440} s={1.25} color="#4a6fa5" hair="#1e1426" mood="worried" lift={0.15} glow={fail > 0 ? C.sos : C.cyan} />
      <Phone id="f" x={660} y={720} s={1} rot={4 + wave(f, 0.8, 90)} glow={fail > 0 ? "redGlow" : undefined} screen="#0f1636">
        <rect width={348} height={96} fill="#18224a" />
        <circle cx={46} cy={58} r={24} fill={C.amber} />
        <Txt x={84} y={56} size={28} anchor="start">{L.contact}</Txt>
        <Txt x={84} y={84} size={20} anchor="start" color={C.sos}>{L.noSignalSmall}</Txt>
        <Bars x={286} y={60} n={0} color={C.sos} />
        {typed.length > 0 && (
          <g transform={`translate(0 ${-sent * 230})`}>
            <rect x={328 - 22 - typed.length * 16} y={480} width={22 + typed.length * 16} height={66} rx={22} fill={interpolateColors(fail, [0, 1], [C.teal, "#5b2a3a"])} />
            <Txt x={312} y={523} size={28} anchor="end">{typed}</Txt>
            {sent > 0 && fail === 0 && <Txt x={312} y={578} size={22} anchor="end" color="#9aa3c8">{L.sending}{".".repeat(1 + Math.floor(f / 8) % 3)}</Txt>}
            {fail > 0 && <g opacity={fail}>
              <circle cx={304} cy={572} r={16} fill={C.sos} />
              <Txt x={304} y={581} size={24}>!</Txt>
              <Txt x={278} y={580} size={24} anchor="end" color={C.sos}>{L.failed}</Txt>
            </g>}
          </g>
        )}
        <rect x={0} y={650} width={348} height={78} fill="#18224a" />
        <rect x={20} y={666} width={250} height={46} rx={23} fill="#0f1636" />
        <circle cx={310} cy={689} r={24} fill={C.teal} opacity={0.5} />
      </Phone>
    </Canvas>
  );
};

/** Hikers on a mountain trail at night; the bars drop to zero, then their phones link up. */
export const trail = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tLost = T(0.3), tLink = T(0.6);
  const bars = Math.round(4 - tween(f, T(0.1), tLost, 0, 4));
  const walk = tween(f, 0, frames, 0, 60);
  const hikers = [{ x: 230, y: 1400 }, { x: 540, y: 1340 }, { x: 850, y: 1270 }];
  return (
    <Canvas>
      <Sky id="t1" top="#08102a" bottom="#1d2f63" />
      <Stars opacity={0.8} n={60} maxY={0.4} />
      <circle cx={900} cy={430} r={70} fill="#e8eefa" opacity={0.9} /><circle cx={928} cy={412} r={66} fill="#0a1230" />
      <path d="M0 1100 L180 760 L320 960 L520 640 L700 920 L860 700 L1080 1040 V1920 H0Z" fill="#132152" />
      <path d="M0 1260 L220 1000 L420 1180 L640 940 L860 1160 L1080 980 V1920 H0Z" fill="#0f1a40" />
      <path d={`M-40 1470 Q300 ${1380 - wave(f, 4, 80)} 540 1380 T1120 1250`} stroke="#3a4a80" strokeWidth={10} strokeDasharray="18 18" fill="none" strokeDashoffset={-walk} />
      {[[90, 1500], [990, 1330], [1020, 1420]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 220} l-70 160 h140Z M${x} ${y - 300} l-55 120 h110Z`} fill="#0c2a2e" />
      ))}
      <rect y={1520} width={W} height={H} fill="#0a1230" />
      {[[0, 1], [1, 2]].map(([a, b], i) => (
        <Link key={i} a={[hikers[a].x + 60, hikers[a].y - 250]} b={[hikers[b].x + 60, hikers[b].y - 250]} p={tween(f, tLink + i * 8, tLink + i * 8 + 18, 0, 1)} width={5} spark={(f + i * 20) / 36} />
      ))}
      {hikers.map((h, i) => (
        <g key={i}>
          <rect x={h.x - 92 + (i === 2 ? 0 : 0)} y={h.y - 230} width={56} height={120} rx={18} fill="#6b4a2b" />
          <Person x={h.x} y={h.y} s={0.62} {...PEOPLE[i]} phase={i * 31} lift={tween(f, tLink - 20 + i * 6, tLink + i * 6, 0.2, 0.9)} mood={f > tLink ? "happy" : "calm"} />
        </g>
      ))}
      <g transform="translate(700 220)">
        <rect x={-150} y={-60} width={300} height={90} rx={45} fill="#141d45" stroke={bars === 0 ? C.sos : "#3a4a80"} strokeWidth={4} />
        <Bars x={-110} y={0} n={bars} color={bars === 0 ? C.sos : "#fff"} s={1.3} />
        <Txt x={30} y={6} size={32} color={bars === 0 ? C.sos : "#fff"}>{bars === 0 ? L.noService : "4G"}</Txt>
      </g>
      <Chip x={300} y={220} p={pop(f, tLink + 10)} label={L.chip} color={C.teal} w={420} size={40} dark />
    </Canvas>
  );
};

/** A valley at night: the post in the village and a team across the valley, linked by a LoRa radio on the hill. */
export const valley = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tRadio = T(0.25), tLink = T(0.45), tSos = T(0.7);
  const radio: [number, number] = [540, 560];
  const left: [number, number] = [200, 1240], right: [number, number] = [880, 1180];
  const hop = tween(f, tSos, tSos + 40, 0, 2);
  return (
    <Canvas>
      <Sky id="v1" top="#08102a" bottom="#1b2c5e" />
      <Stars opacity={0.7} n={50} maxY={0.35} />
      <path d="M0 1000 L240 820 L540 600 L840 820 L1080 980 V1920 H0Z" fill="#14204a" />
      <path d="M0 1300 Q270 1120 540 1260 T1080 1220 V1920 H0Z" fill="#0f1a3d" />
      <rect y={1450} width={W} height={H} fill="#0a1230" />
      {[[120, 1290], [250, 1300], [810, 1240], [940, 1250]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 50} y={y - 70} width={100} height={70} fill="#1b2550" />
          <path d={`M${x - 60} ${y - 70} L${x} ${y - 120} L${x + 60} ${y - 70}Z`} fill="#141d3d" />
          <rect x={x - 25} y={y - 50} width={22} height={24} fill="#ffd36b" opacity={0.85} />
        </g>
      ))}
      <rect x={radio[0] - 8} y={radio[1] - 10} width={16} height={130} fill="#5a6488" />
      <g transform={`translate(${radio[0]} ${radio[1]}) scale(${0.5 + 0.5 * pop(f, tRadio - 10, 20)})`}>
        <rect x={-60} y={-40} width={120} height={76} rx={14} fill="#1d2550" stroke={C.amber} strokeWidth={6} />
        <line x1={34} y1={-40} x2={48} y2={-130} stroke={C.amber} strokeWidth={8} strokeLinecap="round" />
        <circle cx={-24} cy={0} r={11} fill={C.amber} opacity={0.6 + wave(f, 0.4, 20)} />
      </g>
      <Ripples x={radio[0]} y={radio[1] - 40} start={tRadio} color={C.amber} max={700} period={60} n={3} width={5} />
      <Link a={left} b={radio} p={tween(f, tLink, tLink + 20, 0, 1)} color={C.amber} width={6} spark={(f) / 40} />
      <Link a={radio} b={right} p={tween(f, tLink + 10, tLink + 30, 0, 1)} color={C.amber} width={6} spark={(f + 20) / 40} />
      <Node x={left[0]} y={left[1] - 60} p={pop(f, 6)} />
      <Node x={right[0]} y={right[1] - 60} p={pop(f, 12)} />
      {f > tSos && hop < 2 && (() => {
        const pts = [right, radio, left], i = Math.floor(hop), t = hop - i, a = pts[i], b = pts[i + 1];
        return <g transform={`translate(${a[0] + (b[0] - a[0]) * t} ${a[1] + (b[1] - a[1]) * t})`}><circle r={36} fill={C.sos} /><Txt x={0} y={9} size={24}>SOS</Txt></g>;
      })()}
      {hop >= 2 && <Ripples x={left[0]} y={left[1] - 60} start={tSos + 40} color={C.sos} max={160} period={30} n={2} width={5} />}
      <Txt x={left[0]} y={left[1] + 70} size={40} opacity={pop(f, 10)} stroke>{L.post}</Txt>
      <Txt x={right[0]} y={right[1] + 70} size={40} opacity={pop(f, 16)} stroke>{L.team}</Txt>
      <Chip x={540} y={240} p={pop(f, tLink + 20)} label={L.km} color={C.amber} w={460} size={44} dark />
    </Canvas>
  );
};

/** A family at home, a checklist being ticked off. */
export const home = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const items = [L.i1, L.i2, L.i3, L.i4];
  return (
    <Canvas>
      <Sky id="h1" top="#0a1234" bottom="#1a2450" />
      <Stars opacity={0.5} n={30} maxY={0.2} />
      <path d="M120 760 L540 430 L960 760Z" fill="#141d3d" />
      <rect x={160} y={760} width={760} height={760} fill="#1d2b5a" />
      <circle cx={540} cy={1180} r={520} fill="url(#warmGlow)" opacity={0.35} />
      <rect x={160} y={1500} width={760} height={20} fill="#141d3d" />
      <rect y={1520} width={W} height={H} fill="#0b1230" />
      {PEOPLE.map((p, i) => (
        <Person key={i} x={300 + i * 160} y={1500} s={i === 2 ? 0.42 : 0.55} {...p} phase={i * 17} mood="happy" lift={tween(f, T(0.15) + i * 6, T(0.25) + i * 6, 0, 0.8)} />
      ))}
      <g transform={`translate(540 ${560 + (1 - pop(f, 4, 18)) * 60})`} opacity={pop(f, 4, 18)}>
        <rect x={-330} y={-170} width={660} height={360} rx={30} fill="#e8eefa" />
        {items.map((t, i) => {
          const p = pop(f, T(0.2 + i * 0.17), 10);
          return <g key={i} transform={`translate(-290 ${-110 + i * 80})`}>
            <rect x={0} y={-24} width={44} height={44} rx={10} fill="none" stroke={C.teal} strokeWidth={6} />
            {p > 0 && <path d={`M8 -2 L18 10 L36 -14`} stroke={C.teal} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={60} strokeDashoffset={60 * (1 - p)} />}
            <Txt x={66} y={12} size={36} anchor="start" color="#101828">{t}</Txt>
          </g>;
        })}
      </g>
      <Head f={f} t={2} text={L.title} y={200} size={70} />
    </Canvas>
  );
};

/** A packed crowd: full bars, but the message is stuck on "sending". */
export const crowd = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tStuck = T(0.25), tLink = T(0.65);
  const hi = [{ x: 220, y: 1560 }, { x: 560, y: 1600 }, { x: 880, y: 1540 }];
  return (
    <Canvas>
      <Sky id="c1" top="#0a1030" bottom="#1d2960" />
      <rect x={300} y={980} width={480} height={50} rx={8} fill="#22306a" />
      <path d="M330 1030 V1300 M750 1030 V1300" stroke="#22306a" strokeWidth={16} />
      {Array.from({ length: 40 }, (_, i) => (
        <g key={i} opacity={0.45}>
          <Person x={rand(i) * 1180 - 50} y={1300 + rand(i + 40) * 240} s={0.35 + rand(i + 80) * 0.15} color={["#40507a", "#55607a", "#2b4c9a", "#7a4fb0"][i % 4]} phase={i * 13} flip={rand(i + 3) < 0.5} />
        </g>
      ))}
      {[[0, 1], [1, 2]].map(([a, b], i) => (
        <Link key={i} a={[hi[a].x + 50, hi[a].y - 200]} b={[hi[b].x + 50, hi[b].y - 200]} p={tween(f, tLink + i * 8, tLink + i * 8 + 16, 0, 1)} width={6} spark={(f + i * 15) / 30} />
      ))}
      {hi.map((h, i) => <Person key={i} x={h.x} y={h.y} s={0.5} {...PEOPLE[i]} phase={i * 21} lift={0.9} mood={f > tLink ? "happy" : "worried"} />)}
      <Phone id="c" x={540} y={520} s={0.6} glow={f > tLink ? "tealGlow" : undefined}>
        <rect width={348} height={96} fill="#18224a" />
        <Txt x={30} y={60} size={30} anchor="start">{L.group}</Txt>
        <Bars x={276} y={60} n={4} color="#fff" />
        <rect x={60} y={300} width={268} height={70} rx={24} fill={f > tLink ? C.teal : "#3a4570"} />
        <Txt x={312} y={346} size={28} anchor="end">{L.msg}</Txt>
        {f > tStuck && f < tLink && <Txt x={312} y={410} size={24} anchor="end" color={C.amber}>{L.sending}{".".repeat(1 + Math.floor(f / 8) % 3)}</Txt>}
        {f >= tLink && <Txt x={312} y={410} size={24} anchor="end" color={C.green}>{L.delivered}</Txt>}
      </Phone>
      <Chip x={540} y={170} p={pop(f, 6)} label={L.full} color={C.amber} w={520} size={40} dark />
    </Canvas>
  );
};

/** Blackout: windows go dark one by one, the battery drains, and the street's announcement still goes round. */
export const blackout = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tDark = T(0.1), tAnn = T(0.55);
  const pct = Math.round(tween(f, 0, T(0.5), 64, 21));
  return (
    <Canvas>
      <Sky id="b1" top="#060a1c" bottom="#121a3c" />
      <Stars opacity={tween(f, tDark, tDark + 60, 0.2, 0.9)} n={60} maxY={0.45} />
      <City base={1500} color="#111833" lit={(i) => (f < tDark + rand(i) * T(0.4) ? 1 : i % 23 === 0 ? 1 : 0)} />
      <rect y={1500} width={W} height={H} fill="#090d1f" />
      {[0, 1, 2].map((i) => <Person key={i} x={330 + i * 210} y={1560} s={0.5} {...PEOPLE[i + 1]} phase={i * 19} lift={0.85} mood="calm" />)}
      <g transform="translate(540 320)">
        <rect x={-120} y={-56} width={210} height={112} rx={20} fill="none" stroke="#fff" strokeWidth={8} />
        <rect x={98} y={-24} width={18} height={48} rx={6} fill="#fff" />
        <rect x={-106} y={-42} width={182 * pct / 100} height={84} rx={10} fill={pct < 30 ? C.sos : C.amber} />
        <Txt x={-15} y={22} size={58}>{`${pct}%`}</Txt>
      </g>
      <g opacity={pop(f, tAnn, 16)} transform={`translate(540 ${760 + (1 - pop(f, tAnn, 16)) * 80})`}>
        <rect x={-430} y={-120} width={860} height={240} rx={34} fill="#fbf2dc" />
        <Txt x={-390} y={-50} size={30} anchor="start" color="#b7791f">{L.annLabel}</Txt>
        <Txt x={-390} y={10} size={44} anchor="start" color="#101828">{L.ann1}</Txt>
        <Txt x={-390} y={66} size={44} anchor="start" color="#101828">{L.ann2}</Txt>
      </g>
      <Chip x={540} y={1060} p={pop(f, tAnn + 20)} label={L.chip} color={C.teal} w={560} size={40} dark />
    </Canvas>
  );
};

// ---------------------------------------------------------------- how Covatom helps

const NODES: [number, number][] = [
  [180, 700], [420, 640], [700, 690], [920, 760], [280, 920], [560, 900], [820, 980],
  [150, 1150], [420, 1130], [680, 1180], [920, 1240], [300, 1350], [560, 1360],
];
const LINKS: [number, number][] = [];
NODES.forEach((a, i) => {
  const near = NODES.map((b, j) => ({ j, d: Math.hypot(a[0] - b[0], a[1] - b[1]) })).filter((x) => x.j > i).sort((x, y) => x.d - y.d).slice(0, 2);
  near.forEach((n) => { if (n.d < 330) LINKS.push([i, n.j]); });
});

/** Phone-to-phone mesh over a neighbourhood, the tower crossed out. */
export const mesh = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tCon = T(0.1), tNear = T(0.35), c1 = T(0.55), c2 = T(0.68), c3 = T(0.8);
  const z = tween(f, 0, frames, 1, 1.06);
  return (
    <Canvas>
      <rect width={W} height={H} fill="#0a1029" />
      <g transform={`translate(540 1000) scale(${z}) translate(-540 -1000)`}>
        {Array.from({ length: 6 }, (_, r) => Array.from({ length: 5 }, (_, c) => (
          <rect key={`${r}-${c}`} x={40 + c * 210 + rand(r * 5 + c) * 30} y={560 + r * 150 + rand(r + c * 7) * 30} width={120 + rand(r * 3 + c) * 40} height={90} rx={12} fill="#141d45" stroke="#1d2a5c" strokeWidth={4} />
        )))}
        {LINKS.map(([i, j], k) => <Link key={k} a={NODES[i]} b={NODES[j]} p={tween(f, tCon + k * 3, tCon + k * 3 + 18, 0, 1)} spark={(f + k * 17) / 40} width={5} />)}
        {NODES.map(([x, y], i) => <Node key={i} x={x} y={y} p={pop(f, 4 + i * 3, 14)} phase={i * 9} />)}
        <circle cx={NODES[5][0]} cy={NODES[5][1]} r={tween(f, tNear - 10, tNear + 20, 0, 420)} fill="none" stroke={C.teal} strokeWidth={4} opacity={1 - tween(f, tNear, tNear + 30, 0, 1)} />
      </g>
      <rect width={W} height={500} fill="#0a1029" opacity={0.85} />
      <Chip x={330} y={190} p={pop(f, c1 - 6)} label={L.c1} color={C.teal} w={460} dark />
      <Chip x={330} y={300} p={pop(f, c2 - 6)} label={L.c2} color={C.cyan} w={420} dark />
      <Chip x={330} y={410} p={pop(f, c3 - 6)} label={L.c3} color={C.sos} w={420} />
      <Tower x={860} y={290} s={0.95} cross={tween(f, c3 - 4, c3 + 12, 0, 1)} />
    </Canvas>
  );
};

/** Three radio layers: Wi-Fi Direct, Bluetooth relay, LoRa. */
export const layers = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tWifi = T(0.05), tBt = T(0.33), tSos = T(0.45), tLora = T(0.66), tKm = T(0.85);
  const cx = 470, cy = 1020;
  const wifi = pop(f, tWifi, 18), bt = pop(f, tBt, 18), lora = pop(f, tLora, 24);
  const chain: [number, number][] = [[cx, cy], [cx + 190, cy + 120], [cx + 380, cy + 40], [cx + 470, cy - 160]];
  const hop = tween(f, tSos, tSos + 50, 0, 3);
  const loraR = tween(f, tLora, tKm, 300, 620);
  return (
    <Canvas>
      <Sky id="l5" top="#08102a" bottom="#0d1b40" />
      <Stars opacity={0.4} n={25} />
      <g opacity={lora}>
        <circle cx={cx} cy={cy} r={loraR} fill={C.amber} opacity={0.07} />
        <circle cx={cx} cy={cy} r={loraR} fill="none" stroke={C.amber} strokeWidth={6} strokeDasharray="22 16" />
        <Ripples x={cx + 180} y={cy - 210} start={tLora} color={C.amber} max={560} period={50} n={3} width={5} />
        <g transform={`translate(${cx + 180} ${cy - 210}) scale(${0.6 + 0.4 * lora})`}>
          <rect x={-55} y={-35} width={110} height={70} rx={14} fill="#2b2a3a" stroke={C.amber} strokeWidth={5} />
          <line x1={30} y1={-35} x2={44} y2={-120} stroke={C.amber} strokeWidth={8} strokeLinecap="round" />
          <circle cx={-22} cy={0} r={10} fill={C.amber} opacity={0.6 + wave(f, 0.4, 20)} />
        </g>
      </g>
      <g opacity={0.35 + 0.65 * wifi * (1 - 0.4 * bt)}>
        <circle cx={cx} cy={cy} r={240 * wifi} fill={C.cyan} opacity={0.13} />
        <circle cx={cx} cy={cy} r={240 * wifi} fill="none" stroke={C.cyan} strokeWidth={6} />
        {[[cx - 150, cy - 110], [cx - 160, cy + 120], [cx + 30, cy - 180]].map((n, i) => (
          <g key={i}>
            <Link a={[cx, cy]} b={n as [number, number]} p={tween(f, tWifi + 4 + i * 5, tWifi + 20 + i * 5, 0, 1)} color={C.cyan} spark={(f + i * 13) / 30} />
            <Node x={n[0]} y={n[1]} p={pop(f, tWifi + i * 5)} color={C.cyan} phase={i * 7} />
          </g>
        ))}
      </g>
      <g opacity={bt}>
        {chain.slice(1).map((n, i) => (
          <g key={i}>
            <Link a={chain[i]} b={n} p={tween(f, tBt + i * 8, tBt + i * 8 + 14, 0, 1)} color={C.violet} width={5} />
            <Node x={n[0]} y={n[1]} p={pop(f, tBt + i * 8 + 8)} color={C.violet} phase={i * 5} />
          </g>
        ))}
        {f > tSos && hop < 3 && (() => {
          const i = Math.floor(hop), t = hop - i, a = chain[i], b = chain[i + 1];
          return <g transform={`translate(${a[0] + (b[0] - a[0]) * t} ${a[1] + (b[1] - a[1]) * t})`}><circle r={34} fill={C.sos} /><Txt x={0} y={9} size={24}>SOS</Txt></g>;
        })()}
      </g>
      <Node x={cx} y={cy} p={1} />
      {[
        { p: wifi, c: C.cyan, t: "Wi-Fi Direct", s: L.wifi },
        { p: bt, c: C.violet, t: "Bluetooth", s: L.bt },
        { p: lora, c: C.amber, t: "LoRa", s: L.lora },
      ].map((l, i) => (
        <g key={i} opacity={l.p} transform={`translate(${80 + (1 - l.p) * -40} ${170 + i * 130})`}>
          <circle cx={26} cy={-14} r={22} fill={l.c} />
          <Txt x={70} y={4} size={56} anchor="start" stroke>{l.t}</Txt>
          <Txt x={70} y={52} size={32} anchor="start" color="#b8c2e6">{l.s}</Txt>
        </g>
      ))}
    </Canvas>
  );
};

const RING: { x: number; y: number; color: string; skin: string; hair: string; flip?: boolean }[] = [
  { x: 175, y: 800, ...PEOPLE[0] }, { x: 905, y: 800, ...PEOPLE[1], flip: true },
  { x: 220, y: 1380, ...PEOPLE[2] }, { x: 860, y: 1380, ...PEOPLE[3], flip: true },
];

/** Tap "Invite": the phones around join one group. */
export const group = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tTap = T(0.15), tHp = T(0.3), tGrp = T(0.55), tA = T(0.72), tB = T(0.84);
  const press = f >= tTap && f < tTap + 6 ? 0.92 : 1;
  const fx = tween(f, 0, tTap, 760, 600), fy = tween(f, 0, tTap, 1300, 1000);
  const cx = 540, cy = 860;
  const hand = RING.map((r, i) => [r.x + (i % 2 ? -60 : 60), r.y - 260] as [number, number]);
  return (
    <Canvas>
      <Sky id="g6" top="#0b1433" bottom="#10284a" />
      <Motes color={C.teal} opacity={0.25} n={24} />
      {[[0, 1], [1, 3], [3, 2], [2, 0]].map(([a, b], i) => (
        <Link key={i} a={hand[a]} b={hand[b]} p={tween(f, tGrp - 6 + i * 4, tGrp + 12 + i * 4, 0, 1)} width={5} spark={(f + i * 11) / 36} />
      ))}
      {hand.map((h, i) => <Link key={i} a={[cx, cy]} b={h} p={tween(f, tHp + i * 6, tHp + i * 6 + 16, 0, 1)} color={C.cyan} width={4} spark={(f + i * 9) / 28} />)}
      {RING.map((r, i) => (
        <Person key={i} x={r.x} y={r.y} s={0.72} color={r.color} skin={r.skin} hair={r.hair} flip={r.flip} phase={i * 23}
          mood={f > tGrp ? "happy" : "calm"} lift={tween(f, tHp - 6 + i * 6, tHp + 8 + i * 6, 0, 1)} />
      ))}
      <Ripples x={cx} y={cy + 120} start={tTap} color={C.teal} max={300} period={40} n={2} width={5} />
      <Phone id="g" x={cx} y={cy} s={0.72}>
        <Txt x={174} y={80} size={34}>{L.title}</Txt>
        <g transform={`translate(174 480) scale(${press})`} opacity={1 - pop(f, tTap + 10)}>
          <rect x={-130} y={-50} width={260} height={100} rx={50} fill={C.teal} />
          <Txt x={0} y={18} size={50} color={C.ink}>{L.invite}</Txt>
        </g>
        {RING.map((r, i) => {
          const p = pop(f, tHp + i * 6 + 10);
          return <g key={i} opacity={p} transform={`translate(${30 + (1 - p) * 40} ${150 + i * 110})`}>
            <rect width={288} height={90} rx={20} fill="#16214a" />
            <circle cx={48} cy={45} r={28} fill={r.color} />
            <rect x={92} y={30} width={110 + i * 15} height={14} rx={7} fill="#8a96c6" />
            <rect x={92} y={54} width={70} height={12} rx={6} fill="#4c5a8a" />
            <circle cx={256} cy={45} r={12} fill={C.green} />
          </g>;
        })}
        <Txt x={174} y={640} size={30} color={C.teal} opacity={pop(f, tGrp)}>{L.connected}</Txt>
      </Phone>
      {f < tTap + 20 && <g transform={`translate(${fx} ${fy})`} opacity={1 - pop(f, tTap + 8)}>
        <rect x={-30} y={0} width={60} height={200} rx={30} fill="#d9a07a" />
        <ellipse cx={0} cy={10} rx={18} ry={12} fill="#f0c8a8" />
      </g>}
      <Chip x={290} y={250} p={pop(f, tA - 8)} label={L.a} color={C.teal} w={400} dark />
      <Chip x={790} y={250} p={pop(f, tB - 6)} label={L.b} color={C.cyan} w={400} dark />
    </Canvas>
  );
};

/** One-tap SOS: distance, direction, battery. */
export const sos = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tSos = T(0.15), tAll = T(0.35), tJar = T(0.5), tArah = T(0.62), tBat = T(0.75);
  const press = f >= tSos - 4 && f < tSos + 4 ? 0.88 : 1;
  const card = tween(f, tAll - 10, tAll + 10, 0, 1);
  const needle = tween(f, tArah, tArah + 25, -120, 38) + wave(f, 3, 30) * pop(f, tArah + 25);
  return (
    <Canvas>
      <Sky id="s7" top={interpolateColors(pop(f, tSos, 20), [0, 1], ["#0b1433", "#2a0d22"])} bottom="#0b1433" />
      <Ripples x={540} y={520} start={tSos} color={C.sos} max={640} period={40} n={3} width={8} />
      <g transform={`translate(540 520) scale(${press * (1 + wave(f, 0.03, 30))})`}>
        <circle r={210} fill="url(#redGlow)" opacity={0.5 + pop(f, tSos) * 0.5} />
        <circle r={160} fill="#b3172b" /><circle r={145} fill={C.sos} />
        <Txt x={0} y={36} size={104}>SOS</Txt>
      </g>
      <Txt x={540} y={210} size={44} color="#ffd1d6" opacity={1 - pop(f, tSos)}>{L.press}</Txt>
      <g opacity={card} transform={`translate(0 ${(1 - card) * 200})`}>
        <rect x={90} y={830} width={900} height={540} rx={44} fill="#151c3d" stroke={C.sos} strokeWidth={5} />
        <circle cx={160} cy={905} r={26} fill={C.sos} opacity={0.6 + wave(f, 0.4, 16)} />
        <Txt x={205} y={922} size={44} anchor="start">{L.received}</Txt>
        <g opacity={pop(f, tJar - 4)} transform="translate(250 1130)">
          <rect x={-130} y={-140} width={260} height={290} rx={30} fill="#1e2752" />
          <Txt x={0} y={10} size={84} color={C.amber}>{Math.round(tween(f, tJar - 4, tJar + 20, 0, 120))}</Txt>
          <Txt x={0} y={60} size={40} color={C.amber}>{L.meters}</Txt>
          <Txt x={0} y={120} size={30} color="#9aa3c8">{L.distance}</Txt>
        </g>
        <g opacity={pop(f, tArah - 4)} transform="translate(540 1130)">
          <rect x={-130} y={-140} width={260} height={290} rx={30} fill="#1e2752" />
          <circle cy={-10} r={90} fill="none" stroke="#3a4680" strokeWidth={6} />
          <Txt x={0} y={-74} size={24} color="#9aa3c8">{L.north}</Txt>
          <g transform={`translate(0 -10) rotate(${needle})`}><path d="M0 -76 L20 10 L0 0 L-20 10Z" fill={C.teal} /></g>
          <Txt x={0} y={120} size={30} color="#9aa3c8">{L.direction}</Txt>
        </g>
        <g opacity={pop(f, tBat - 4)} transform="translate(830 1130)">
          <rect x={-130} y={-140} width={260} height={290} rx={30} fill="#1e2752" />
          <rect x={-70} y={-70} width={130} height={70} rx={12} fill="none" stroke="#fff" strokeWidth={6} />
          <rect x={62} y={-48} width={12} height={26} rx={4} fill="#fff" />
          <rect x={-62} y={-62} width={114 * 0.34 * pop(f, tBat, 20)} height={54} rx={6} fill={C.amber} />
          <Txt x={0} y={70} size={56} color={C.amber}>34%</Txt>
          <Txt x={0} y={120} size={30} color="#9aa3c8">{L.battery}</Txt>
        </g>
      </g>
      <rect width={W} height={H} fill={C.sos} opacity={f >= tSos && f < tSos + 4 ? 0.15 : 0} />
      <Motes color={C.sos} opacity={0.3 * pop(f, tSos)} n={20} />
    </Canvas>
  );
};

/** Roll call, then the offline map with a compass. */
export const rollcall = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tAbs = T(0.08), tKom = T(0.6), tOff = T(0.82);
  const sw = tween(f, tKom - 8, tKom + 12, 0, 1);
  const needle = wave(f, 25, 70) + tween(f, tKom, tKom + 40, -180, 0);
  const roll = [
    { name: L.n1, st: L.safe, c: C.green }, { name: L.n2, st: L.safe, c: C.green },
    { name: L.n3, st: L.hurt, c: C.amber }, { name: L.n4, st: L.noAnswer, c: C.grey },
  ];
  return (
    <Canvas>
      <Sky id="r8" top="#0a1534" bottom="#0e2a3e" />
      <Stars opacity={0.35} n={20} />
      <Motes color={C.green} opacity={0.2} n={18} />
      <Txt x={540} y={250} size={84} opacity={pop(f, tAbs - 6) * (1 - sw)} stroke>{L.title1}</Txt>
      <Txt x={540} y={250} size={72} opacity={sw} stroke>{L.title2}</Txt>
      <Chip x={540} y={1340} p={pop(f, tOff - 6)} label="Offline" color={C.teal} w={300} dark />
      <Phone id="a" x={540} y={790} s={1} glow="tealGlow">
        <g transform={`translate(${-sw * 348} 0)`}>
          <rect width={348} height={110} fill="#16214a" />
          <Txt x={30} y={72} size={36} anchor="start">{L.title1}</Txt>
          <g transform={`translate(270 56) scale(${f >= tAbs && f < tAbs + 5 ? 0.9 : 1})`}>
            <circle r={34} fill={C.teal} /><path d="M-14 0 L-4 12 L16 -12" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
          </g>
          {roll.map((r, i) => {
            const p = pop(f, T(0.2 + i * 0.09));
            return <g key={i} transform={`translate(18 ${140 + i * 130})`}>
              <rect width={312} height={110} rx={22} fill="#131c40" stroke={p > 0 ? r.c : "#222c55"} strokeWidth={3} />
              <circle cx={50} cy={55} r={30} fill={PEOPLE[i].color} />
              <Txt x={96} y={52} size={32} anchor="start">{r.name}</Txt>
              <g opacity={p} transform={`translate(96 ${80 + (1 - p) * 10})`}>
                <circle cx={8} cy={-8} r={8} fill={r.c} />
                <Txt x={24} y={0} size={26} anchor="start" color={r.c}>{r.st}</Txt>
              </g>
            </g>;
          })}
        </g>
        <g transform={`translate(${(1 - sw) * 348} 0)`}>
          <rect width={348} height={728} fill="#14233a" />
          {[[0, 180, 348, 230], [0, 420, 348, 380], [120, 0, 90, 728], [250, 0, 300, 728], [0, 600, 348, 640]].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2a3d5e" strokeWidth={i % 2 ? 18 : 26} />
          ))}
          <path d="M0 300 Q120 260 200 330 T348 300 V360 Q260 400 180 380 T0 360Z" fill="#1d4a6a" />
          {[[60, 120, C.green], [300, 520, C.green], [190, 640, C.amber]].map(([x, y, c], i) => (
            <g key={i} transform={`translate(${x} ${(y as number) - pop(f, tKom + 10 + i * 6) * 10})`} opacity={pop(f, tKom + 10 + i * 6)}>
              <path d="M0 0 C-22 -26 -22 -50 0 -50 C22 -50 22 -26 0 0Z" fill={c as string} />
              <circle cy={-34} r={7} fill="#14233a" />
            </g>
          ))}
          <circle cx={174} cy={460} r={26 + wave(f, 8, 30)} fill={C.cyan} opacity={0.3} />
          <circle cx={174} cy={460} r={14} fill={C.teal} stroke="#fff" strokeWidth={4} />
          <g transform="translate(276 84)">
            <circle r={52} fill="#0e1830" stroke="#fff" strokeOpacity={0.4} strokeWidth={4} />
            <Txt x={0} y={-24} size={20} color="#9aa3c8">{L.north}</Txt>
            <g transform={`rotate(${needle})`}>
              <path d="M0 -40 L11 0 L-11 0Z" fill={C.sos} /><path d="M0 40 L11 0 L-11 0Z" fill="#dfe5ff" />
            </g>
          </g>
        </g>
      </Phone>
    </Canvas>
  );
};

const WEB: [number, number][] = [[130, 1040], [330, 930], [520, 1010], [730, 900], [940, 1010], [240, 1180], [620, 1160], [860, 1190]];
const WEBL: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 2], [2, 6], [6, 3], [6, 7], [7, 4], [1, 5]];

/** Dawn over a connected neighbourhood, then the end card. */
export const finale = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const { fps } = useVideoConfig();
  const tCov = T(0.45), tTag = T(0.6);
  const dawn = tween(f, 0, T(0.5), 0, 1);
  const mark = spring({ frame: f - tCov + 8, fps, config: { damping: 13 } });
  const card = pop(f, tCov - 10, 20);
  return (
    <Canvas>
      <Sky id="z9" top={interpolateColors(dawn, [0, 1], ["#0c1436", "#2a3a78"])} bottom={interpolateColors(dawn, [0, 1], ["#2b2f5e", "#ffb37a"])} />
      <circle cx={540} cy={1330 - dawn * 120} r={260} fill="url(#warmGlow)" opacity={0.4 + dawn * 0.6} />
      <Stars opacity={1 - dawn} n={30} />
      <City base={1320} color={interpolateColors(dawn, [0, 1], ["#141b3c", "#3a2f5e"])} win="#ffd9a0" lit={(i) => (rand(i + 9) < 0.15 + dawn * 0.5 ? 1 : 0)} />
      <rect y={1320} width={W} height={H} fill="#1b1838" />
      {WEBL.map(([a, b], k) => <Link key={k} a={WEB[a]} b={WEB[b]} p={tween(f, 10 + k * 6, 30 + k * 6, 0, 1)} spark={(f + k * 13) / 40} width={5} />)}
      {WEB.map(([x, y], i) => <Node key={i} x={x} y={y} p={pop(f, 4 + i * 5)} phase={i * 7} />)}
      <Person x={400} y={1320} s={0.75} {...PEOPLE[0]} mood="happy" lift={tween(f, 20, 50, 0, 0.8)} />
      <Person x={680} y={1320} s={0.75} {...PEOPLE[3]} mood="happy" flip phase={30} lift={tween(f, T(0.3), T(0.4), 0, 0.8)} />
      <defs>
        <linearGradient id="z9fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081030" stopOpacity="0.95" />
          <stop offset="0.8" stopColor="#081030" stopOpacity="0.8" />
          <stop offset="1" stopColor="#081030" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={W} height={1000} fill="url(#z9fade)" opacity={card} />
      <Mark x={540} y={330} s={0.95} p={Math.max(0, mark)} />
      <Txt x={540} y={600} size={140} opacity={card} stroke>Covatom</Txt>
      <Txt x={540} y={680} size={56} color={C.teal} opacity={pop(f, tTag - 4)} stroke>Connecting in Crisis</Txt>
      <Txt x={540} y={760} size={34} color="#e8ecff" opacity={pop(f, tTag + 12)} stroke>{L.line}</Txt>
      <Chip x={540} y={850} p={pop(f, tTag + 22)} label="covatom.com" color={C.teal} w={380} size={40} dark />
    </Canvas>
  );
};

// ---------------------------------------------------------------- the far path (internet, through Nostr relays)

const RELAYS: [number, number][] = [[230, 720], [540, 560], [850, 720]];

/** A relay: a small box in the sky with blinking lights. */
const Relay: FC<{ x: number; y: number; p: number; f: number; i: number; hot?: boolean }> = ({ x, y, p, f, i, hot }) => (
  <g transform={`translate(${x} ${y}) scale(${0.5 + 0.5 * p})`} opacity={p}>
    <circle r={110} fill="url(#tealGlow)" opacity={hot ? 0.5 : 0.2} />
    <rect x={-70} y={-44} width={140} height={88} rx={18} fill="#1a2350" stroke={hot ? C.teal : "#3a4a80"} strokeWidth={5} />
    {[0, 1, 2].map((k) => <circle key={k} cx={-38 + k * 26} cy={-12} r={7} fill={k === (Math.floor(f / 10) + i) % 3 ? C.green : "#3a4a80"} />)}
    <rect x={-44} y={12} width={88} height={10} rx={5} fill="#3a4a80" />
  </g>
);

/** What travels: a sealed letter, an SOS, or a voice clip. */
const Packet: FC<{ kind: string; f: number }> = ({ kind, f }) => {
  if (kind === "sos") return <g><circle r={44} fill={C.sos} /><Txt x={0} y={11} size={30}>SOS</Txt></g>;
  if (kind === "voice") return (
    <g>
      <rect x={-64} y={-36} width={128} height={72} rx={36} fill={C.teal} />
      {[0, 1, 2, 3, 4].map((k) => { const h = 14 + Math.abs(wave(f, 22, 18, k * 5)); return <rect key={k} x={-42 + k * 19} y={-h / 2} width={10} height={h} rx={5} fill={C.ink} />; })}
    </g>
  );
  return (
    <g>
      <rect x={-56} y={-38} width={112} height={76} rx={10} fill={C.cream} />
      <path d="M-56 -34 L0 8 L56 -34" stroke="#b9b3a0" strokeWidth={6} fill="none" />
      <g transform="translate(34 24)">
        <circle r={24} fill={C.teal} />
        <rect x={-11} y={-4} width={22} height={18} rx={4} fill="#fff" />
        <path d="M-7 -4 V-10 A7 7 0 0 1 7 -10 V-4" stroke="#fff" strokeWidth={4} fill="none" />
      </g>
    </g>
  );
};

/** Two people in two cities; a sealed packet goes up to the relays and down to the other phone. L.kind: msg, sos or voice. */
export const far = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const kind = L.kind || "msg";
  const tRel = T(0.08), tUp = T(0.25), tTop = T(0.45), tDown = T(0.5), tIn = T(0.7), tEnd = T(0.76);
  const pA: [number, number] = [300, 1420], pB: [number, number] = [780, 1420], top = RELAYS[1];
  const up = tween(f, tUp, tTop, 0, 1), down = tween(f, tDown, tIn, 0, 1);
  const pos: [number, number] = f < tDown
    ? [pA[0] + (top[0] - pA[0]) * up, pA[1] + (top[1] - pA[1]) * up]
    : [top[0] + (pB[0] - top[0]) * down, top[1] + (pB[1] - top[1]) * down];
  const red = kind === "sos";
  return (
    <Canvas>
      <Sky id="fa1" top="#070d26" bottom="#1b2b5e" />
      <Stars opacity={0.8} n={60} maxY={0.5} />
      {[[0, 1], [1, 2], [0, 2]].map(([a, b], k) => (
        <Link key={k} a={RELAYS[a]} b={RELAYS[b]} p={tween(f, tRel + k * 6, tRel + k * 6 + 20, 0, 1)} color="#3a4a80" width={4} spark={(f + k * 20) / 50} />
      ))}
      {RELAYS.map(([x, y], i) => <Relay key={i} x={x} y={y} p={pop(f, tRel + i * 5, 16)} f={f} i={i} hot={i === 1 && f > tUp && f < tIn + 10} />)}
      {/* home: low houses on the left */}
      {[[70, 1330, 150], [230, 1360, 120], [380, 1340, 110]].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={180} fill="#18244a" />
          <path d={`M${x - 14} ${y} L${x + w / 2} ${y - 70} L${x + w + 14} ${y}Z`} fill="#121c3c" />
          <rect x={x + w / 2 - 18} y={y + 50} width={36} height={40} fill="#ffd36b" opacity={0.85} />
        </g>
      ))}
      {/* the other city: towers on the right */}
      {[[600, 1100, 110], [720, 980, 130], [860, 1060, 100], [970, 1160, 110]].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={1520 - y} fill="#16204a" />
          {Array.from({ length: 6 }, (_, r) => [0, 1].map((c) => (
            <rect key={`${r}-${c}`} x={x + 20 + c * (w / 2 - 6)} y={y + 30 + r * 60} width={22} height={30} fill="#ffd36b" opacity={rand(i * 40 + r * 2 + c) < 0.45 ? 0.8 : 0.12} />
          )))}
        </g>
      ))}
      <rect y={1520} width={W} height={H} fill="#0a1230" />
      <Link a={pA} b={top} p={tween(f, tUp - 16, tUp, 0, 1)} color={red ? C.sos : C.teal} width={5} />
      <Link a={top} b={pB} p={tween(f, tDown - 10, tDown + 6, 0, 1)} color={red ? C.sos : C.teal} width={5} />
      {f >= tUp && f < tIn && <g transform={`translate(${pos[0]} ${pos[1]})`}><Packet kind={kind} f={f} /></g>}
      {f >= tIn && <Ripples x={pB[0]} y={pB[1]} start={tIn} color={red ? C.sos : C.teal} max={200} period={36} n={2} width={6} />}
      <Person x={230} y={1600} s={0.72} {...PEOPLE[0]} lift={tween(f, 0, tUp - 10, 0.3, 1)} glow={red ? C.sos : C.teal} mood={red ? "worried" : "calm"} />
      <Person x={850} y={1600} s={0.72} {...PEOPLE[3]} flip phase={20} lift={tween(f, tIn - 10, tIn + 10, 0.2, 1)} mood={f > tIn ? (red ? "worried" : "happy") : "calm"} glow={f > tIn && red ? C.sos : C.teal} />
      <Txt x={230} y={1700} size={40} opacity={pop(f, 6)} stroke>{L.cityA}</Txt>
      <Txt x={850} y={1700} size={40} opacity={pop(f, 10)} stroke>{L.cityB}</Txt>
      {red && (() => {
        const p = pop(f, tEnd, 16);
        return <g opacity={p} transform={`translate(540 ${960 + (1 - p) * 60})`}>
          <rect x={-300} y={-70} width={600} height={140} rx={30} fill="#f4f6ff" />
          <g transform="translate(-230 22)"><path d="M0 0 C-30 -34 -30 -66 0 -66 C30 -66 30 -34 0 0Z" fill={C.sos} /><circle cy={-44} r={10} fill="#fff" /></g>
          <Txt x={-170} y={-8} size={38} anchor="start" color="#101828">{L.mapTitle}</Txt>
          <Txt x={-170} y={40} size={30} anchor="start" color="#3a62c8">{L.mapLink}</Txt>
        </g>;
      })()}
      <Chip x={540} y={200} p={pop(f, tRel + 6)} label={L.farTop} color={C.teal} w={460} size={42} dark />
      <Chip x={540} y={320} p={pop(f, tEnd + 8)} label={L.farEnd} color={red ? C.sos : C.cyan} w={460} size={38} dark={!red} />
    </Canvas>
  );
};

/** Making a contact: an @username instead of a phone number, then a QR to scan. */
export const username = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tType = T(0.08), tStrike = T(0.42), tQr = T(0.6);
  const handle = L.handle || "rina";
  const typed = handle.slice(0, Math.floor(tween(f, tType, T(0.3), 0, handle.length)));
  const strike = tween(f, tStrike, tStrike + 14, 0, 1), qr = pop(f, tQr, 16);
  return (
    <Canvas>
      <Sky id="un1" top="#0b1433" bottom="#18285a" />
      <Motes color={C.teal} opacity={0.25} n={22} />
      <Phone id="un" x={540} y={1060} s={1.15} glow="tealGlow">
        <Txt x={30} y={80} size={34} anchor="start">{L.unTitle}</Txt>
        <Txt x={30} y={150} size={20} anchor="start" color="#8a96c6">USERNAME</Txt>
        <rect x={24} y={166} width={300} height={66} rx={16} fill="#16214a" stroke={C.teal} strokeWidth={3} />
        <Txt x={44} y={211} size={32} anchor="start" color="#8a96c6">@</Txt>
        <Txt x={74} y={211} size={32} anchor="start">{typed}{f < T(0.32) && Math.floor(f / 10) % 2 ? "|" : ""}</Txt>
        <g opacity={0.9}>
          <rect x={24} y={262} width={300} height={66} rx={16} fill="#121a3a" />
          <Txt x={44} y={306} size={28} anchor="start" color="#6b77a6">+62 812 •••• ••••</Txt>
          <line x1={34} y1={296} x2={34 + 280 * strike} y2={296} stroke={C.sos} strokeWidth={7} strokeLinecap="round" />
        </g>
        <g opacity={qr} transform={`translate(174 ${520 + (1 - qr) * 30})`}>
          <rect x={-110} y={-110} width={220} height={220} rx={18} fill="#fff" />
          {Array.from({ length: 81 }, (_, k) => {
            const r = Math.floor(k / 9), c = k % 9;
            const corner = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
            return (corner || rand(k + 3) < 0.5) && <rect key={k} x={-90 + c * 20} y={-90 + r * 20} width={19} height={19} fill={C.ink} />;
          })}
        </g>
        <Txt x={174} y={680} size={24} color="#9aa3c8" opacity={qr}>{L.qr}</Txt>
      </Phone>
      <Chip x={540} y={190} p={pop(f, tStrike + 6)} label={L.noPhone} color={C.teal} w={460} size={42} dark />
      <Chip x={540} y={310} p={pop(f, tQr + 4)} label={L.noEmail} color={C.cyan} w={420} size={40} dark />
    </Canvas>
  );
};

/** Ticks on a far message: sent, delivered, read; then read receipts are switched off. */
export const ticks = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tDel = T(0.18), tRead = T(0.36), tToggle = T(0.55), tOff = T(0.64), tNext = T(0.74);
  const off = tween(f, tOff, tOff + 10, 0, 1);
  const bubble = (y: number, text: string, status: string, color: string, p: number) => {
    const w = Math.min(300, 40 + text.length * 15);
    return <g opacity={p} transform={`translate(0 ${(1 - p) * 30})`}>
      <rect x={328 - w} y={y} width={w} height={64} rx={22} fill={C.teal} />
      <Txt x={308} y={y + 42} size={26} anchor="end" color={C.ink}>{text}</Txt>
      <Txt x={316} y={y + 96} size={24} anchor="end" color={color}>{status}</Txt>
    </g>;
  };
  const s1 = f < tDel ? `✓ ${L.sentW}` : f < tRead ? `✓✓ ${L.deliveredW}` : `✓✓ ${L.readW}`;
  const c1 = f < tRead ? "#9aa3c8" : C.cyan;
  return (
    <Canvas>
      <Sky id="tk1" top="#0b1433" bottom="#152452" />
      <Motes color={C.cyan} opacity={0.2} n={20} />
      <Phone id="tk" x={540} y={1080} s={1.15}>
        <rect width={348} height={96} fill="#18224a" />
        <circle cx={46} cy={58} r={24} fill={C.amber} />
        <Txt x={84} y={66} size={28} anchor="start">{L.contact}</Txt>
        {bubble(160, L.msg, s1, c1, pop(f, 4, 10))}
        {bubble(330, L.msg3, `✓✓ ${L.deliveredW}`, "#9aa3c8", pop(f, tNext, 10))}
        <g opacity={pop(f, tToggle, 12)} transform="translate(0 560)">
          <rect x={16} y={0} width={316} height={80} rx={20} fill="#16214a" />
          <Txt x={36} y={50} size={24} anchor="start">{L.rrLabel}</Txt>
          <rect x={250} y={22} width={66} height={36} rx={18} fill={off > 0.5 ? "#3a4570" : C.teal} />
          <circle cx={268 + 30 * (1 - off)} cy={40} r={14} fill="#fff" />
        </g>
      </Phone>
      <Chip x={540} y={200} p={pop(f, 8)} label={L.ticksTop} color={C.teal} w={460} size={42} dark />
      <Chip x={540} y={320} p={pop(f, tNext + 6)} label={L.ticksEnd} color={C.cyan} w={460} size={36} dark />
    </Canvas>
  );
};

/** A shelter: most phones have no internet, one does, and it carries everyone's short texts out to the relays. */
export const bridge = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tNet = T(0.12), tBt = T(0.3), tOut = T(0.62), tEnd = T(0.75);
  const ppl = [{ x: 140, y: 1560 }, { x: 340, y: 1600 }, { x: 560, y: 1570 }, { x: 870, y: 1590 }];
  const heads = ppl.map((p) => [p.x + 40, p.y - 300] as [number, number]);
  const br = heads[3], sky: [number, number] = [880, 420];
  const out = tween(f, tOut, tOut + 30, 0, 1);
  return (
    <Canvas>
      <Sky id="br1" top="#070d26" bottom="#162452" />
      <Stars opacity={0.6} n={40} maxY={0.25} />
      <Relay x={sky[0]} y={sky[1]} p={pop(f, tOut - 16, 16)} f={f} i={0} hot={f > tOut} />
      <path d="M40 760 L540 520 L1040 760 V1520 H40Z" fill="#141d42" stroke="#22306a" strokeWidth={10} />
      <circle cx={540} cy={1200} r={520} fill="url(#warmGlow)" opacity={0.18} />
      <rect y={1520} width={W} height={H} fill="#0a1230" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Link a={heads[i]} b={i === 2 ? br : heads[i + 1]} p={tween(f, tBt + i * 8, tBt + i * 8 + 16, 0, 1)} color={C.violet} width={5} spark={(f + i * 14) / 30} />
          {f > tBt + 16 + i * 10 && f < tOut && (() => {
            const t = ((f - tBt - 16 - i * 10) % 40) / 40, a = heads[i], b = br;
            return <rect x={a[0] + (b[0] - a[0]) * t - 22} y={a[1] + (b[1] - a[1]) * t - 14} width={44} height={28} rx={10} fill="#fff" opacity={0.9} />;
          })()}
        </g>
      ))}
      <Link a={br} b={sky} p={tween(f, tOut - 6, tOut + 10, 0, 1)} color={C.teal} width={6} />
      {f > tOut && out < 1 && <g transform={`translate(${br[0] + (sky[0] - br[0]) * out} ${br[1] + (sky[1] - br[1]) * out}) scale(0.8)`}><Packet kind="msg" f={f} /></g>}
      {ppl.map((p, i) => (
        <Person key={i} x={p.x} y={p.y} s={0.58} {...PEOPLE[i]} flip={i === 3} phase={i * 17} lift={0.9}
          glow={i === 3 ? C.amber : C.violet} mood={f > tEnd ? "happy" : "calm"} />
      ))}
      <g opacity={pop(f, tNet)} transform={`translate(${br[0]} ${br[1] - 130})`}>
        <circle r={46} fill={C.amber} opacity={0.25} />
        <circle r={34} fill="none" stroke={C.amber} strokeWidth={6} />
        <ellipse rx={14} ry={34} fill="none" stroke={C.amber} strokeWidth={5} />
        <line x1={-34} y1={0} x2={34} y2={0} stroke={C.amber} strokeWidth={5} />
      </g>
      <Chip x={420} y={200} p={pop(f, tNet + 6)} label={L.br1} color={C.amber} w={560} size={40} dark />
      <Chip x={420} y={320} p={pop(f, tEnd)} label={L.br2} color={C.teal} w={560} size={40} dark />
    </Canvas>
  );
};

/** Two ways to talk: over the air to someone nearby, instantly; over the internet to someone far, a moment later. */
export const walkie = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tAir = T(0.1), tNet = T(0.45), tUp = T(0.52), tDown = T(0.66), tHeard = T(0.8);
  const relay: [number, number] = [540, 1380], a: [number, number] = [250, 1650], b: [number, number] = [830, 1650];
  const up = tween(f, tUp, tDown, 0, 1), down = tween(f, tDown, tHeard, 0, 1);
  const pos: [number, number] = f < tDown ? [a[0] + (relay[0] - a[0]) * up, a[1] + (relay[1] - a[1]) * up] : [relay[0] + (b[0] - relay[0]) * down, relay[1] + (b[1] - relay[1]) * down];
  return (
    <Canvas>
      <Sky id="wk1" top="#0a1234" bottom="#16255a" />
      <Stars opacity={0.5} n={30} maxY={0.2} />
      {/* top: over the air */}
      <Chip x={540} y={130} p={pop(f, tAir - 4)} label={L.wkAir} color={C.cyan} w={480} size={42} dark />
      <Txt x={540} y={240} size={34} color="#c8d2f4" opacity={pop(f, tAir + 6)} stroke>{L.wkAirSub}</Txt>
      <Ripples x={420} y={620} start={tAir + 6} color={C.cyan} max={180} period={30} n={3} width={6} />
      <Ripples x={680} y={620} start={tAir + 14} color={C.cyan} max={120} period={30} n={2} width={4} />
      <Person x={360} y={900} s={0.6} {...PEOPLE[1]} lift={1} glow={C.cyan} mood="happy" />
      <Person x={740} y={900} s={0.6} {...PEOPLE[2]} flip phase={15} lift={0.6} glow={C.cyan} mood="happy" />
      <rect x={0} y={958} width={W} height={6} fill="#2a3870" />
      {/* bottom: over the internet */}
      <g opacity={pop(f, tNet - 10, 16)}>
        <Chip x={540} y={1060} p={pop(f, tNet - 4)} label={L.wkNet} color={C.teal} w={480} size={42} dark />
        <Txt x={540} y={1170} size={34} color="#c8d2f4" opacity={pop(f, tNet + 6)} stroke>{L.wkNetSub}</Txt>
        <Relay x={relay[0]} y={relay[1]} p={pop(f, tNet)} f={f} i={1} hot={f > tUp && f < tHeard} />
        <Link a={a} b={relay} p={tween(f, tUp - 10, tUp, 0, 1)} color={C.teal} width={4} />
        <Link a={relay} b={b} p={tween(f, tDown - 6, tDown + 4, 0, 1)} color={C.teal} width={4} />
        {f >= tUp && f < tHeard && <g transform={`translate(${pos[0]} ${pos[1]}) scale(0.8)`}><Packet kind="voice" f={f} /></g>}
        {f >= tHeard && <Ripples x={b[0]} y={b[1]} start={tHeard} color={C.teal} max={140} period={30} n={2} width={5} />}
      </g>
      <Person x={200} y={1810} s={0.5} {...PEOPLE[0]} lift={tween(f, tNet, tUp, 0.2, 1)} />
      <Person x={880} y={1810} s={0.5} {...PEOPLE[3]} flip phase={30} lift={0.5} mood={f > tHeard ? "happy" : "calm"} />
    </Canvas>
  );
};

// ---------------------------------------------------------------- added for the December weather and outdoor posts

/** Rain at night, the water climbs up the houses and the tower goes dark; two rooftops keep talking. */
export const flood = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tRise = T(0.05), tDark = T(0.35), tLink = T(0.62);
  const level = tween(f, tRise, T(0.55), 1640, 1230);
  const roofs = [{ x: 250, y: 1080 }, { x: 800, y: 1020 }];
  return (
    <Canvas>
      <Sky id="fl1" top="#060b20" bottom="#18234c" />
      <Stars opacity={0.25} n={20} maxY={0.2} />
      {Array.from({ length: 70 }, (_, i) => {
        const x = rand(i) * 1180, y = ((rand(i + 70) * H + f * 38) % (H + 200)) - 100;
        return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 52} stroke="#c9d6ff" strokeWidth={3} opacity={0.3} />;
      })}
      <Tower x={980} y={1240} s={0.8} cross={tween(f, tDark, tDark + 14, 0, 1)} />
      {roofs.map((r, i) => (
        <g key={i}>
          <rect x={r.x - 190} y={r.y} width={380} height={700} fill="#1b2550" />
          <path d={`M${r.x - 220} ${r.y} L${r.x} ${r.y - 170} L${r.x + 220} ${r.y}Z`} fill="#141d3d" />
          <rect x={r.x - 120} y={r.y + 70} width={80} height={90} fill="#ffd36b" opacity={f < tDark + i * 8 ? 0.85 : 0.08} />
          <rect x={r.x + 40} y={r.y + 70} width={80} height={90} fill="#ffd36b" opacity={f < tDark + 12 + i * 8 ? 0.85 : 0.08} />
        </g>
      ))}
      <rect y={level} width={W} height={H} fill="#24406e" opacity={0.92} />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${i * 130 + wave(f, 20, 50, i * 9)} ${level + 30 + (i % 3) * 40} q30 -12 60 0`} stroke="#9cc2ff" strokeWidth={5} fill="none" opacity={0.4} />
      ))}
      <rect y={level} width={W} height={6} fill="#9cc2ff" opacity={0.5} />
      <Link a={[roofs[0].x + 40, roofs[0].y - 300]} b={[roofs[1].x - 20, roofs[1].y - 300]} p={tween(f, tLink, tLink + 20, 0, 1)} width={6} spark={f / 36} />
      <Person x={roofs[0].x} y={roofs[0].y - 90} s={0.5} {...PEOPLE[0]} lift={tween(f, tLink - 20, tLink, 0.2, 0.9)} mood={f > tLink ? "happy" : "worried"} />
      <Person x={roofs[1].x} y={roofs[1].y - 90} s={0.5} {...PEOPLE[3]} flip lift={tween(f, tLink - 14, tLink + 6, 0.2, 0.9)} mood={f > tLink ? "happy" : "worried"} />
      <Head f={f} t={4} text={L.floodHead} y={230} size={72} />
      <Chip x={540} y={360} p={pop(f, tLink + 16)} label={L.chip} color={C.teal} w={460} size={40} dark />
    </Canvas>
  );
};

/** A phone downloads the map around it while online, then the bars go and the map still opens, with friends on it. */
export const offmap = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tDl = T(0.1), tDone = T(0.4), tOff = T(0.52), tPins = T(0.68);
  const pct = Math.round(tween(f, tDl, tDone, 0, 100));
  const bars = Math.round(4 - tween(f, tOff, tOff + 20, 0, 4));
  const shown = pop(f, tDone, 16);
  return (
    <Canvas>
      <Sky id="om1" top="#08102a" bottom="#16264f" />
      <Stars opacity={0.5} n={30} maxY={0.3} />
      <Head f={f} t={2} text={L.mapHead} y={220} size={70} />
      <Phone id="om" x={540} y={1000} s={1.05} glow="tealGlow" screen="#14233a">
        <rect width={348} height={96} fill="#18224a" />
        <Txt x={30} y={60} size={28} anchor="start">{L.omTitle}</Txt>
        <Bars x={276} y={60} n={bars} color={bars === 0 ? C.sos : "#fff"} />
        <g opacity={0.25 + 0.75 * shown}>
          {[[0, 180, 348, 230], [0, 420, 348, 380], [120, 96, 90, 728], [250, 96, 300, 728], [0, 600, 348, 640]].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2a3d5e" strokeWidth={i % 2 ? 18 : 26} />
          ))}
          <path d="M0 300 Q120 260 200 330 T348 300 V360 Q260 400 180 380 T0 360Z" fill="#1d4a6a" />
        </g>
        {f < tDone + 10 && <g opacity={1 - shown}>
          <rect x={44} y={560} width={260} height={110} rx={24} fill="#0f1636" stroke={C.teal} strokeWidth={3} />
          <Txt x={174} y={604} size={24}>{L.mapDl}</Txt>
          <rect x={70} y={626} width={208} height={18} rx={9} fill="#26305a" />
          <rect x={70} y={626} width={208 * pct / 100} height={18} rx={9} fill={C.teal} />
        </g>}
        {[[60, 220, C.green], [290, 520, C.green], [190, 660, C.amber]].map(([x, y, c], i) => (
          <g key={i} transform={`translate(${x} ${(y as number) - pop(f, tPins + i * 6) * 10})`} opacity={pop(f, tPins + i * 6)}>
            <path d="M0 0 C-22 -26 -22 -50 0 -50 C22 -50 22 -26 0 0Z" fill={c as string} />
            <circle cy={-34} r={7} fill="#14233a" />
          </g>
        ))}
        <circle cx={174} cy={460} r={26 + wave(f, 8, 30)} fill={C.cyan} opacity={0.3 * shown} />
        <circle cx={174} cy={460} r={14} fill={C.teal} stroke="#fff" strokeWidth={4} opacity={shown} />
      </Phone>
      {f < tPins + 6 && <Chip x={540} y={340} p={pop(f, tOff + 10)} label={L.noSignal} color={C.sos} w={420} size={40} />}
      <Chip x={540} y={340} p={pop(f, tPins + 6)} label="Offline ✓" color={C.teal} w={320} size={40} dark />
    </Canvas>
  );
};

// ---------------------------------------------------------------- added for the travel and battery posts (week of 29 Dec)

/** A snowy slope at dusk: skiers spread down the mountain, the bars drop, their phones link up. */
export const snow = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tLost = T(0.3), tLink = T(0.58);
  const bars = Math.round(4 - tween(f, T(0.08), tLost, 0, 4));
  const skiers = [{ x: 260, y: 980 }, { x: 600, y: 1160 }, { x: 860, y: 1340 }];
  return (
    <Canvas>
      <Sky id="sn1" top="#0b1433" bottom="#2a3b72" />
      <Stars opacity={0.6} n={40} maxY={0.3} />
      <path d="M0 900 L260 560 L470 760 L700 480 L1080 860 V1920 H0Z" fill="#33467e" />
      <path d="M200 640 L260 560 L330 650 Z M640 560 L700 480 L770 570 Z" fill="#e8eefa" opacity={0.9} />
      <path d="M0 980 Q540 820 1080 1060 V1920 H0Z" fill="#c9d6f2" />
      <path d="M0 1240 Q600 1100 1080 1380 V1920 H0Z" fill="#dfe7f8" />
      {Array.from({ length: 50 }, (_, i) => {
        const x = (rand(i) * 1180 + wave(f, 20, 90, i * 7)) % 1100, y = ((rand(i + 50) * H + f * 6) % (H + 100)) - 50;
        return <circle key={i} cx={x} cy={y} r={3 + rand(i + 9) * 4} fill="#fff" opacity={0.55} />;
      })}
      {[[120, 1150], [980, 1260], [1010, 1350]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 200} l-60 150 h120Z M${x} ${y - 270} l-48 110 h96Z`} fill="#1d3a46" />
      ))}
      {[[0, 1], [1, 2]].map(([a, b], i) => (
        <Link key={i} a={[skiers[a].x, skiers[a].y - 240]} b={[skiers[b].x, skiers[b].y - 240]} p={tween(f, tLink + i * 8, tLink + i * 8 + 18, 0, 1)} width={6} spark={(f + i * 20) / 36} />
      ))}
      {skiers.map((h, i) => (
        <g key={i}>
          <line x1={h.x - 90} y1={h.y + 6} x2={h.x + 90} y2={h.y + 26} stroke="#2b3566" strokeWidth={10} strokeLinecap="round" />
          <Person x={h.x} y={h.y} s={0.55} {...PEOPLE[i]} phase={i * 23} lift={tween(f, tLink - 20 + i * 6, tLink + i * 6, 0.2, 0.9)} mood={f > tLink ? "happy" : "worried"} />
        </g>
      ))}
      <defs><linearGradient id="snFoot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1433" stopOpacity={0} /><stop offset="0.35" stopColor="#0b1433" stopOpacity={0.85} /><stop offset="1" stopColor="#0b1433" stopOpacity={1} /></linearGradient></defs>
      <rect y={1400} width={W} height={H - 1400} fill="url(#snFoot)" />
      <g transform="translate(700 220)">
        <rect x={-150} y={-60} width={300} height={90} rx={45} fill="#141d45" stroke={bars === 0 ? C.sos : "#3a4a80"} strokeWidth={4} />
        <Bars x={-110} y={0} n={bars} color={bars === 0 ? C.sos : "#fff"} s={1.3} />
        <Txt x={30} y={6} size={32} color={bars === 0 ? C.sos : "#fff"}>{bars === 0 ? L.noService : "4G"}</Txt>
      </g>
      <Chip x={300} y={220} p={pop(f, tLink + 10)} label={L.chip} color={C.teal} w={420} size={40} dark />
    </Canvas>
  );
};

/** A ferry at night far from shore: the coast's towers fade behind, the passengers' phones link across the deck. */
export const sea = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tFade = T(0.12), tLost = T(0.38), tLink = T(0.6);
  const bars = Math.round(4 - tween(f, tFade, tLost, 0, 4));
  const shore = tween(f, 0, T(0.5), 0, 260);
  const bob = wave(f, 8, 70);
  const pax: [number, number][] = [[330, 1150], [560, 1150], [790, 1150]];
  return (
    <Canvas>
      <Sky id="se1" top="#060b22" bottom="#1a2a5c" />
      <Stars opacity={0.8} n={70} maxY={0.42} />
      <circle cx={220} cy={360} r={60} fill="#e8eefa" opacity={0.85} />
      <g transform={`translate(${-shore} 0)`} opacity={1 - tween(f, tFade, tLost, 0, 0.8)}>
        <path d="M-40 1010 L60 960 L180 990 L300 950 L380 1010Z" fill="#141d3d" />
        <Tower x={180} y={980} s={0.5} cross={tween(f, tLost - 10, tLost, 0, 1)} />
      </g>
      <rect y={1010} width={W} height={H} fill="#10204a" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${(i * 97 + f * 2) % 1180 - 50} ${1060 + (i % 4) * 90} q30 -12 60 0`} stroke="#5f7fc0" strokeWidth={4} fill="none" opacity={0.4} />
      ))}
      <g transform={`translate(0 ${bob})`}>
        <path d="M150 1200 H930 L860 1330 H220Z" fill="#e8eefa" />
        <rect x={200} y={1170} width={680} height={30} fill="#c9d6f2" />
        <rect x={260} y={1000} width={560} height={170} rx={12} fill="#d6def2" />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={290 + i * 88} y={1030} width={56} height={44} rx={8} fill="#ffd36b" opacity={0.75} />)}
        <rect x={600} y={900} width={60} height={100} fill="#c0463a" />
        <rect x={200} y={1250} width={680} height={14} fill="#c0463a" />
        {[[0, 1], [1, 2]].map(([a, b], i) => (
          <Link key={i} a={[pax[a][0], pax[a][1] - 260]} b={[pax[b][0], pax[b][1] - 260]} p={tween(f, tLink + i * 8, tLink + i * 8 + 18, 0, 1)} width={6} spark={(f + i * 20) / 36} />
        ))}
      </g>
      <g transform={`translate(0 ${bob})`}>
        {pax.map(([x, y], i) => (
          <Person key={i} x={x} y={y - 160} s={0.42} {...PEOPLE[i + 1]} phase={i * 17} lift={tween(f, tLink - 20 + i * 6, tLink + i * 6, 0.2, 0.9)} mood={f > tLink ? "happy" : "calm"} />
        ))}
      </g>
      <g transform="translate(700 220)">
        <rect x={-150} y={-60} width={300} height={90} rx={45} fill="#141d45" stroke={bars === 0 ? C.sos : "#3a4a80"} strokeWidth={4} />
        <Bars x={-110} y={0} n={bars} color={bars === 0 ? C.sos : "#fff"} s={1.3} />
        <Txt x={30} y={6} size={32} color={bars === 0 ? C.sos : "#fff"}>{bars === 0 ? L.noService : "4G"}</Txt>
      </g>
      <Chip x={300} y={220} p={pop(f, tLink + 10)} label={L.chip} color={C.teal} w={420} size={40} dark />
      <Txt x={540} y={1640} size={46} opacity={pop(f, tLink + 20)} stroke>{L.seaLine}</Txt>
    </Canvas>
  );
};

/** One battery stretched over three days: switches flip on, the drain line flattens, SOS still works. */
export const battery = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const toggles = [L.bt1, L.bt2, L.bt3];
  const tOn = [T(0.15), T(0.3), T(0.45)], tLine = T(0.55);
  const pct = Math.round(80 - tween(f, 0, tOn[0], 0, 8) - tween(f, tOn[0], frames, 0, 4));
  const gx = 160, gw = 760, gy = 1460, gh = 260;
  const fast = `M${gx} ${gy} L${gx + gw * 0.4} ${gy + gh}`;
  const slow = `M${gx} ${gy} L${gx + gw} ${gy + gh * 0.85}`;
  return (
    <Canvas>
      <Sky id="bt1" top="#0a1234" bottom="#16255a" />
      <Stars opacity={0.5} n={30} maxY={0.2} />
      <Head f={f} t={2} text={L.btHead} y={200} size={68} />
      <g transform="translate(540 400)">
        <rect x={-170} y={-80} width={300} height={160} rx={26} fill="none" stroke="#fff" strokeWidth={10} />
        <rect x={136} y={-34} width={24} height={68} rx={8} fill="#fff" />
        <rect x={-152} y={-62} width={264 * pct / 100} height={124} rx={14} fill={C.green} />
        <Txt x={-20} y={26} size={72}>{`${pct}%`}</Txt>
      </g>
      {toggles.map((t, i) => {
        const p = pop(f, tOn[i], 10);
        return <g key={i} transform={`translate(160 ${660 + i * 150})`} opacity={pop(f, tOn[i] - 14, 12)}>
          <rect x={0} y={-56} width={760} height={112} rx={28} fill="#e8eefa" />
          <Txt x={40} y={14} size={40} anchor="start" color="#101828">{t}</Txt>
          <rect x={590} y={-30} width={120} height={60} rx={30} fill={interpolateColors(p, [0, 1], ["#9aa5c8", C.teal])} />
          <circle cx={620 + 60 * p} cy={0} r={24} fill="#fff" />
        </g>;
      })}
      <g opacity={pop(f, tLine - 10, 14)}>
        <line x1={gx} y1={gy + gh} x2={gx + gw} y2={gy + gh} stroke="#3a4a80" strokeWidth={4} />
        {[L.d1, L.d2, L.d3].map((d, i) => <Txt key={i} x={gx + gw * (i + 0.5) / 3} y={gy + gh + 60} size={34} color="#c8d2f4">{d}</Txt>)}
        <path d={fast} stroke={C.sos} strokeWidth={8} fill="none" opacity={0.5} strokeDasharray="20 16" />
        <path d={slow} stroke={C.green} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - tween(f, tLine, tLine + 40, 0, 1))} />
      </g>
    </Canvas>
  );
};

// ---------------------------------------------------------------- added for the hazard and community posts (week of 5 Jan)

/** A natural hazard at night (L.hz: "tsunami", "wildfire" or "volcano"): the danger grows, people move away, their phones link up. */
export const hazard = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const kind = L.hz || "tsunami";
  const tGo = T(0.2), tLink = T(0.6);
  const walk = tween(f, tGo, T(0.85), 0, 1);
  const flick = (i: number) => 0.8 + 0.2 * Math.sin((f + i * 13) / 4);
  // three walkers along a path: up a hill (tsunami) or along a road (fire, volcano)
  const path = kind === "tsunami"
    ? [[520, 1540, 640, 1240], [640, 1240, 760, 980], [760, 980, 880, 730]].map(([x, y, x2, y2]) => [x + walk * (x2 - x), y + walk * (y2 - y)])
    : [[230, 1370], [470, 1390], [700, 1370]].map(([x, y]) => [x + walk * 160, y]);
  return (
    <Canvas>
      <Sky id={`hz${kind}`} top={kind === "tsunami" ? "#060b22" : "#140a14"} bottom={kind === "tsunami" ? "#1a2a5c" : "#3a1a14"} />
      <Stars opacity={0.5} n={40} maxY={0.3} />
      {kind === "tsunami" && <g>
        <rect y={1180} width={W} height={H} fill="#10204a" />
        <rect y={1180} width={W} height={H} fill="#4a4658" opacity={tween(f, T(0.05), T(0.3), 0, 0.9)} />
        <path d={`M-20 ${1180 - tween(f, T(0.4), T(0.9), 0, 90)} q140 -40 280 0 t280 0 t280 0 t280 0 V1260 H-20Z`} fill="#24406e" opacity={tween(f, T(0.4), T(0.5), 0, 0.9)} />
        <g transform="translate(0 -260)">
        <path d="M300 2200 L380 1920 Q620 1500 800 1000 Q900 780 1080 740 V2200Z" fill="#121d40" />
        <path d="M400 2100 L460 1920 Q640 1560 760 1240 Q860 980 990 820" stroke="#2b3a6e" strokeWidth={30} fill="none" strokeLinecap="round" />
        <g transform="translate(990 820)">
          <circle cy={-90} r={110} fill="url(#tealGlow)" opacity={0.6} />
          <rect x={-4} y={-170} width={8} height={170} fill="#e8eefa" />
          <path d="M4 -170 L90 -145 L4 -120Z" fill={C.teal} />
          <Txt x={0} y={-200} size={44}>20 m</Txt>
        </g>
        </g>
      </g>}
      {kind === "wildfire" && <g>
        <circle cx={540} cy={900} r={700} fill="url(#warmGlow)" opacity={0.5} />
        <path d="M0 1120 L260 900 L520 1000 L760 860 L1080 980 V1400 H0Z" fill="#1a1020" />
        <Tower x={760} y={700} s={0.7} cross={tween(f, T(0.3), T(0.4), 0, 1)} />
        {Array.from({ length: 16 }, (_, i) => {
          const x = 40 + i * 68, base = 1100 - (i > 6 ? 90 : 20) + rand(i) * 60, h = (80 + rand(i + 3) * 140) * flick(i) * tween(f, 0, T(0.3), 0.5, 1.2);
          return <g key={i}>
            <path d={`M${x - 30} ${base} C${x - 44} ${base - h * 0.45} ${x - 6} ${base - h * 0.55} ${x + 2} ${base - h} C${x + 10} ${base - h * 0.6} ${x + 44} ${base - h * 0.45} ${x + 30} ${base} Z`} fill={["#ff8a3d", "#ffc670", "#e5552b"][i % 3]} opacity={0.9} />
            <path d={`M${x - 12} ${base} C${x - 18} ${base - h * 0.3} ${x} ${base - h * 0.35} ${x + 2} ${base - h * 0.55} C${x + 6} ${base - h * 0.35} ${x + 18} ${base - h * 0.3} ${x + 12} ${base} Z`} fill="#ffe2a8" opacity={0.85} />
          </g>;
        })}
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(rand(i) * 1100 + f * 2) % 1100} cy={1100 - ((rand(i + 40) * 700 + f * 4) % 800)} r={3} fill="#ffc670" opacity={0.6} />)}
        <rect y={1150} width={W} height={H} fill="#0c1530" />
        <rect y={1330} width={W} height={100} fill="#151c33" />
      </g>}
      {kind === "volcano" && <g>
        {Array.from({ length: 12 }, (_, i) => {
          const g = tween(f, T(0.05), T(0.6), 0.3, 1);
          return <circle key={i} cx={540 + (rand(i) - 0.4) * 420 * g} cy={560 - i * 30 * g - rand(i + 5) * 80} r={(90 + rand(i + 9) * 90) * g} fill="#4a4f66" opacity={0.6} />;
        })}
        <path d="M60 1300 L470 640 Q540 610 610 640 L1020 1300Z" fill="#161c38" />
        <circle cx={540} cy={640} r={200} fill="url(#warmGlow)" opacity={flick(1)} />
        <path d="M470 640 Q540 610 610 640 L590 665 Q540 645 490 665Z" fill="#ff8a3d" />
        {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={rand(i) * 1080} cy={(rand(i + 60) * 1300 + f * 3) % 1300} r={2.5} fill="#aab0c4" opacity={0.4} />)}
        <rect y={1300} width={W} height={H} fill="#0c1530" />
        {[[60, 1300, 180, 140], [820, 1300, 200, 160]].map(([x, y, w, h], i) => (
          <g key={i}><rect x={x} y={y - h} width={w} height={h} fill="#1b2550" /><path d={`M${x - 14} ${y - h} L${x + w / 2} ${y - h - 80} L${x + w + 14} ${y - h}Z`} fill="#141d3d" />
            <rect x={x + 40} y={y - h + 40} width={50} height={50} fill="#ffd36b" opacity={0.85} /></g>
        ))}
        <rect y={1330} width={W} height={100} fill="#151c33" />
      </g>}
      {[[0, 1], [1, 2]].map(([a, b], i) => (
        <Link key={i} a={[path[a][0], path[a][1] - 240]} b={[path[b][0], path[b][1] - 240]} p={tween(f, tLink + i * 8, tLink + i * 8 + 18, 0, 1)} width={6} spark={(f + i * 20) / 36} />
      ))}
      {path.map(([x, y], i) => (
        <Person key={i} x={x} y={y} s={0.55} {...PEOPLE[i]} phase={i * 19} lift={tween(f, tLink - 20 + i * 6, tLink + i * 6, 0.2, 0.9)} mood={f > tLink ? "happy" : "worried"} />
      ))}
      <Head f={f} t={4} text={L.hzHead} y={230} size={68} />
      <Chip x={540} y={360} p={pop(f, tLink + 16)} label={L.chip} color={C.teal} w={460} size={40} dark />
    </Canvas>
  );
};
