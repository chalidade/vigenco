import type { CSSProperties, FC, ReactNode } from "react";
import { AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/fonts";
import type { SceneProps, Word } from "../../lib/Story";

// Inter (SIL OFL 1.1), bundled in public/fonts.
loadFont({ family: "Inter", url: staticFile("fonts/inter-latin-wght-normal.woff2"), weight: "100 900",
  unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" });
loadFont({ family: "Inter", url: staticFile("fonts/inter-latin-ext-wght-normal.woff2"), weight: "100 900",
  unicodeRange: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF" });

export const FONT = `"Inter", system-ui, sans-serif`;
export const MONO = `"DejaVu Sans Mono", "Liberation Mono", ui-monospace, monospace`;
export const W = 1920, H = 1080, FPS = 30;

export const C = {
  bg: "#EDF0F5", panel: "#FFFFFF", ink: "#141A26", muted: "#5D6779", faint: "#98A1B2", line: "#D8DDE7",
  indigo: "#4C4DDC", indigoSoft: "#E6E6FB",
  epic: "#7B4FE0", story: "#1E9E63", task: "#2B7BEA", bug: "#E0484F", sub: "#0E9A9A",
  todo: "#8A94A6", prog: "#2B7BEA", done: "#1E9E63", amber: "#E7951B", red: "#E0484F", green: "#1E9E63",
};

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

/** Spring progress 0→1 starting at frame `at` (a hair of overshoot). */
export const sp = (f: number, at: number, stiff = 140, damping = 17) =>
  at < 0 ? 0 : spring({ frame: f - at, fps: FPS, config: { stiffness: stiff, damping, mass: 0.9 } });

// ---------------------------------------------------------------- narration sync
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, "");
/**
 * Frame (within the scene) when a word is spoken. `word` matches the start of a spoken word
 * ("certif" matches "certificate"); `nth` picks a later occurrence. Falls back to a share of the scene.
 */
export function useCues({ words, lead, frames }: SceneProps) {
  return (word: string, nth = 0, fallback = 0.5, offset = 0) => {
    const w = norm(word);
    let k = 0;
    for (const x of words) {
      if (norm(x.text).startsWith(w)) { if (k === nth) return Math.round((lead + x.start) * FPS) + offset; k++; }
    }
    return Math.round(frames * fallback) + offset;
  };
}
export const wordEnd = (words: Word[], lead: number) => Math.round((lead + (words.length ? words[words.length - 1].end : 0)) * FPS);

// ---------------------------------------------------------------- building blocks
/** Fades, lifts and un-blurs its children in at frame `at`; optional exit at `out`. */
export const Appear: FC<{ at: number; out?: number; children: ReactNode; style?: CSSProperties; dy?: number; dx?: number; scale?: boolean }> =
  ({ at, out, children, style, dy = 26, dx = 0, scale }) => {
    const f = useCurrentFrame();
    const p = sp(f, at);
    const q = out === undefined ? 0 : clamp((f - out) / 8);
    const o = clamp(p) * (1 - q);
    const s = scale ? 0.86 + 0.14 * p : 1;
    return (
      <div style={{ ...style, opacity: o, filter: o < 0.99 ? `blur(${((1 - clamp(p)) * 8 + q * 8).toFixed(2)}px)` : undefined,
        transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy - q * 12}px) scale(${s})` }}>
        {children}
      </div>
    );
  };

/** Typewriter: reveals `text` from frame `at` at `cps` characters per second. */
export const Type: FC<{ text: string; at: number; cps?: number; caret?: boolean; style?: CSSProperties }> = ({ text, at, cps = 38, caret = true, style }) => {
  const f = useCurrentFrame();
  const n = clamp(Math.floor(((f - at) / FPS) * cps), 0, text.length);
  const typing = f >= at && n < text.length;
  return (
    <span style={style}>
      {text.slice(0, n)}
      {caret && f >= at && (typing || Math.floor(f / 15) % 2 === 0) && n < text.length + 1 ? <span style={{ opacity: 0.6 }}>▍</span> : null}
    </span>
  );
};

export const Chip: FC<{ color: string; children: ReactNode; solid?: boolean; style?: CSSProperties; size?: number }> = ({ color, children, solid, style, size = 26 }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: `${size * 0.32}px ${size * 0.72}px`, borderRadius: 999,
    background: solid ? color : `${color}1F`, color: solid ? "#fff" : color, fontFamily: FONT, fontWeight: 700, fontSize: size,
    letterSpacing: "-0.01em", whiteSpace: "nowrap", ...style }}>
    {children}
  </span>
);

/** Colored square glyph for an issue type, Jira-like but drawn here. */
export const TypeIcon: FC<{ kind: "epic" | "story" | "task" | "bug" | "sub"; size?: number }> = ({ kind, size = 34 }) => {
  const col = C[kind];
  const glyph = {
    epic: <path d="M13 3 6 14h5l-1 7 7-11h-5l1-7z" fill="#fff" />,
    story: <path d="M7 4h10v16l-5-4-5 4z" fill="#fff" />,
    task: <path d="M6 12.5l4 4 8-9" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />,
    bug: <circle cx={12} cy={12} r={5.2} fill="#fff" />,
    sub: <path d="M7 6h4v4H7zM13 14h4v4h-4zM9 10v6h4" stroke="#fff" strokeWidth={2} fill="none" />,
  }[kind];
  return <svg width={size} height={size} viewBox="0 0 24 24" style={{ flex: "none" }}><rect width={24} height={24} rx={5} fill={col} />{glyph}</svg>;
};

export const Panel: FC<{ children: ReactNode; style?: CSSProperties }> = ({ children, style }) => (
  <div style={{ background: C.panel, borderRadius: 26, boxShadow: "0 1px 2px rgba(20,26,38,.06), 0 22px 50px -24px rgba(20,26,38,.28)", ...style }}>{children}</div>
);

/** A Jira-style ticket card. */
export const Ticket: FC<{ k: string; title: string; kind?: "epic" | "story" | "task" | "bug" | "sub"; style?: CSSProperties; hot?: number }> = ({ k, title, kind = "story", style, hot = 0 }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "20px 24px", borderRadius: 18, background: C.panel, width: 380,
    boxShadow: `0 0 0 ${3 * hot}px ${C.indigo}, 0 14px 30px -18px rgba(20,26,38,.35)`, fontFamily: FONT, ...style }}>
    <div style={{ fontSize: 25, fontWeight: 600, color: C.ink, lineHeight: 1.25 }}>{title}</div>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <TypeIcon kind={kind} size={26} />
      <span style={{ fontSize: 22, fontWeight: 700, color: C.muted, letterSpacing: "0.02em" }}>{k}</span>
    </div>
  </div>
);

// ---------------------------------------------------------------- the frame around every scene
export const PARTS = ["Overview", "Part 1 · Core concepts", "Part 2 · Setting up a project", "Part 3 · Configuring the project",
  "Part 4 · User story fundamentals", "Part 5 · Writing the story body", "Part 6 · Worked example", "Quick reference"];

export const Frame: FC<{ idx: number; total: number; part: string; frames: number; children: ReactNode; title?: string; titleAt?: number }> =
  ({ idx, total, part, frames, children, title, titleAt = 4 }) => {
    const f = useCurrentFrame();
    const prog = clamp((idx - 1 + f / frames) / total);
    return (
      <AbsoluteFill style={{ background: C.bg, fontFamily: FONT, color: C.ink, overflow: "hidden" }}>
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: 0.55 }}>
          <defs>
            <pattern id="dots" width={36} height={36} patternUnits="userSpaceOnUse"><circle cx={2} cy={2} r={1.6} fill="#C9D0DD" /></pattern>
            <radialGradient id="vig" cx="50%" cy="40%" r="75%"><stop offset="0.55" stopColor={C.bg} stopOpacity={0} /><stop offset="1" stopColor={C.bg} stopOpacity={1} /></radialGradient>
          </defs>
          <rect width={W} height={H} fill="url(#dots)" /><rect width={W} height={H} fill="url(#vig)" />
        </svg>
        <div style={{ position: "absolute", left: 80, top: 52, right: 80, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, fontWeight: 700, color: C.muted }}>
            <div style={{ width: 30, height: 30, borderRadius: 9, background: C.indigo, display: "grid", placeItems: "center" }}>
              <svg width={18} height={18} viewBox="0 0 24 24"><path d="M7 4h10v16l-5-4-5 4z" fill="#fff" /></svg>
            </div>
            Jira setup &amp; user stories
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Chip color={C.indigo} size={22}>{part}</Chip>
            <span style={{ fontSize: 22, fontWeight: 600, color: C.faint, fontVariantNumeric: "tabular-nums" }}>{String(idx).padStart(2, "0")} / {total}</span>
          </div>
        </div>
        {title ? (
          <Appear at={titleAt} style={{ position: "absolute", left: 80, top: 128, right: 80 }}>
            <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05 }}>{title}</div>
          </Appear>
        ) : null}
        {children}
        <div style={{ position: "absolute", left: 80, right: 80, bottom: 46, height: 6, borderRadius: 3, background: "#DCE1EA" }}>
          <div style={{ width: `${prog * 100}%`, height: 6, borderRadius: 3, background: C.indigo }} />
        </div>
      </AbsoluteFill>
    );
  };

/** Straight connector that draws itself between frame a and a + dur. */
export const Line: FC<{ x1: number; y1: number; x2: number; y2: number; at: number; dur?: number; color?: string; w?: number; dash?: boolean }> =
  ({ x1, y1, x2, y2, at, dur = 14, color = C.line, w = 4, dash }) => {
    const f = useCurrentFrame();
    const p = interpolate(f, [at, at + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const len = Math.hypot(x2 - x1, y2 - y1);
    return (
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeLinecap="round"
        strokeDasharray={dash ? "10 12" : `${len} ${len}`} strokeDashoffset={dash ? 0 : len * (1 - p)} opacity={dash ? p : 1} />
    );
  };
