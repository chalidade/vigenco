// Scenes made for the Covatom segment films (covatom.com/guides, "For you"): the stories the blog films did
// not have yet (a toddler lost in a market, a school trip to the beach, a grandmother alone in a flood), plus
// the cards every segment film shares: "remember these three things" and the closing card.
// Same drawing kit and palette as the blog films, so the two can be cut together in one film.
// Every scene times its actions as fractions of its own length, so the same picture fits either language.
import type { FC, ReactNode } from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { SceneProps } from "../../lib/Story";
import { rand, tween, wave } from "../../lib/kit";
import { Bars, C, Canvas, Chip, Motes, Person, Phone, Ripples, Sky, Stars, Txt, W, H, fontFamily } from "../_covatomblog/parts";

export type L = Record<string, string>;
const pop = (f: number, t: number, len = 12) => tween(f, t, t + len, 0, 1);
const useT = (frames: number) => (x: number) => Math.round(frames * x);

/** A headline at the top that pops in. */
const Head: FC<{ f: number; t: number; text: string; y?: number; size?: number }> = ({ f, t, text, y = 230, size = 74 }) => (
  <Txt x={540} y={y} size={size} opacity={pop(f, t)} stroke>{text}</Txt>
);

/** A small child with no phone: big head, short body, a backpack with a tag that can pulse. */
const Kid: FC<{ x: number; y: number; s?: number; color: string; skin?: string; hair?: string; tag?: number; flip?: boolean; phase?: number; mood?: "calm" | "worried" | "happy" }> = ({
  x, y, s = 1, color, skin = "#d9a07a", hair = "#2b1d1a", tag = 0, flip, phase = 0, mood = "calm",
}) => {
  const f = useCurrentFrame();
  const bob = Math.abs(wave(f, 6, 18, phase));
  const blink = (f + phase) % 120 < 5 ? 0.15 : 1;
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4 + bob} rx={60} ry={12} fill="#000" opacity={0.25} />
      <rect x={-30} y={-40} width={20} height={44} rx={10} fill="#2a2f45" />
      <rect x={10} y={-40} width={20} height={44} rx={10} fill="#2a2f45" />
      {/* backpack with the tag */}
      <rect x={-78} y={-150} width={46} height={92} rx={16} fill="#3d4a7a" />
      <g transform="translate(-55 -70)">
        {tag > 0 && <circle r={26 + 14 * Math.abs(wave(f, 1, 24))} fill={C.teal} opacity={0.25 * tag} />}
        <circle r={14} fill="#e9eefc" stroke={C.teal} strokeWidth={4} />
        <circle r={5} fill={C.teal} opacity={0.5 + 0.5 * tag} />
      </g>
      <path d="M-55 -30 Q-58 -150 0 -158 Q58 -150 55 -30Z" fill={color} />
      <g transform="translate(0 -205)">
        <circle r={60} fill={skin} />
        <path d="M-62 -4 Q-62 -70 0 -70 Q62 -70 62 -4 Q34 -36 0 -40 Q-34 -36 -62 -4Z" fill={hair} />
        <circle cx={0} cy={-70} r={14} fill={hair} />
        <ellipse cx={-20} cy={6} rx={7} ry={9 * blink} fill="#1b1430" />
        <ellipse cx={20} cy={6} rx={7} ry={9 * blink} fill="#1b1430" />
        {mood === "happy" || mood === "calm"
          ? <path d="M-12 28 Q0 38 12 28" stroke="#1b1430" strokeWidth={4} fill="none" strokeLinecap="round" />
          : <path d="M-10 34 Q0 26 10 34" stroke="#1b1430" strokeWidth={4} fill="none" strokeLinecap="round" />}
        <circle cx={-34} cy={22} r={8} fill="#ff8b8b" opacity={0.45} />
        <circle cx={34} cy={22} r={8} fill="#ff8b8b" opacity={0.45} />
      </g>
    </g>
  );
};

/** A phone notification card that drops in from the top. */
const Notice: FC<{ p: number; y?: number; color: string; title: string; sub: string; icon?: ReactNode }> = ({ p, y = 330, color, title, sub, icon }) => {
  if (p <= 0) return null;
  return (
    <g opacity={Math.min(1, p * 1.4)} transform={`translate(540 ${y - (1 - p) * 120})`}>
      <rect x={-440} y={-100} width={880} height={200} rx={44} fill="#f6f8fc" />
      <rect x={-440} y={-100} width={18} height={200} rx={9} fill={color} />
      <circle cx={-340} cy={0} r={56} fill={color} opacity={0.18} />
      <g transform="translate(-340 0)">{icon ?? <path d="M0 -30 L30 24 H-30Z" fill="none" stroke={color} strokeWidth={9} strokeLinejoin="round" />}</g>
      <Txt x={-260} y={-8} size={52} anchor="start" color="#0e1a33">{title}</Txt>
      <Txt x={-260} y={52} size={36} anchor="start" color="#55607a">{sub}</Txt>
    </g>
  );
};

const STALLS = [
  { x: 40, c: "#e07a5f" }, { x: 300, c: "#4c7fd9" }, { x: 560, c: "#f2b84b" }, { x: 820, c: "#6fbf8f" },
];

/** A busy market: a mother and her toddler hand in hand, the child drifts into the crowd, the phone rings. */
export const market = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tDrift = T(0.2), tGone = T(0.58), tAlert = T(0.62), tSearch = T(0.8);
  const kx = tween(f, tDrift, tGone, 470, 930);
  const crowdShift = tween(f, 0, frames, 0, -160);
  const passer = tween(f, T(0.3), T(0.75), 1250, 520); // a family walking past, between mother and child
  const stretch = tween(f, tDrift, tGone, 0, 1);
  const mum: [number, number] = [392, 1205], tag: [number, number] = [kx - 34 * 0.8, 1352];
  const lineColor = stretch < 0.55 ? C.teal : C.amber;
  const dist = Math.round(2 + stretch * 23);
  return (
    <Canvas>
      <Sky id="m1" top="#1a2350" bottom="#3a3f78" />
      <Stars opacity={0.25} n={18} maxY={0.2} />
      {/* string lights */}
      <path d="M-20 560 Q270 650 540 570 T1100 560" stroke="#2a3060" strokeWidth={4} fill="none" />
      {Array.from({ length: 14 }, (_, i) => {
        const x = -10 + i * 82, y = 560 + 60 * Math.sin((i / 13) * Math.PI) - (i > 6 ? 10 : 0);
        return <circle key={i} cx={x} cy={y + 10} r={10} fill="#ffd36b" opacity={0.55 + wave(f, 0.4, 40, i * 17)} />;
      })}
      {/* stalls */}
      {STALLS.map((s, i) => (
        <g key={i} transform={`translate(${s.x} 660)`}>
          <rect x={10} y={110} width={220} height={360} fill="#1b2147" />
          <rect x={20} y={300} width={200} height={40} rx={8} fill="#2b3160" />
          {[0, 1, 2, 3].map((k) => <circle key={k} cx={50 + k * 46} cy={290} r={18} fill={["#ffb547", "#ff7a59", "#7ad17a", "#ffd36b"][(k + i) % 4]} />)}
          <path d="M0 110 L20 20 H220 L240 110Z" fill={s.c} />
          {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${20 + k * 40} 20 L${12 + k * 48} 110 H${36 + k * 48} L${40 + k * 40} 20Z`} fill="#fff" opacity={0.25} />)}
        </g>
      ))}
      <rect y={1130} width={W} height={H} fill="#151a3a" />
      {/* the crowd behind */}
      {Array.from({ length: 14 }, (_, i) => (
        <g key={i} opacity={0.5}>
          <Person x={((rand(i) * 1300 + crowdShift * (0.6 + rand(i + 9))) % 1300 + 1300) % 1300 - 110} y={1215 + rand(i + 4) * 40} s={0.38 + rand(i + 2) * 0.06}
            color={["#40507a", "#55607a", "#2b4c9a", "#7a4fb0"][i % 4]} flip={i % 2 === 0} phase={i * 11} glow="#3a4570" />
        </g>
      ))}
      {/* the invisible thread between the mother's phone and the tag: it stretches, turns amber, then snaps */}
      {f < tGone && <line x1={mum[0]} y1={mum[1]} x2={tag[0]} y2={tag[1]} stroke={lineColor} strokeWidth={5} strokeDasharray="4 16" strokeLinecap="round"
        opacity={0.35 + 0.5 * pop(f, tDrift)} />}
      {f > tDrift + 10 && f < tGone && (
        <g transform={`translate(${(mum[0] + tag[0]) / 2} ${(mum[1] + tag[1]) / 2 - 40})`}>
          <rect x={-70} y={-34} width={140} height={60} rx={30} fill={lineColor} />
          <Txt x={0} y={10} size={34} color={C.ink}>{`${dist} m`}</Txt>
        </g>
      )}
      {/* mother and child */}
      <Person x={300} y={1480} s={1} color="#e07a5f" skin="#d9a07a" hair="#2b1d1a" mood={f > tAlert ? "worried" : "calm"}
        lift={tween(f, tAlert - 10, tAlert + 6, 0.25, 1)} glow={f > tAlert ? C.amber : C.teal} />
      <g opacity={tween(f, tGone - 16, tGone + 6, 1, 0)}>
        <Kid x={kx} y={1500} s={0.8} color="#f2cc8f" tag={1} phase={4} flip />
      </g>
      {/* a family walks past and hides the child */}
      {[0, 1, 2].map((i) => (
        <Person key={i} x={passer + i * 150} y={1540 + (i % 2) * 20} s={0.72} color={["#2e3a66", "#3b2f5e", "#24406e"][i]} skin="#a8765a" hair="#151018" flip phase={i * 7} glow="#2a3360" />
      ))}
      <Head f={f} t={4} text={L.mkHead} y={210} />
      <Notice p={pop(f, tAlert, 14)} y={400} color={C.amber} title={L.mkAlert} sub={L.mkAlertSub} />
      <Chip x={540} y={600} p={pop(f, tSearch)} label={L.mkSearch} color={C.teal} w={560} size={40} dark />
    </Canvas>
  );
};

/** A school trip to the beach: the class in a row, weak signal, one pupil wanders off; the teacher counts. */
export const school = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tWeak = T(0.2), tWander = T(0.3), tCount = T(0.66);
  const wx = tween(f, tWander, T(0.62), 760, 990), ws = tween(f, tWander, T(0.62), 0.5, 0.34), wy = tween(f, tWander, T(0.62), 1400, 1225);
  const bars = Math.round(3 - tween(f, 0, tWeak, 0, 2));
  const sun = tween(f, 0, frames, 0, 40);
  return (
    <Canvas>
      <Sky id="sc1" top="#2a3a7a" bottom="#f0a36b" />
      <circle cx={760} cy={880 + sun} r={110} fill="#ffd9a0" opacity={0.85} />
      <circle cx={760} cy={880 + sun} r={200} fill="url(#warmGlow)" opacity={0.5} />
      <rect y={960} width={W} height={260} fill="#2e5a9a" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${-60 + i * 140 + wave(f, 20, 80, i * 30)} ${1000 + (i % 3) * 60} q35 -14 70 0`} stroke="#9cc2ff" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />
      ))}
      {/* rocks far right */}
      <path d="M880 1210 Q930 1080 1010 1120 Q1060 1060 1120 1150 V1220 H880Z" fill="#3b3550" />
      <rect y={1210} width={W} height={H} fill="#e8c68f" />
      <rect y={1210} width={W} height={30} fill="#d9b27a" />
      {/* the bus */}
      <g transform="translate(-60 1060)">
        <rect width={360} height={190} rx={34} fill="#ffcc4d" />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={30 + k * 78} y={30} width={60} height={64} rx={10} fill="#5a7ab8" />)}
        <rect y={120} width={360} height={14} fill="#e0a92a" />
        <circle cx={80} cy={190} r={30} fill="#2a2f45" /><circle cx={280} cy={190} r={30} fill="#2a2f45" />
      </g>
      {/* the class */}
      {[0, 1, 2, 3].map((i) => (
        <Person key={i} x={250 + i * 115} y={1400 + (i % 2) * 24} s={0.5} color={i % 2 ? "#f4f1e6" : "#e8edf8"} skin={["#d9a07a", "#b57a55", "#c98d64", "#e3b18f", "#a8765a"][i]}
          hair="#1e1426" phase={i * 13} flip={i > 2} glow="#9cc2ff" />
      ))}
      {/* the teacher, phone up */}
      <Person x={150} y={1560} s={0.78} color="#4c7fd9" skin="#c98d64" hair="#2b1d1a" lift={tween(f, tCount - 20, tCount, 0.3, 1)} mood={f > tCount ? "worried" : "calm"} />
      {/* the one who wanders, leaving footprints */}
      {Array.from({ length: 10 }, (_, k) => {
        const q = k / 10, p = tween(f, tWander, T(0.62), 0, 1);
        if (q > p) return null;
        return <ellipse key={k} cx={760 + (990 - 760) * q + (k % 2 ? 10 : -10)} cy={1405 + (1228 - 1405) * q} rx={9 - q * 4} ry={5 - q * 2} fill="#b8925a" opacity={0.7} />;
      })}
      <g opacity={tween(f, T(0.55), T(0.66), 1, 0.7)}>
        <Person x={wx} y={wy} s={ws} color="#f4f1e6" skin="#c98d64" hair="#151018" flip phase={40} glow="#9cc2ff" />
      </g>
      <Head f={f} t={4} text={L.scHead} y={210} />
      <g opacity={pop(f, tWeak - 10)} transform="translate(540 330)">
        <rect x={-200} y={-44} width={400} height={88} rx={44} fill="#0e1a33" opacity={0.85} />
        <Bars x={-160} y={18} n={bars} color={bars <= 1 ? C.amber : "#fff"} s={1.4} />
        <Txt x={30} y={16} size={40} color={C.amber}>{L.scWeak}</Txt>
      </g>
      <Notice p={pop(f, tCount, 14)} y={520} color={C.amber} title={L.scCount} sub={L.scCountSub}
        icon={<g><circle r={30} fill="none" stroke={C.amber} strokeWidth={8} /><path d="M-12 0 L-2 10 L14 -10" stroke={C.amber} strokeWidth={8} fill="none" strokeLinecap="round" /></g>} />
    </Canvas>
  );
};

/** A grandmother alone at night: rain, water at the door; she holds one big button and the house next door lights up. */
export const grandma = (L: L): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const tLift = T(0.35), tPress = T(0.47), tNext = T(0.66);
  const water = tween(f, 0, T(0.6), 0, 120);
  const press = f >= tPress && f < tPress + 8 ? 0.9 : 1;
  const hold = tween(f, tPress, tPress + 40, 0, 1);
  return (
    <Canvas>
      <Sky id="gm1" top="#0d1230" bottom="#1a1f44" />
      {/* the room: wall, window with rain, lamp */}
      <rect x={0} y={0} width={W} height={1450} fill="#1c2245" />
      <g transform="translate(90 330)">
        <rect width={360} height={420} rx={14} fill="#0a0e24" stroke="#3a4170" strokeWidth={16} />
        <line x1={180} y1={0} x2={180} y2={420} stroke="#3a4170" strokeWidth={10} />
        {Array.from({ length: 26 }, (_, i) => {
          const y = ((f * 14 + rand(i) * 420) % 440) - 20;
          return <line key={i} x1={rand(i + 3) * 340 + 10} y1={y} x2={rand(i + 3) * 340 + 2} y2={y + 34} stroke="#9cc2ff" strokeWidth={3} opacity={0.5} />;
        })}
        <rect width={360} height={420} fill="#9cc2ff" opacity={f % 97 < 3 ? 0.25 : 0} />
      </g>
      <g transform="translate(840 520)">
        <line x1={0} y1={-520} x2={0} y2={-120} stroke="#3a4170" strokeWidth={6} />
        <path d="M-90 -120 H90 L60 -40 H-60Z" fill="#ffd36b" opacity={0.9} />
        <ellipse cx={0} cy={60} rx={260} ry={240} fill="url(#warmGlow)" opacity={0.25} />
      </g>
      {/* floor and the water coming in */}
      <rect y={1450} width={W} height={H} fill="#151a36" />
      <g transform={`translate(0 ${1560 - water})`}>
        <path d={`M0 0 ${Array.from({ length: 12 }, (_, i) => `Q${i * 90 + 45} ${wave(f, 10, 40, i * 20) - 10} ${(i + 1) * 90} 0`).join(" ")} V600 H0Z`} fill="#2e5a9a" opacity={0.75} />
      </g>
      {/* grandmother */}
      <Person x={330} y={1560} s={0.95} color="#8a5a9a" skin="#d9a07a" hair="#d9dbe4" mood={f > tNext ? "calm" : "worried"} lift={tween(f, tLift - 14, tLift, 0, 1)} glow={f > tPress ? C.sos : C.teal} />
      {/* her phone, large: one big red button */}
      <Phone id="gm" x={740} y={1120} s={0.62} glow={f > tPress ? "redGlow" : undefined} screen="#f6f8fc">
        <Txt x={30} y={80} size={34} anchor="start" color="#0e1a33">{L.gmHello}</Txt>
        <g transform={`translate(174 270) scale(${press})`}>
          <rect x={-150} y={-110} width={300} height={220} rx={34} fill={C.sos} />
          <Txt x={0} y={14} size={84}>SOS</Txt>
          <rect x={-120} y={70} width={240 * hold} height={12} rx={6} fill="#fff" opacity={0.8} />
        </g>
        <g transform="translate(174 520)">
          <rect x={-150} y={-80} width={300} height={160} rx={30} fill="#e6edff" stroke="#4c7fd9" strokeWidth={4} />
          <Txt x={0} y={14} size={40} color="#1b3a8a">{L.gmSafe}</Txt>
        </g>
      </Phone>
      {f >= tPress + 40 && <Ripples x={740} y={1120} start={tPress + 40} color={C.sos} max={520} period={44} n={3} width={6} />}
      <Head f={f} t={4} text={L.gmHead} y={200} />
      <Notice p={pop(f, tNext, 14)} y={420} color={C.sos} title={L.gmAlert} sub={L.gmAlertSub}
        icon={<g><circle r={30} fill={C.sos} /><Txt x={0} y={13} size={30}>!</Txt></g>} />
    </Canvas>
  );
};

/** "Remember three things": a light card with a ticked list, each line in bold. */
export const recap = (o: { eyebrow: string; title: string; items: string[] }): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const { fps } = useVideoConfig();
  const enter = spring({ frame: f, fps, config: { damping: 16 } });
  const n = o.items.length;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(900px 700px at 50% 40%, ${C.teal}2a, transparent 70%), linear-gradient(180deg, ${C.night}, ${C.navy} 60%, ${C.night})` }}>
      <Canvas><Motes color={C.teal} opacity={0.18} n={22} /></Canvas>
      <AbsoluteFill style={{ alignItems: "center", fontFamily, fontWeight: 800 }}>
        <div style={{ marginTop: 250, opacity: pop(f, 4), background: C.teal, color: C.ink, fontSize: 34, letterSpacing: 4, padding: "8px 28px", borderRadius: 40 }}>{o.eyebrow}</div>
        <div style={{ marginTop: 26, opacity: pop(f, 8), color: "#fff", fontSize: 88, lineHeight: 1.05, textAlign: "center", maxWidth: 960 }}>{o.title}</div>
        <div style={{ marginTop: 70, width: 900, background: "#f6f8fc", borderRadius: 48, padding: "34px 44px", boxShadow: "0 40px 120px rgba(0,0,0,.5)",
          transform: `translateY(${(1 - enter) * 120}px)`, opacity: Math.min(1, enter * 1.3) }}>
          {o.items.map((it, i) => {
            const p = pop(f, T(0.12 + (i * 0.6) / n), 14);
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 30, padding: "26px 0", borderTop: i ? "2px solid #e3e8f3" : "none" }}>
                <div style={{ flex: "none", width: 84, height: 84, borderRadius: 42, display: "flex", alignItems: "center", justifyContent: "center",
                  background: p > 0.5 ? C.green : "#e3e8f3", transform: `scale(${0.8 + 0.2 * p + Math.sin(p * Math.PI) * 0.15})` }}>
                  {p > 0.5
                    ? <svg width={44} height={44} viewBox="-22 -22 44 44"><path d="M-12 0 L-3 10 L14 -10" stroke="#0e1a33" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    : <span style={{ color: "#55607a", fontSize: 40 }}>{i + 1}</span>}
                </div>
                <div style={{ color: "#0e1a33", fontSize: 54, lineHeight: 1.1, opacity: 0.35 + 0.65 * p }}>{it}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Closing card: the logo, "install it before you need it", and where every guide is. */
export const close = (o: { line: string; sub: string; url: string }): FC<SceneProps> => ({ frames }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const { fps } = useVideoConfig();
  const mark = spring({ frame: f - 4, fps, config: { damping: 13 } });
  const a = pop(f, 12, 14), b = pop(f, T(0.2), 14), c = pop(f, T(0.4), 14), d = pop(f, T(0.55), 14);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(1100px 900px at 50% 45%, ${C.teal}33, transparent 70%), linear-gradient(180deg, ${C.night}, ${C.navy} 60%, ${C.night})` }}>
      <AbsoluteFill style={{ alignItems: "center", fontFamily, fontWeight: 800, textAlign: "center" }}>
        <Img src={staticFile("_covatomguide/covatom-mark.png")} style={{ width: 220, height: 220, borderRadius: "50%", marginTop: 220, transform: `scale(${Math.max(0, mark)})`,
          boxShadow: `0 0 0 3px #ffffff22, 0 20px 60px rgba(0,0,0,.5), 0 0 120px ${C.teal}55` }} />
        <Img src={staticFile("_covatomguide/covatom-logotype-on-dark.svg")} style={{ width: 520, height: 520 * 276 / 1453.81, marginTop: 50, opacity: a }} />
        <div style={{ marginTop: 100, color: "#fff", fontSize: 92, lineHeight: 1.05, maxWidth: 960, opacity: b, transform: `translateY(${(1 - b) * 24}px)` }}>{o.line}</div>
        <div style={{ marginTop: 30, color: "#cdd6f5", fontSize: 50, lineHeight: 1.2, maxWidth: 900, opacity: c }}>{o.sub}</div>
        <div style={{ marginTop: 64, opacity: d, transform: `scale(${0.8 + 0.2 * d})`, background: C.teal, color: C.ink, fontSize: 46, padding: "16px 44px", borderRadius: 60 }}>{o.url}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

