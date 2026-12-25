import Link from "next/link";
import ArticleShell, { articleMetadata } from "@/components/ArticleShell";
import { getArticle } from "@/lib/journal";

const meta = getArticle("parfum-sesuai-suasana");

export const metadata = articleMetadata(meta);

const faqs = [
  {
    q: "Parfum harus beda untuk tiap acara?",
    a: "Tidak harus. Satu parfum yang cocok sudah cukup buat memulai. Kalau mau dua, ambil satu yang ringan untuk siang dan satu yang lebih dalam untuk malam.",
  },
  {
    q: "Berapa semprot untuk di dalam ruangan?",
    a: "Mulai dari 2 sampai 3 semprot di leher dan pergelangan. Extrait de parfum pekat, jadi tambah hanya kalau memang perlu.",
  },
  {
    q: "Parfum apa yang paling aman untuk semua suasana?",
    a: "Lily Wood, karena segar, unisex, dan gampang diterima. Cocok untuk kerja maupun weekend.",
  },
  {
    q: "Bagaimana cara tahu parfum cocok di kulitku?",
    a: "Semprot di pergelangan, tunggu 15 sampai 20 menit sampai dry down, baru nilai. Kertas tester tidak cukup.",
  },
];

export default function Article() {
  return (
    <ArticleShell
      meta={meta}
      h1="Parfum Sesuai Suasana: Panduan untuk Kantor, Date, dan Acara"
      lead="Parfum sesuai suasana artinya memilih aroma berdasarkan di mana kamu berada dan seberapa dekat orang lain denganmu. Ruang ber-AC minta wangi yang bersih dan lembut, date malam minta yang hangat dan dekat, acara ramai memberi ruang buat yang berani."
      alt="Suasana kota di malam hari, menggambarkan memilih parfum sesuai suasana"
      faqs={faqs}
      next={<>Lanjut baca: <Link href="/journal/rekomendasi-parfum-untuk-kantor-date-dan-acara">rekomendasi parfum untuk kantor, date, dan acara</Link>.</>}
    >
      <section className="infopage__item">
        <h2>Parfum apa untuk suasana apa?</h2>
        <table className="article__table">
          <thead>
            <tr><th>Suasana</th><th>Karakter yang pas</th><th>Domanic</th></tr>
          </thead>
          <tbody>
            <tr><td>Kantor ber-AC</td><td>Segar, lembut, sopan</td><td>Lily Wood, Whisper</td></tr>
            <tr><td>Meeting atau presentasi</td><td>Rapi dan berkarakter</td><td>Whisper, Oud Majesty</td></tr>
            <tr><td>Date atau dinner</td><td>Hangat, dekat, intim</td><td>Velvet Rum</td></tr>
            <tr><td>Party atau event malam</td><td>Bold, terasa di keramaian</td><td>Velvet Rum, Oud Majesty</td></tr>
            <tr><td>Weekend atau outdoor</td><td>Fresh dan ringan</td><td>Lily Wood</td></tr>
          </tbody>
        </table>
      </section>
      <section className="infopage__item">
        <h2>Kantor dan meeting</h2>
        <p>
          Di ruang tertutup, orang tidak bisa menghindari wangimu. Pilih yang halus dan pakai secukupnya. Panduan lengkapnya ada di <Link href="/journal/parfum-untuk-kantor-ber-ac">parfum untuk kantor ber-AC</Link>.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Date dan acara malam</h2>
        <p>
          Malam memberi ruang untuk aroma gourmand, woody, dan oud yang lebih dalam. Baca <Link href="/journal/parfum-untuk-date-malam">parfum untuk date malam</Link>, atau bandingkan <Link href="/journal/parfum-malam-dan-parfum-pagi">parfum malam dan parfum pagi</Link>.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Kenapa hasilnya bisa beda di tiap orang?</h2>
        <p>
          Kulit, suhu, dan cuaca ikut mengubah wangi. Penjelasannya di <Link href="/journal/kenapa-wangi-parfum-beda-di-tiap-orang">kenapa wangi parfum beda di tiap orang</Link>, dan soal jangkauan serta ketahanan ada di <Link href="/journal/apa-itu-sillage-dan-longevity">sillage dan longevity</Link>.
        </p>
      </section>

    </ArticleShell>
  );
}
