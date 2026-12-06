// The Covatom feature guides (covatom.com/guides): which steps each film shows, in EN and ID.
// One story folder per film and language (covatom-guide-<key>-<lang>) holds its narration (story.json)
// and builds its scenes here, so both languages share the same screens, fingers and timing.
// Points on a screen are in screenshot pixels (1179 x 2556).
import type { FC } from "react";
import type { SceneProps } from "../../lib/Story";
import { C } from "../_covatomblog/parts";
import { intro, outro, step } from "./guide";

type Lang = "en" | "id";
type Recipe = (lang: Lang) => FC<SceneProps>[];

const COMMON = {
  en: { guide: "COVATOM GUIDE", step: (n: number) => `STEP ${n}`, tip: "TIP", next: "Next guide", url: "covatom.com/guides" },
  id: { guide: "PANDUAN COVATOM", step: (n: number) => `LANGKAH ${n}`, tip: "TIPS", next: "Panduan berikutnya", url: "covatom.com/id/panduan" },
};

const FILMS: Record<string, Recipe> = {
  sos: (lang) => {
    const c = COMMON[lang];
    const t = {
      en: {
        title: "Send an SOS", sub: "No signal, no internet, no credit needed",
        s1: "Hold SOS for 3 seconds", hold: "Hold",
        s2: "The whole group is alerted", dist: "Distance and direction", batt: "Your battery",
        s3: "Friends follow the compass", arrow: "Points to you",
        s4: "Volume button, 5 times", count: "5 seconds to cancel",
        s5: "Safe? Cancel the SOS", cancel: "Cancel SOS",
        nextTitle: "Compass and meeting point",
      },
      id: {
        title: "Kirim SOS", sub: "Tanpa sinyal, tanpa internet, tanpa pulsa",
        s1: "Tahan SOS 3 detik", hold: "Tahan",
        s2: "Seluruh grup langsung tahu", dist: "Jarak dan arah", batt: "Baterai kamu",
        s3: "Teman ikuti kompas", arrow: "Menunjuk ke kamu",
        s4: "Tombol volume 5 kali", count: "5 detik untuk batal",
        s5: "Sudah aman? Batalkan", cancel: "Batalkan SOS",
        nextTitle: "Kompas dan titik kumpul",
      },
    }[lang];
    const red = { color: C.sos, tint: C.sos };
    return [
      intro({ eyebrow: c.guide, title: t.title, sub: t.sub, shot: "60-menu-darurat", ...red }),
      step({ shot: "60-menu-darurat", eyebrow: c.step(1), title: t.s1, ...red,
        zoom: { x: 590, y: 2300, z: 1.45, at: 0.05 },
        taps: [{ x: 586, y: 2374, at: 0.3, hold: 3, r: 120 }] }),
      step({ shot: "3b-sos-layar-penuh", eyebrow: c.step(2), title: t.s2, ...red,
        notes: [{ x: 589, y: 1250, at: 0.25, until: 0.55, text: t.dist, color: "#fff" }, { x: 246, y: 1400, at: 0.6, text: t.batt, color: "#fff" }] }),
      step({ shot: "5-kompas", eyebrow: c.step(3), title: t.s3,
        zoom: { x: 590, y: 700, z: 1.3, at: 0.15 },
        notes: [{ x: 197, y: 480, at: 0.4, text: t.arrow, color: C.amber }] }),
      step({ shot: "29-sos-tombol-volume", eyebrow: c.tip, title: t.s4, color: C.amber,
        notes: [{ x: 590, y: 500, at: 0.45, text: t.count, place: "above", color: C.amber }],
        taps: [{ x: 590, y: 1864, at: 0.75 }] }),
      step({ shot: "4-sos-sendiri-dan-terputus", eyebrow: c.step(4), title: t.s5,
        zoom: { x: 940, y: 85, z: 1.5, at: 0.1 },
        taps: [{ x: 940, y: 85, at: 0.45, r: 80 }],
        notes: [{ x: 940, y: 150, at: 0.5, text: t.cancel, color: C.green }] }),
      outro({ next: c.next, nextTitle: t.nextTitle, url: c.url }),
    ];
  },
};

export const build = (key: string, lang: Lang): FC<SceneProps>[] => {
  const film = FILMS[key];
  if (!film) throw new Error(`unknown Covatom guide film: ${key}`);
  return film(lang);
};
