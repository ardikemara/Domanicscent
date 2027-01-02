// Config halaman Link-in-Bio (/bio, alias /instagram dan /tiktok).
// SEMUA isi kartu dikelola dari file ini: judul, subjudul, link, urutan
// (urutan array = urutan tampil), on/off, dan badge promo. Ganti promo atau
// susunan cukup edit di sini, tanpa nyentuh layout.
// Copy campuran Indonesia + English, no em-dash.

export const BIO_MOTTO = "Wear your identity.";

// Baris promo di bawah tombol utama. enabled: false buat sembunyiin.
export const bioPromo = {
  enabled: true,
  code: "DOMANIC10",
  text: "10% off + gratis ongkir order pertama",
};

// Tombol utama. style "primary" = di-highlight (cuma satu), "wa" = pakai ikon
// WhatsApp. Pesan awal WA beda dari tombol website biar ketahuan dari bio.
export const bioCards = [
  {
    id: "quiz",
    enabled: true,
    style: "primary",
    title: "Temukan Parfum Sesuai Kepribadianmu",
    sub: "Kuis 4 pertanyaan",
    href: "/persona",
  },
  {
    id: "blending",
    enabled: true,
    style: "card",
    title: "Main Domanic Blending",
    sub: "Game meracik parfum, 60 detik",
    href: "/blending",
  },
  {
    id: "wa",
    enabled: true,
    style: "wa",
    title: "Tanya dulu via WhatsApp",
    sub: null,
    href:
      "https://wa.me/6285871007891?text=" +
      encodeURIComponent("Halo Domanic, saya dari link bio. Mau tanya soal parfumnya."),
  },
  {
    id: "lacak",
    enabled: false, // nyalakan begitu halaman Lacak Order jadi
    style: "card",
    title: "Lacak Order",
    sub: null,
    href: "/lacak",
  },
];

// Cover: foto botol asli (hero artikel extrait), dipakai ulang.
export const BIO_COVER = "/images/journal/extrait-artikel-hero.webp";

// 4 parfum langsung ke PDP, tampil sebagai foto suasana persona (nama, persona,
// harga diambil dari lib/products).
export const bioProducts = [
  { slug: "velvet-rum", image: "/images/mosaic/v-m1.webp" },
  { slug: "lily-wood", image: "/images/mosaic/l-m1.webp" },
  { slug: "whisper", image: "/images/mosaic/w-m1.webp" },
  { slug: "oud-majesty", image: "/images/mosaic/o-m1.webp" },
];

// 3 artikel journal pilihan (judul dan foto diambil dari lib/journal).
export const bioJournalSlugs = [
  "cara-memilih-parfum-sesuai-kepribadian",
  "parfum-sesuai-suasana",
  "cara-pakai-parfum-biar-tahan-lama",
];

// Baris link tipis di bawah: journal dan ajakan affiliate (komisi 15%).
export const bioRows = [
  { id: "journal", title: "Baca Journal", sub: "Lihat semua artikel", href: "/journal" },
  { id: "affiliate", title: "Jadi Affiliate", sub: "Komisi 15% tiap penjualan", href: "/affiliate/daftar" },
];

// Tambahkan UTM sesuai sumber ke link internal, biar kebaca di GA4 dari
// pintu mana traffic masuk. Link eksternal (wa.me) dibiarkan bersih.
export function withBioUtm(href, source) {
  if (!href || !href.startsWith("/")) return href;
  const sep = href.includes("?") ? "&" : "?";
  const [path, hash] = href.split("#");
  const utm = `${sep}utm_source=${source}&utm_medium=bio`;
  return hash ? `${path}${utm}#${hash}` : `${path}${utm}`;
}
