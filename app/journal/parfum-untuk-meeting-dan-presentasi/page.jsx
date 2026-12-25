import Link from "next/link";
import ArticleShell, { articleMetadata } from "@/components/ArticleShell";
import { getArticle } from "@/lib/journal";

const meta = getArticle("parfum-untuk-meeting-dan-presentasi");

export const metadata = articleMetadata(meta);

const faqs = [
  {
    q: "Parfum apa yang cocok untuk presentasi?",
    a: "Whisper kalau ingin tenang dan anggun, Oud Majesty kalau ingin lebih tegas. Cukup 2 semprot.",
  },
  {
    q: "Kapan menyemprot sebelum meeting?",
    a: "Sekitar 30 menit sebelumnya, supaya wanginya sudah tenang saat mulai.",
  },
  {
    q: "Parfum apa untuk interview kerja?",
    a: "Yang lembut dan tidak mencolok, seperti Whisper atau Lily Wood, dalam jumlah sedikit.",
  },
  {
    q: "Perlu semprot ulang sebelum meeting sore?",
    a: "Kalau masih tercium di kulit, tidak perlu. Kalau sudah hilang, satu semprot di luar ruangan cukup.",
  },
];

export default function Article() {
  return (
    <ArticleShell
      meta={meta}
      h1="Parfum untuk Meeting dan Presentasi"
      lead="Parfum untuk meeting sebaiknya rapi dan berkarakter, tapi tidak mendahului kamu masuk ruangan. Whisper untuk kesan tenang, Oud Majesty (tipis) untuk kesan tegas."
      alt="Pria berdiri di balkon gedung, menggambarkan percaya diri sebelum presentasi"
      faqs={faqs}
      next={<>Lanjut baca: <Link href="/journal/etika-pakai-parfum-di-kantor">etika pakai parfum di kantor</Link>.</>}
    >
      <section className="infopage__item">
        <h2>Parfum apa untuk tiap jenis meeting?</h2>
        <table className="article__table">
          <thead>
            <tr><th>Situasi</th><th>Pilihan</th><th>Kesan</th></tr>
          </thead>
          <tbody>
            <tr><td>Meeting internal</td><td>Lily Wood</td><td>Segar, santai</td></tr>
            <tr><td>Interview atau ketemu klien</td><td>Whisper</td><td>Tenang, anggun</td></tr>
            <tr><td>Presentasi besar</td><td>Oud Majesty</td><td>Tegas, magnetik</td></tr>
          </tbody>
        </table>
      </section>
      <section className="infopage__item">
        <h2>Kenapa jumlahnya harus sedikit?</h2>
        <p>
          Di ruang meeting jarak orang dekat dan udaranya terbatas. <Link href="/products/oud-majesty">Oud Majesty</Link> punya dasar oud yang kuat, jadi 2 semprot sudah terasa. <Link href="/products/whisper">Whisper</Link> lebih halus.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Coba dulu sebelum hari penting</h2>
        <p>
          Jangan coba parfum baru pas hari H. Nilai <Link href="/journal/kamus-istilah-parfum#dry-down">dry down</Link>-nya dulu di kulit. Lihat juga <Link href="/journal/rekomendasi-parfum-untuk-kantor">rekomendasi parfum untuk kantor</Link> dan <Link href="/journal/parfum-sesuai-suasana">parfum sesuai suasana</Link>.
        </p>
      </section>
    </ArticleShell>
  );
}
