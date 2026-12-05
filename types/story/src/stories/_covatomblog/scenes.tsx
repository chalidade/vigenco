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
