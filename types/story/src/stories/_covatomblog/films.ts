// The Covatom blog films: which scenes each film uses, and the on-screen text in each language.
// One story folder per film and language (covatom-blog-<key>-<lang>) holds its narration (story.json)
// and builds its scenes here, so both languages share the same pictures.
import type { FC } from "react";
import type { SceneProps } from "../../lib/Story";
import { blackout, bridge, crowd, failed, far, finale, flood, group, home, layers, mesh, offmap, quake, rollcall, sea, snow, battery, sos, ticks, trail, username, valley, walkie, type L } from "./scenes";

export const TEXT: Record<"en" | "id", L> = {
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
    press: "Hold for 3 seconds", received: "SOS sent to the group", meters: "metres", distance: "distance", north: "N", direction: "direction", battery: "battery",
    title1: "Roll call", title2: "Compass & map", n1: "Dad", n2: "Mum", n3: "Dika", n4: "Grandma", safe: "Safe", hurt: "Injured", noAnswer: "No answer",
    line: "Free for everyone · no account · no server",
    floodHead: "The water is rising", mapHead: "Download it first", omTitle: "Offline map", mapDl: "Downloading map",
    cityA: "Home", cityB: "Another city", farTop: "Open Nostr relays", farEnd: "Sealed: relays can't read it",
    mapTitle: "SOS · Rina", mapLink: "Open in Google Maps",
    unTitle: "Who are you?", handle: "rina", qr: "or scan my QR", noPhone: "No phone number", noEmail: "No email, no account",
    sentW: "Sent", deliveredW: "Delivered", readW: "Read", msg3: "Call me later", rrLabel: "Read receipts",
    ticksTop: "Delivered and read", ticksEnd: "Off: only “delivered”",
    br1: "One phone has internet", br2: "It carries everyone's texts",
    wkAir: "Over the air", wkAirSub: "Instant · phones close by", wkNet: "Over the internet", wkNetSub: "1–3 seconds later · any distance",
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
    press: "Tahan 3 detik", received: "SOS diterima grup", meters: "meter", distance: "jarak", north: "U", direction: "arah", battery: "baterai",
    title1: "Absen", title2: "Kompas & Peta", n1: "Ayah", n2: "Ibu", n3: "Dika", n4: "Nenek", safe: "Aman", hurt: "Terluka", noAnswer: "Belum jawab",
    line: "Gratis untuk warga · tanpa akun · tanpa server",
    floodHead: "Air terus naik", mapHead: "Unduh dulu petanya", omTitle: "Peta offline", mapDl: "Mengunduh peta",
    cityA: "Rumah", cityB: "Kota lain", farTop: "Relay Nostr terbuka", farEnd: "Terkunci: relay tak bisa baca",
    mapTitle: "SOS · Rina", mapLink: "Buka di Google Maps",
    unTitle: "Siapa namamu?", handle: "rina", qr: "atau pindai QR-ku", noPhone: "Tanpa nomor HP", noEmail: "Tanpa email, tanpa akun",
    sentW: "Terkirim", deliveredW: "Sampai", readW: "Dibaca", msg3: "Nanti telepon ya", rrLabel: "Tanda dibaca",
    ticksTop: "Sampai dan dibaca", ticksEnd: "Mati: cuma “sampai”",
    br1: "Satu HP punya internet", br2: "Pesan semua orang dititipkan",
    wkAir: "Lewat udara", wkAirSub: "Langsung · HP yang dekat", wkNet: "Lewat internet", wkNetSub: "Telat 1–3 detik · sejauh apa pun",
  },
};

/** Names for a group of friends instead of a family. */
export const FRIENDS = { n1: "Rina", n2: "Budi", n3: "Dika", n4: "Sari" };

type Recipe = { scenes: ((L: L) => FC<SceneProps>)[]; text?: L; en?: L; id?: L };
const FILMS: Record<string, Recipe> = {
  "no-signal-disaster": { scenes: [quake, failed, mesh, sos, finale] },
  "offline-messaging": { scenes: [failed, mesh, layers, (L) => group({ ...L, title: L.gtitle }), finale] },
  hiking: { scenes: [trail, (L) => group({ ...L, title: L.gtitle }), rollcall, sos, finale], text: FRIENDS },
  "lora-mesh": { scenes: [valley, layers, sos, finale] },
  "family-plan": { scenes: [home, (L) => group({ ...L, title: L.gtitle }), rollcall, sos, finale] },
  crowds: { scenes: [crowd, (L) => group({ ...L, title: L.gtitle }), rollcall, finale], text: FRIENDS },
  blackout: { scenes: [blackout, mesh, sos, finale] },
  "nostr-explained": { scenes: [far, username, mesh, finale] },
  "no-phone-number": { scenes: [username, far, (L) => group({ ...L, title: L.gtitle }), finale] },
  "walkie-modes": { scenes: [walkie, (L) => far({ ...L, kind: "voice" }), mesh, finale],
    en: { farEnd: "~0.3 MB a minute" }, id: { farEnd: "~0,3 MB per menit" } },
  "internet-bridge": { scenes: [failed, bridge, far, finale] },
  "read-receipts": { scenes: [far, ticks, finale],
    en: { farEnd: "✓✓ Delivered" }, id: { farEnd: "✓✓ Sampai" } },
  "far-sos": { scenes: [sos, (L) => far({ ...L, kind: "sos" }), mesh, finale],
    en: { farEnd: "Location + map link" }, id: { farEnd: "Lokasi + link peta" } },
  earthquake: { scenes: [quake, home, sos, finale],
    en: { title: "Before the quake", i1: "Bolt heavy furniture", i2: "Drop, cover, hold on", i3: "Meeting point", i4: "Covatom on every phone" },
    id: { title: "Sebelum gempa", i1: "Ikat lemari berat", i2: "Merunduk, lindungi kepala", i3: "Titik kumpul", i4: "Covatom di semua HP" } },
  flood: { scenes: [flood, mesh, sos, rollcall, finale] },
  typhoon: { scenes: [flood, home, (L) => group({ ...L, title: L.gtitle }), sos, finale],
    en: { floodHead: "Storm warning tonight", title: "Before the storm", i1: "Warnings on", i2: "Phones charged", i3: "Offline map", i4: "Covatom on every phone" },
    id: { floodHead: "Peringatan cuaca ekstrem", title: "Sebelum badai", i1: "Pantau BMKG", i2: "HP terisi penuh", i3: "Peta offline", i4: "Covatom di semua HP" } },
  "go-bag": { scenes: [home, blackout, (L) => group({ ...L, title: L.gtitle }), finale],
    en: { title: "The go-bag", i1: "Water and food", i2: "Torch and whistle", i3: "Power bank", i4: "Covatom set up" },
    id: { title: "Tas siaga", i1: "Air dan makanan", i2: "Senter dan peluit", i3: "Power bank", i4: "Covatom siap" } },
  "offline-maps": { scenes: [trail, offmap, rollcall, finale], text: FRIENDS },
  "sos-no-signal": { scenes: [failed, sos, layers, finale] },
  "camping-kids": { scenes: [trail, (L) => group({ ...L, title: L.gtitle }), rollcall, sos, finale],
    en: { n1: "Mum", n2: "Dad", n3: "Ayu", n4: "Bima" }, id: { n1: "Ibu", n2: "Ayah", n3: "Ayu", n4: "Bima" } },
  "sar-volunteers": { scenes: [quake, valley, rollcall, sos, finale],
    en: { title1: "Team check-in", n1: "Team 1", n2: "Team 2", n3: "Team 3", n4: "Team 4", hurt: "Casualties", noAnswer: "No word" },
    id: { title1: "Lapor tim", n1: "Tim 1", n2: "Tim 2", n3: "Tim 3", n4: "Tim 4", hurt: "Ada korban", noAnswer: "Belum kabar" } },
  "walkie-howto": { scenes: [trail, walkie, (L) => group({ ...L, title: L.gtitle }), finale], text: FRIENDS },
  "radio-choice": { scenes: [layers, mesh, valley, finale] },
  "command-post": { scenes: [quake, valley, home, rollcall, finale],
    en: { title: "At the post", i1: "One announcement board", i2: "Check-in by area", i3: "Laptop joins by browser", i4: "Missing people list",
      title1: "Area check-in", n1: "Block A", n2: "Block B", n3: "Block C", n4: "Block D", hurt: "Need help", noAnswer: "No word" },
    id: { title: "Di posko", i1: "Satu papan pengumuman", i2: "Lapor per RT", i3: "Laptop lewat browser", i4: "Daftar orang hilang",
      title1: "Lapor per RT", n1: "RT 01", n2: "RT 02", n3: "RT 03", n4: "RT 04", hurt: "Butuh bantuan", noAnswer: "Belum kabar" } },
  "ski-group": { scenes: [snow, (L) => group({ ...L, title: L.gtitle }), sos, finale], text: FRIENDS,
    en: { gtitle: "Ski group" }, id: { gtitle: "Grup Ski" } },
  ferry: { scenes: [sea, (L) => group({ ...L, title: L.gtitle }), rollcall, finale], text: FRIENDS,
    en: { seaLine: "Out at sea, still talking", gtitle: "Ferry group" }, id: { seaLine: "Di tengah laut, tetap ngobrol", gtitle: "Grup Kapal" } },
  abroad: { scenes: [far, username, (L) => group({ ...L, title: L.gtitle }), finale], text: FRIENDS,
    en: { cityA: "Abroad", cityB: "Home", gtitle: "Trip group" }, id: { cityA: "Luar negeri", cityB: "Rumah", gtitle: "Grup Jalan-jalan" } },
  "battery-days": { scenes: [blackout, battery, sos, finale],
    en: { btHead: "Make it last", bt1: "Battery saver", bt2: "Screen dimmed", bt3: "Other apps closed", d1: "Day 1", d2: "Day 2", d3: "Day 3" },
    id: { btHead: "Bikin awet", bt1: "Mode hemat baterai", bt2: "Layar diredupkan", bt3: "App lain ditutup", d1: "Hari 1", d2: "Hari 2", d3: "Hari 3" } },
};

export const build = (key: string, lang: "en" | "id"): FC<SceneProps>[] => {
  const film = FILMS[key];
  if (!film) throw new Error(`unknown Covatom blog film: ${key}`);
  const L = { ...TEXT[lang], ...film.text, ...film[lang] };
  return film.scenes.map((make) => make(L));
};
