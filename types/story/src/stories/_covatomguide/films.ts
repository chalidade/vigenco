// The Covatom feature guides (covatom.com/guides): one film per feature and language, built from guides.json.
// guides.json and each covatom-guide-<key>-<lang> story folder are written by tools/site/guides/export_films.py
// in the saling-jaga repo, from the same spec as the guide pages, so the page and its film always agree.
// Points on a screen are in screenshot pixels (1179 x 2556).
import type { FC } from "react";
import type { SceneProps } from "../../lib/Story";
import { C } from "../_covatomblog/parts";
import { intro, outro, step, type Note, type Tap } from "./guide";
import data from "./guides.json";

type Lang = "en" | "id";
type Pair = Record<Lang, string>;
type Film = {
  color: string | null; shot: string; title: Pair; sub: Pair; next: Pair;
  steps: { shot: string; tip: boolean; title: Pair; color: string | null; zoom: number[] | null;
    taps: { x: number; y: number; at: number; hold: number; r: number | null }[];
    notes: { x: number; y: number; at: number; text: Pair; place: "above" | "below"; color: string | null; until: number | null }[] }[];
};

const COMMON = {
  en: { guide: "COVATOM GUIDE", step: (n: number) => `STEP ${n}`, tip: "TIP", next: "Next guide", url: "covatom.com/guides" },
  id: { guide: "PANDUAN COVATOM", step: (n: number) => `LANGKAH ${n}`, tip: "TIPS", next: "Panduan berikutnya", url: "covatom.com/id/panduan" },
};
const COLOR: Record<string, string> = { sos: C.sos, amber: C.amber, green: C.green, teal: C.teal };
const col = (c: string | null | undefined) => (c ? COLOR[c] ?? c : undefined);

export const build = (key: string, lang: Lang): FC<SceneProps>[] => {
  const film = (data as Record<string, Film>)[key];
  if (!film) throw new Error(`unknown Covatom guide film: ${key}`);
  const c = COMMON[lang];
  const red = film.color === "sos" ? { color: C.sos, tint: C.sos } : {};
  let n = 0;
  return [
    intro({ eyebrow: c.guide, title: film.title[lang], sub: film.sub[lang], shot: film.shot, ...red }),
    ...film.steps.map((s) => step({
      shot: s.shot,
      eyebrow: s.tip ? c.tip : c.step(++n),
      title: s.title[lang],
      ...(s.tip ? { color: C.amber } : red),
      ...(s.color && !s.tip ? { color: col(s.color) } : {}),
      zoom: s.zoom ? { x: s.zoom[0], y: s.zoom[1], z: s.zoom[2], at: s.zoom[3] } : undefined,
      taps: s.taps.map((t): Tap => ({ x: t.x, y: t.y, at: t.at, hold: t.hold || undefined, r: t.r ?? undefined })),
      notes: s.notes.map((x): Note => ({ x: x.x, y: x.y, at: x.at, until: x.until ?? undefined, text: x.text[lang], place: x.place, color: col(x.color) })),
    })),
    outro({ next: c.next, nextTitle: film.next[lang], url: c.url }),
  ];
};
