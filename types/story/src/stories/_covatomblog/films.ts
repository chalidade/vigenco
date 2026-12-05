// The Covatom blog films: which scenes each film uses, and the on-screen text in each language.
// One story folder per film and language (covatom-blog-<key>-<lang>) holds its narration (story.json)
// and builds its scenes here, so both languages share the same pictures.
import type { FC } from "react";
import type { SceneProps } from "../../lib/Story";
import { blackout, crowd, failed, finale, group, home, layers, mesh, quake, rollcall, sos, trail, valley, type L } from "./scenes";

const TEXT: Record<"en" | "id", L> = {
  en: {
    day: "Saturday night", noSignal: "No signal", noSignalSmall: "no signal", contact: "Family", msg: "Are you safe?",
    sending: "sending", failed: "Not sent", noService: "No service", chip: "Phones linked",
    post: "Post", team: "Team", km: "Kilometres apart",
    title: "Our family plan", i1: "Meeting point", i2: "Out-of-town contact", i3: "Medical card", i4: "Covatom on every phone",
    group: "Group", full: "Full bars, nothing sends", delivered: "Delivered ✓✓",
    annLabel: "ANNOUNCEMENT", ann1: "Water at the mosque", ann2: "at 4 pm. Bring bottles.",
    c1: "No internet", c2: "No SIM credit", c3: "No cell tower",
    wifi: "50–100 m · voice, photos, chat", bt: "relays SOS and short texts", lora: "up to several kilometres",
    gtitle: "Emergency group", invite: "Invite", connected: "4 phones connected", a: "No account", b: "No server",
    press: "Press once", received: "SOS sent to the group", meters: "metres", distance: "distance", north: "N", direction: "direction", battery: "battery",
    title1: "Roll call", title2: "Compass & map", n1: "Dad", n2: "Mum", n3: "Dika", n4: "Grandma", safe: "Safe", hurt: "Injured", noAnswer: "No answer",
    line: "Free for everyone · no account · no server",
  },
  id: {
    day: "Sabtu malam", noSignal: "Tidak ada sinyal", noSignalSmall: "tidak ada sinyal", contact: "Keluarga", msg: "Kalian aman?",
    sending: "mengirim", failed: "Gagal terkirim", noService: "Tanpa layanan", chip: "HP terhubung",
    post: "Posko", team: "Tim", km: "Terpisah berkilo-kilometer",
    title: "Rencana keluarga", i1: "Titik kumpul", i2: "Kontak luar kota", i3: "Kartu medis", i4: "Covatom di semua HP",
    group: "Grup", full: "Sinyal penuh, pesan tak terkirim", delivered: "Terkirim ✓✓",
    annLabel: "PENGUMUMAN · PAK RT", ann1: "Air bersih di masjid", ann2: "jam 4 sore. Bawa wadah.",
    c1: "Tanpa internet", c2: "Tanpa pulsa", c3: "Tanpa BTS",
    wifi: "50–100 m · suara, foto, chat", bt: "estafet SOS & pesan singkat", lora: "hingga beberapa kilometer",
    gtitle: "Grup Darurat", invite: "Ajak", connected: "4 HP terhubung", a: "Tanpa akun", b: "Tanpa server",
    press: "Tekan sekali", received: "SOS diterima grup", meters: "meter", distance: "jarak", north: "U", direction: "arah", battery: "baterai",
    title1: "Absen", title2: "Kompas & Peta", n1: "Ayah", n2: "Ibu", n3: "Dika", n4: "Nenek", safe: "Aman", hurt: "Terluka", noAnswer: "Belum jawab",
    line: "Gratis untuk warga · tanpa akun · tanpa server",
  },
};

/** Names for a group of friends instead of a family. */
const FRIENDS = { n1: "Rina", n2: "Budi", n3: "Dika", n4: "Sari" };

type Recipe = { scenes: ((L: L) => FC<SceneProps>)[]; text?: L };
const FILMS: Record<string, Recipe> = {
  "no-signal-disaster": { scenes: [quake, failed, mesh, sos, finale] },
  "offline-messaging": { scenes: [failed, mesh, layers, (L) => group({ ...L, title: L.gtitle }), finale] },
  hiking: { scenes: [trail, (L) => group({ ...L, title: L.gtitle }), rollcall, sos, finale], text: FRIENDS },
  "lora-mesh": { scenes: [valley, layers, sos, finale] },
  "family-plan": { scenes: [home, (L) => group({ ...L, title: L.gtitle }), rollcall, sos, finale] },
  crowds: { scenes: [crowd, (L) => group({ ...L, title: L.gtitle }), rollcall, finale], text: FRIENDS },
  blackout: { scenes: [blackout, mesh, sos, finale] },
};

export const build = (key: string, lang: "en" | "id"): FC<SceneProps>[] => {
  const film = FILMS[key];
  if (!film) throw new Error(`unknown Covatom blog film: ${key}`);
  const L = { ...TEXT[lang], ...film.text };
  return film.scenes.map((make) => make(L));
};
