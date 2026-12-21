// The Covatom segment films (covatom.com/guides, "For you"): one film per kind of user or situation, in
// English and Indonesian. Each film tells a short animated story (scenes from the blog films and from
// ./scenes), then shows the real app step by step (the guide films' phone, finger and labels), then
// "remember three things" and a closing card. segments.json and each covatom-segment-<key>-<lang> story
// folder are written by tools/site/guides/export_films.py in the saling-jaga repo, from the same spec as
// the guide pages, so a page and its film always agree.
import { createElement, type FC } from "react";
import type { SceneProps } from "../../lib/Story";
import * as blog from "../_covatomblog/scenes";
import { FRIENDS, TEXT } from "../_covatomblog/films";
import { C } from "../_covatomblog/parts";
import { Captions, intro, step, type Note, type Tap } from "../_covatomguide/guide";
import * as seg from "./scenes";
import data from "./segments.json";

type Lang = "en" | "id";
type Pair = Record<Lang, string>;
type StepItem = {
  k: "step"; shot: string; tip: boolean; title: Pair; color: string | null; zoom: number[] | null;
  taps: { x: number; y: number; at: number; hold: number; r: number | null }[];
  notes: { x: number; y: number; at: number; text: Pair; place: "above" | "below"; color: string | null; until: number | null }[];
};
type Item =
  | { k: "anim"; scene: string; friends?: boolean; text?: Partial<Record<Lang, Record<string, string>>> }
  | { k: "intro" } | { k: "recap" } | { k: "close" } | StepItem;
type Film = { color: string | null; shot: string; eyebrow: Pair; title: Pair; sub: Pair; recap: { title: Pair; items: Pair[] }; film: Item[] };

const COMMON = {
  en: { step: (n: number) => `STEP ${n}`, tip: "TIP", remember: "REMEMBER", line: "Install it before you need it", sub: "and ask your family to install it too", url: "covatom.com/guides" },
  id: { step: (n: number) => `LANGKAH ${n}`, tip: "TIPS", remember: "INGAT", line: "Pasang sebelum perlu", sub: "dan ajak keluarga ikut memasang", url: "covatom.com/id/panduan" },
};
const COLOR: Record<string, string> = { sos: C.sos, amber: C.amber, green: C.green, teal: C.teal };
const col = (c: string | null | undefined) => (c ? COLOR[c] ?? c : undefined);
type Make = (L: Record<string, string>) => FC<SceneProps>;
const ANIM: Record<string, Make> = { ...(blog as unknown as Record<string, Make>), ...(seg as unknown as Record<string, Make>) };

/** A scene with the guide films' caption band under it (the animated scenes have none of their own). */
const captioned = (Scene: FC<SceneProps>): FC<SceneProps> => (p) =>
  createElement("div", { style: { position: "absolute", inset: 0 } }, createElement(Scene, p), createElement(Captions, { words: p.words, lead: p.lead }));

export const build = (key: string, lang: Lang): FC<SceneProps>[] => {
  const film = (data as unknown as Record<string, Film>)[key];
  if (!film) throw new Error(`unknown Covatom segment film: ${key}`);
  const c = COMMON[lang];
  const red = film.color === "sos" ? { color: C.sos, tint: C.sos } : {};
  let n = 0;
  return film.film.map((it): FC<SceneProps> => {
    if (it.k === "intro") return intro({ eyebrow: film.eyebrow[lang], title: film.title[lang], sub: film.sub[lang], shot: film.shot, ...red });
    if (it.k === "recap") return captioned(seg.recap({ eyebrow: c.remember, title: film.recap.title[lang], items: film.recap.items.map((x) => x[lang]) }));
    if (it.k === "close") return captioned(seg.close({ line: c.line, sub: c.sub, url: c.url }));
    if (it.k === "anim") {
      const make = ANIM[it.scene];
      if (!make) throw new Error(`unknown scene ${it.scene} in segment film ${key}`);
      return captioned(make({ ...TEXT[lang], ...(it.friends ? FRIENDS : {}), ...(it.text?.[lang] ?? {}) }));
    }
    return step({
      shot: it.shot,
      eyebrow: it.tip ? c.tip : c.step(++n),
      title: it.title[lang],
      ...(it.tip ? { color: C.amber } : red),
      ...(it.color && !it.tip ? { color: col(it.color) } : {}),
      zoom: it.zoom ? { x: it.zoom[0], y: it.zoom[1], z: it.zoom[2], at: it.zoom[3] } : undefined,
      taps: it.taps.map((t): Tap => ({ x: t.x, y: t.y, at: t.at, hold: t.hold || undefined, r: t.r ?? undefined })),
      notes: it.notes.map((x): Note => ({ x: x.x, y: x.y, at: x.at, until: x.until ?? undefined, text: x.text[lang], place: x.place, color: col(x.color) })),
    });
  });
};
