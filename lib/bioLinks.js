// Config halaman Link-in-Bio (/bio, alias /instagram dan /tiktok).
// SEMUA isi kartu dikelola dari file ini: judul, subjudul, link, urutan
// (urutan array = urutan tampil), on/off, dan badge promo. Ganti promo atau
// susunan cukup edit di sini, tanpa nyentuh layout.
// Copy campuran Indonesia + English, no em-dash.

export const BIO_HANDLE = "@domanic.scent";
export const BIO_TAGLINE = "Extrait de parfum, dibikin pelan di Indonesia.";

// Kartu utama + list. style:
// - "primary": kartu CTA utama yang di-highlight (cuma satu)
// - "card": kartu besar biasa
// - "row": baris list ramping
export const bioCards = [
  {
    id: "quiz",
    enabled: true,
    style: "primary",
    title: "Temukan Parfum Sesuai Kepribadianmu",
    sub: "Kuis 4 pertanyaan. Hasilnya kami kirim ke emailmu.",
    href: "/persona",
    badge: null,
  },
  {
    id: "shop",
    enabled: true,
    style: "card",
    title: "Belanja Parfum",
    sub: "4 extrait de parfum, Rp 329.000 / 50 ml",
    href: "/#collection",
    badge: "DOMANIC10: 10% off + gratis ongkir order pertama",
  },
  {
    id: "lacak",
    enabled: false, // nyalakan begitu halaman Lacak Order jadi
    style: "row",
    title: "Lacak Order",
    sub: null,
    href: "/lacak",
    badge: null,
  },
  {
    id: "wa",
    enabled: false, // isi nomor WA dulu (62xxx tanpa +), lalu set true
    style: "row",
    title: "Hubungi Kami (WhatsApp)",
    sub: null,
    href: "https://wa.me/620000000000",
    badge: null,
  },
];

// Chip 4 parfum langsung ke PDP (nama diambil dari lib/products).
export const bioProductSlugs = ["velvet-rum", "lily-wood", "whisper", "oud-majesty"];

// 3 artikel journal pilihan (terbaik untuk pembaca baru dari sosmed).
export const bioJournalSlugs = [
  "cara-memilih-parfum-sesuai-kepribadian",
  "maserasi-parfum",
  "parfum-fresh",
];

// Banner bawah: ajakan jadi affiliate (komisi 15%).
export const bioAffiliate = {
  enabled: true,
  title: "Jadi Affiliate Domanic",
  sub: "Komisi 15% dari tiap penjualan lewat link kamu.",
  href: "/affiliate/daftar",
};

// Tambahkan UTM sesuai sumber ke link internal, biar kebaca di GA4 dari
// pintu mana traffic masuk. Link eksternal (wa.me) dibiarkan bersih.
export function withBioUtm(href, source) {
  if (!href || !href.startsWith("/")) return href;
  const sep = href.includes("?") ? "&" : "?";
  const [path, hash] = href.split("#");
  const utm = `${sep}utm_source=${source}&utm_medium=bio`;
  return hash ? `${path}${utm}#${hash}` : `${path}${utm}`;
}
