// Persona-page content, customer-facing, derived from the Sales Playbook.
// Mixed Indonesian + English, no em-dashes. Keyed by product slug.

export const personaContent = {
  "velvet-rum": {
    heroImg: "/images/hero-persona-velvet-photo.webp",
    heroEditorial: true,
    chartImg: "/images/chart-velvet.png",
    accent: "#6E5544",
    heroSub: "Buat kamu yang paling hidup pas malam udah sepi.",
    portrait:
      "Kamu tenang di luar, tapi ramai di kepala. Malam favoritmu: ngopi, baca sampai larut, mikir dalam-dalam. Nggak butuh jadi pusat perhatian, karena yang berkesan itu justru yang pelan. Wangimu bukan yang teriak masuk ruangan, tapi yang orang inget setelah kamu pergi.",
    occasionEditorial: true,
    occasion: [
      { label: "Me-time malam atau kerja fokus", img: "/images/occasion-velvet-photo-1.webp" },
      { label: "Dinner atau date yang tenang", img: "/images/occasion-velvet-photo-2.webp" },
      { label: "Event malam dan party", img: "/images/occasion-velvet-photo-3.webp" },
    ],
    pairs: [
      { slug: "lily-wood", note: "Lily Wood buat siang, Velvet Rum buat malam. Satu koleksi, dua mood." },
      { slug: "whisper", note: "Layer sama Whisper, dua-duanya harmonis berdampingan." },
    ],
    faq: [
      { q: "Kok harganya segini?", a: "Karena tiap batch dimaserasi 2 sampai 4 minggu setelah formula jadi, cara yang dipakai house kayak Le Labo. Kamu bayar buat waktu dan karakter, bukan cuma botol." },
      { q: "Takut nggak cocok di kulit?", a: "Coba di kulit dulu, semprot di pergelangan, tunggu 15 sampai 20 menit sampai dry down. Garansi 30 hari cuma buat paket rusak atau produk bermasalah, bukan soal selera wangi." },
    ],
    gift: "Cocok buat hadiah untuk orang yang intelektual dan introvert.",
  },

  "lily-wood": {
    heroImg: "/images/hero-persona-lily-photo.webp",
    heroEditorialLight: true,
    chartImg: "/images/chart-lily.png",
    accent: "#6E7A4F",
    heroSub: "Buat kamu yang nggak betah diam di satu tempat.",
    portrait:
      "Kamu nggak betah diam. Selalu ada tempat baru yang pengen didatengin, pengalaman yang pengen dicoba. Spontan, penasaran, gampang akrab sama siapa aja. Wangimu ikut ke mana pun kamu pergi, seger dan bebas kayak udara pagi habis hujan.",
    occasionEditorial: true,
    occasion: [
      { label: "Kerja siang di ruang ber-AC", img: "/images/occasion-lily-photo-1.webp" },
      { label: "Weekend dan aktivitas outdoor", img: "/images/occasion-lily-photo-2.webp" },
      { label: "Daily wear yang fleksibel", img: "/images/occasion-lily-photo-3.webp" },
    ],
    pairs: [
      { slug: "velvet-rum", note: "Lily Wood buat siang, Velvet Rum buat malam. Satu koleksi, dua mood." },
    ],
    faq: [
      { q: "Kok harganya segini?", a: "Karena tiap batch dimaserasi 2 sampai 4 minggu setelah formula jadi, dan notes-nya kompleks. Satu botol tahan lama, jadi kamu bayar buat proses, bukan kemasan." },
      { q: "Ragu, takut salah pilih?", a: "Lily Wood paling aman, seger dan fleksibel, gampang disukai hampir semua orang. Masih ragu? Ikut kuis persona dulu." },
    ],
    gift: "Blind buy paling aman kalau ragu. Cocok buat orang yang aktif dan adventurous.",
  },

  "whisper": {
    heroImg: "/images/hero-persona-whisper-photo.webp",
    heroEditorialBlush: true,
    chartImg: "/images/chart-whisper.png",
    accent: "#A98B86",
    heroSub: "Buat kamu yang anggun tanpa harus berusaha.",
    portrait:
      "Kamu anggun tanpa harus berusaha. Kalem, penuh kelas, dan orang ngerasa nyaman di dekatmu. Nggak perlu bersuara keras buat diingat. Wangimu halus dan feminin, hadir pelan tapi nempel di ingatan.",
    occasionEditorial: true,
    occasion: [
      { label: "Kerja siang di ruang ber-AC", img: "/images/occasion-whisper-photo-1.webp" },
      { label: "Meeting formal atau presentasi", img: "/images/occasion-whisper-photo-2.webp" },
      { label: "Acara spesial, siang ke malam", img: "/images/occasion-whisper-photo-3.webp" },
    ],
    pairs: [
      { slug: "oud-majesty", note: "Whisper buat daily, Oud Majesty buat special event. Keanggunan harian plus statement scent." },
      { slug: "velvet-rum", note: "Layer sama Velvet Rum, dua wangi yang harmonis berdampingan." },
    ],
    faq: [
      { q: "Kok harganya segini?", a: "Karena tiap batch dimaserasi 2 sampai 4 minggu setelah formula jadi, cara yang dipakai house kayak Le Labo. Kamu bayar buat waktu dan karakter, bukan cuma botol." },
      { q: "Takut nggak cocok di kulit?", a: "Coba di kulit dulu, semprot di pergelangan, tunggu 15 sampai 20 menit sampai dry down. Garansi 30 hari cuma buat paket rusak atau produk bermasalah, bukan soal selera wangi." },
    ],
    gift: "Cocok buat hadiah untuk orang yang elegan dan halus.",
  },

  "oud-majesty": {
    heroImg: "/images/hero-persona-oud-photo.webp",
    heroEditorialGraphite: true,
    chartImg: "/images/chart-oud.png",
    accent: "#4A4A52",
    heroSub: "Buat kamu yang masuk ruangan dan semua orang menoleh.",
    portrait:
      "Kamu masuk ruangan dan semua orang menoleh. Percaya diri, magnetik, berani ambil ruang. Bukan sombong, tapi hadirmu susah diabaikan. Wangimu bold dan sensual, sebuah statement yang nempel di ingatan.",
    occasionEditorial: true,
    occasion: [
      { label: "Meeting formal atau presentasi", img: "/images/occasion-oud-photo-1.webp" },
      { label: "Event malam dan party", img: "/images/occasion-oud-photo-2.webp" },
      { label: "Saat pengen jadi pusat perhatian", img: "/images/occasion-oud-photo-3.webp" },
    ],
    pairs: [
      { slug: "whisper", note: "Whisper buat daily, Oud Majesty buat special event." },
    ],
    faq: [
      { q: "Kok harganya segini?", a: "Karena tiap batch dimaserasi 2 sampai 4 minggu setelah formula jadi, dan notes-nya kompleks. Longevity-nya panjang, jadi kamu bayar buat proses, bukan cuma botol." },
      { q: "Takut nggak cocok di kulit?", a: "Coba di kulit dulu, semprot di pergelangan, tunggu 15 sampai 20 menit sampai dry down. Garansi 30 hari cuma buat paket rusak atau produk bermasalah, bukan soal selera wangi." },
    ],
    gift: "Statement gift, cocok buat orang berkarisma atau buat atasan.",
  },
};

export function getPersonaContent(slug) {
  return personaContent[slug];
}
