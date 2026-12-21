// Scene library for the Covatom feature guides (covatom.com/guides): one short vertical film per feature,
// in English and Indonesian. Unlike the blog films, these show the real app: a screenshot in a phone, with
// a finger that taps or holds where the user should, and the step written above it. Every scene times its
// actions as fractions of its own length, so the same picture fits either language's narration.
// Not a story itself (no story.json). Screenshots live in public/_covatomguide/ (copied from the app repo's
// docs/screenshots, which are in Indonesian; the English films say what to tap in English on top).
import type { CSSProperties, FC, ReactNode } from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { SceneProps, Word } from "../../lib/Story";
import { tween, wave } from "../../lib/kit";
import { C, fontFamily } from "../_covatomblog/parts";

export type L = Record<string, string>;
const pop = (f: number, t: number, len = 12) => tween(f, t, t + len, 0, 1);
const useT = (frames: number) => (x: number) => Math.round(frames * x);

/** Screenshot size (iPhone, 1179 x 2556) and how big the phone is drawn. */
const SW = 1179, SH = 2556;
const SCREEN_H = 1130, K = SCREEN_H / SH, SCREEN_W = SW * K, BEZEL = 16;
const PHONE_TOP = 410;

const Backdrop: FC<{ tint?: string }> = ({ tint = C.teal }) => (
  <AbsoluteFill style={{ background: `radial-gradient(1100px 900px at 50% 52%, ${tint}33, transparent 70%), linear-gradient(180deg, ${C.night}, ${C.navy} 60%, ${C.night})` }} />
);

/** Karaoke captions in the band under the phone (the shared ones sit where the phone is). */
export const Captions: FC<{ words: Word[]; lead: number }> = ({ words, lead }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps - lead;
  const groups: Word[][] = [];
  for (const w of words) {
    const g = groups[groups.length - 1];
    if (!g || g.length >= 6 || w.start - g[g.length - 1].end > 0.35) groups.push([w]);
    else g.push(w);
  }
  const gi = groups.findIndex((g, i) => t >= g[0].start - 0.1 && t < (groups[i + 1]?.[0].start ?? g[g.length - 1].end + 0.6) - 0.1);
  if (gi < 0) return null;
  return (
    <AbsoluteFill style={{ top: 1600, height: 260, justifyContent: "center", alignItems: "center" }}>
      <div style={{ fontFamily, fontWeight: 800, fontSize: 58, lineHeight: 1.15, maxWidth: 940, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: ".25em",
        color: "#fff", textShadow: "0 3px 0 rgba(0,0,0,.5), 0 0 20px rgba(0,0,0,.6)" }}>
        {groups[gi].map((w, i) => <span key={i} style={{ color: t >= w.start && t < w.end + 0.05 ? "#FFD54A" : "#fff" }}>{w.text}</span>)}
      </div>
    </AbsoluteFill>
  );
};

/** Step number and the instruction, above the phone. */
const Heading: FC<{ f: number; eyebrow: string; title: string; color?: string }> = ({ f, eyebrow, title, color = C.teal }) => {
  const a = pop(f, 4, 14), b = pop(f, 10, 14);
  return (
    <AbsoluteFill style={{ top: 120, height: 260, alignItems: "center", fontFamily, fontWeight: 800 }}>
      <div style={{ opacity: a, transform: `translateY(${(1 - a) * 20}px)`, background: color, color: C.ink, fontSize: 34, letterSpacing: 3, padding: "8px 26px", borderRadius: 40 }}>{eyebrow}</div>
      <div style={{ opacity: b, transform: `translateY(${(1 - b) * 24}px)`, color: "#fff", fontSize: 78, lineHeight: 1.05, marginTop: 26, textAlign: "center", maxWidth: 980 }}>{title}</div>
    </AbsoluteFill>
  );
};

export type Tap = {
  /** Where, in screenshot pixels. */
  x: number; y: number;
  /** When, as a fraction of the scene. */
  at: number;
  /** Hold for this many seconds (draws a ring that fills), else a quick tap. */
  hold?: number;
  /** A label next to the finger, in the film's language. */
  label?: string;
  color?: string;
  r?: number;
};

/** A finger dot on the screen: a tap is a short press and ripple, a hold fills a ring. */
const Finger: FC<{ tap: Tap; t0: number }> = ({ tap, t0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = f - t0;
  if (d < -10) return null;
  const color = tap.color ?? "#fff";
  const r = (tap.r ?? 90) * K;
  const holdF = (tap.hold ?? 0) * fps;
  const press = holdF ? (d >= 0 && d <= holdF + 6 ? 1 : 0) : (d >= 0 && d < 8 ? 1 : 0);
  const fill = holdF ? Math.min(1, Math.max(0, d / holdF)) : 0;
  const ripple = holdF ? Math.max(0, (d - holdF) / 18) : Math.max(0, d / 18);
  const show = tween(f, t0 - 10, t0, 0, 1) * (holdF ? 1 : tween(f, t0 + 30, t0 + 45, 1, 0.85));
  const cx = tap.x * K, cy = tap.y * K, R = r + 22, circ = 2 * Math.PI * R;
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={SCREEN_W} height={SCREEN_H}>
      {ripple > 0 && ripple < 1 && <circle cx={cx} cy={cy} r={r + ripple * 90} fill="none" stroke={color} strokeWidth={8 * (1 - ripple)} opacity={1 - ripple} />}
      {holdF > 0 && d >= 0 && (
        <>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(255,255,255,.25)" strokeWidth={10} />
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="#FFD54A" strokeWidth={10} strokeLinecap="round"
            strokeDasharray={`${circ * fill} ${circ}`} transform={`rotate(-90 ${cx} ${cy})`} />
        </>
      )}
      <circle cx={cx} cy={cy} r={r * (press ? 0.62 : 0.72)} fill={color} fillOpacity={0.45 * show} stroke={color} strokeWidth={5} strokeOpacity={0.95 * show} />
      {holdF > 0 && d >= 0 && d <= holdF + 10 && (
        <text x={cx} y={cy - R - 22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#FFD54A" stroke="rgba(0,0,0,.6)" strokeWidth={6} paintOrder="stroke">
          {Math.min(tap.hold ?? 0, Math.floor(d / fps) + 1)}
        </text>
      )}
    </svg>
  );
};

/** A label pinned to a spot on the screen, drawn above or below it. */
export type Note = { x: number; y: number; at: number; until?: number; text: string; place?: "above" | "below"; color?: string };

const Callout: FC<{ note: Note; t0: number; t1?: number; zoom: number; origin: [number, number] }> = ({ note, t0, t1, zoom, origin }) => {
  const f = useCurrentFrame();
  const p = pop(f, t0, 12) * (t1 ? tween(f, t1, t1 + 8, 1, 0) : 1);
  if (p <= 0) return null;
  // the spot on the canvas, after the phone's zoom
  const px = 540 - SCREEN_W / 2 + origin[0] + (note.x * K - origin[0]) * zoom;
  const py = PHONE_TOP + origin[1] + (note.y * K - origin[1]) * zoom;
  const below = (note.place ?? "below") === "below";
  const color = note.color ?? C.teal;
  const cx = Math.min(800, Math.max(280, px));
  return (
    <>
      <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1080} height={1920}>
        <line x1={px} y1={py} x2={cx} y2={py + (below ? 44 : -44)} stroke={color} strokeWidth={6} opacity={p} strokeLinecap="round" />
        <circle cx={px} cy={py} r={12 * p} fill={color} stroke={C.ink} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: cx, top: below ? py + 44 : undefined, bottom: below ? undefined : 1920 - py + 44,
        transform: `translateX(-50%) scale(${0.7 + 0.3 * p})`, transformOrigin: below ? "center top" : "center bottom", opacity: p, whiteSpace: "nowrap",
        background: color, color: C.ink, fontFamily, fontWeight: 800, fontSize: 42, padding: "12px 28px", borderRadius: 28, lineHeight: 1.1,
        boxShadow: "0 10px 30px rgba(0,0,0,.45)" }}>{note.text}</div>
    </>
  );
};

/** The phone with a screenshot. zoom/origin scale it around a point on the screen. */
const Phone: FC<{ shot: string; zoom: number; origin: [number, number]; enter: number; children?: ReactNode }> = ({ shot, zoom, origin, enter, children }) => (
  <div style={{ position: "absolute", left: 540 - SCREEN_W / 2, top: PHONE_TOP, width: SCREEN_W, height: SCREEN_H,
    transform: `translateY(${(1 - enter) * 160}px) scale(${zoom})`, transformOrigin: `${origin[0]}px ${origin[1]}px`, opacity: Math.min(1, enter * 1.4) }}>
    <div style={{ position: "absolute", inset: -BEZEL, borderRadius: 64, background: "#0b0f1c", boxShadow: `0 0 0 3px #2a3354, 0 40px 120px rgba(0,0,0,.6), 0 0 160px ${C.teal}33` }} />
    <div style={{ position: "absolute", inset: 0, borderRadius: 50, overflow: "hidden", background: "#fff" }}>
      <Img src={staticFile(`_covatomguide/${shot}.jpg`)} style={{ width: SCREEN_W, height: SCREEN_H, display: "block" }} />
    </div>
    <div style={{ position: "absolute", inset: 0 }}>{children}</div>
  </div>
);

export type Step = {
  shot: string;
  eyebrow: string;
  title: string;
  taps?: Tap[];
  notes?: Note[];
  /** Zoom towards a point on the screen (screenshot pixels), from `at` to `at + 0.25` of the scene. */
  zoom?: { x: number; y: number; z: number; at?: number };
  color?: string;
  tint?: string;
};

/** One step: heading, phone with the real screen, finger, callouts, captions. */
export const step = (s: Step): FC<SceneProps> => ({ frames, words, lead }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const { fps } = useVideoConfig();
  const enter = spring({ frame: f, fps, config: { damping: 16 } });
  const z = s.zoom ? tween(f, T(s.zoom.at ?? 0.2), T((s.zoom.at ?? 0.2) + 0.25), 1, s.zoom.z) : 1;
  const origin: [number, number] = s.zoom ? [s.zoom.x * K, s.zoom.y * K] : [SCREEN_W / 2, SCREEN_H / 2];
  return (
    <AbsoluteFill>
      <Backdrop tint={s.tint} />
      <Phone shot={s.shot} zoom={z} origin={origin} enter={enter}>
        {(s.taps ?? []).map((t, i) => <Finger key={i} tap={t} t0={T(t.at)} />)}
      </Phone>
      {(s.notes ?? []).map((n, i) => <Callout key={i} note={n} t0={T(n.at)} t1={n.until ? T(n.until) : undefined} zoom={z} origin={origin} />)}
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.night} 0, ${C.night}ee 330px, transparent 400px, transparent 1540px, ${C.night}f2 1610px)` }} />
      <Heading f={f} eyebrow={s.eyebrow} title={s.title} color={s.color} />
      <Captions words={words} lead={lead} />
    </AbsoluteFill>
  );
};

/** Opening card: which guide this is, the feature's name, and the phone rising in. */
export const intro = (o: { eyebrow: string; title: string; sub: string; shot: string; icon?: ReactNode; color?: string; tint?: string }): FC<SceneProps> => ({ frames, words, lead }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: f - 8, fps, config: { damping: 18 } });
  const a = pop(f, 2, 14), b = pop(f, 8, 16), c = pop(f, 16, 16);
  const color = o.color ?? C.teal;
  return (
    <AbsoluteFill>
      <Backdrop tint={o.tint ?? color} />
      <div style={{ position: "absolute", left: 540 - SCREEN_W / 2, top: 820, width: SCREEN_W, height: SCREEN_H,
        transform: `translateY(${(1 - enter) * 400 + wave(f, 8, 90)}px) rotate(${-4 + wave(f, 1, 120)}deg)`, opacity: Math.min(1, enter * 1.5) }}>
        <div style={{ position: "absolute", inset: -BEZEL, borderRadius: 64, background: "#0b0f1c", boxShadow: `0 0 0 3px #2a3354, 0 40px 120px rgba(0,0,0,.6), 0 0 200px ${color}55` }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: 50, overflow: "hidden" }}>
          <Img src={staticFile(`_covatomguide/${o.shot}.jpg`)} style={{ width: SCREEN_W, height: SCREEN_H, display: "block" }} />
        </div>
      </div>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, transparent 1450px, ${C.night}f2 1610px)` }} />
      <AbsoluteFill style={{ top: 110, alignItems: "center", fontFamily, fontWeight: 800, textAlign: "center" }}>
        <LogoMark size={110} style={{ opacity: a, marginBottom: 28 }} />
        <div style={{ opacity: a, color: color, fontSize: 40, letterSpacing: 6 }}>{o.eyebrow}</div>
        <div style={{ opacity: b, transform: `scale(${0.85 + 0.15 * b})`, color: "#fff", fontSize: 150, lineHeight: 1, marginTop: 24 }}>{o.title}</div>
        <div style={{ opacity: c, color: "#dfe6ff", fontSize: 50, lineHeight: 1.15, marginTop: 30, maxWidth: 900 }}>{o.sub}</div>
      </AbsoluteFill>
      <Captions words={words} lead={lead} />
    </AbsoluteFill>
  );
};

/** The Covatom logo: the CO mark on its navy disc, and the wordmark drawn for dark backgrounds. */
const LogoMark: FC<{ size: number; style?: CSSProperties }> = ({ size, style }) => (
  <Img src={staticFile("_covatomguide/covatom-mark.png")} style={{ width: size, height: size, borderRadius: "50%", boxShadow: `0 0 0 3px #ffffff22, 0 20px 60px rgba(0,0,0,.5), 0 0 120px ${C.teal}55`, ...style }} />
);
const Wordmark: FC<{ width: number; style?: CSSProperties }> = ({ width, style }) => (
  <Img src={staticFile("_covatomguide/covatom-logotype-on-dark.svg")} style={{ width, height: width * 276 / 1453.81, ...style }} />
);

/** Closing card: the Covatom logo, the next guide, and where to find all of them. */
export const outro = (o: { next: string; nextTitle: string; url: string }): FC<SceneProps> => ({ frames, words, lead }) => {
  const f = useCurrentFrame(), T = useT(frames);
  const { fps } = useVideoConfig();
  const mark = spring({ frame: f - 4, fps, config: { damping: 13 } });
  const a = pop(f, 12, 14), b = pop(f, 20, 14), c = pop(f, T(0.25), 14), d = pop(f, T(0.35), 14);
  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill style={{ alignItems: "center", fontFamily, fontWeight: 800, textAlign: "center" }}>
        <LogoMark size={300} style={{ marginTop: 300, transform: `scale(${Math.max(0, mark)})` }} />
        <Wordmark width={620} style={{ marginTop: 70, opacity: a, transform: `translateY(${(1 - a) * 20}px)` }} />
        <div style={{ marginTop: 34, color: C.teal, fontSize: 52, opacity: b }}>Connecting in Crisis</div>
        <div style={{ marginTop: 130, color: C.grey, fontSize: 40, opacity: c }}>{o.next}</div>
        <div style={{ marginTop: 10, color: "#fff", fontSize: 64, opacity: c, maxWidth: 960, lineHeight: 1.1 }}>{o.nextTitle}</div>
        <div style={{ marginTop: 56, opacity: d, transform: `scale(${0.8 + 0.2 * d})`, background: C.teal, color: C.ink, fontSize: 42, padding: "14px 40px", borderRadius: 60 }}>{o.url}</div>
      </AbsoluteFill>
      <Captions words={words} lead={lead} />
    </AbsoluteFill>
  );
};
