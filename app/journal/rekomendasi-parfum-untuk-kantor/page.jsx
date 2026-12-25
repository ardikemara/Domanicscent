import Link from "next/link";
import ArticleShell, { articleMetadata } from "@/components/ArticleShell";
import { getArticle } from "@/lib/journal";

const meta = getArticle("rekomendasi-parfum-untuk-kantor");

export const metadata = articleMetadata(meta);

const faqs = [
  {
    q: "Parfum apa yang cocok untuk kantor?",
    a: "Lily Wood untuk yang segar dan unisex, atau Whisper untuk floral lembut. Pakai 2 sampai 3 semprot.",
  },
  {
    q: "Parfum kantor untuk pria apa?",
    a: "Lily Wood, karena unisex dan segar. Oud Majesty bisa dipakai tipis untuk hari yang butuh kesan tegas.",
  },
  {
    q: "Parfum kantor untuk wanita apa?",
    a: "Whisper untuk floral vanilla yang lembut, atau Lily Wood untuk yang lebih segar.",
  },
  {
    q: "Kalau cuma mau beli satu untuk kerja, pilih yang mana?",
    a: "Lily Wood, karena paling fleksibel dipakai harian.",
  },
];

export default function Article() {
  return (
    <ArticleShell
      meta={meta}
      h1="Rekomendasi Parfum untuk Kantor"
      lead="Rekomendasi parfum untuk kantor dari Domanic: Lily Wood untuk harian, Whisper untuk yang suka lembut, dan Oud Majesty (tipis saja) untuk hari presentasi. Ketiganya extrait de parfum 50 ml, Rp 329.000."
      alt="Parfum kantor Domanic Lily Wood, Whisper, dan Oud Majesty di meja kerja"
      faqs={faqs}
      next={<>Belum yakin? Coba <Link href="/persona">kuis persona</Link>.</>}
    >
      <section className="infopage__item">
        <h2>Parfum mana untuk hari kerjamu?</h2>
        <table className="article__table">
          <thead>
            <tr><th>Kebutuhan</th><th>Pilihan</th><th>Aroma</th></tr>
          </thead>
          <tbody>
            <tr><td>Harian</td><td>Lily Wood</td><td>Litchi, bergamot, rose, cedar, vetiver</td></tr>
            <tr><td>Meeting, acara siang</td><td>Whisper</td><td>Pear, jasmine, vanilla, sandalwood</td></tr>
            <tr><td>Presentasi penting</td><td>Oud Majesty</td><td>Peach, wild rose, patchouli, oud</td></tr>
          </tbody>
        </table>
      </section>
      <section className="infopage__item">
        <h2>Lily Wood, pilihan paling aman</h2>
        <p>
          <Link href="/products/lily-wood">Lily Wood</Link> segar, unisex, dan tidak berat. Cocok dipakai dari pagi tanpa bikin ruangan penuh.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Whisper dan Oud Majesty</h2>
        <p>
          <Link href="/products/whisper">Whisper</Link> lembut dan anggun. <Link href="/products/oud-majesty">Oud Majesty</Link> lebih berani, jadi cukup 2 semprot. Detailnya di <Link href="/journal/parfum-untuk-meeting-dan-presentasi">parfum untuk meeting dan presentasi</Link>.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Sebelum beli</h2>
        <p>
          Baca <Link href="/journal/parfum-untuk-kantor-ber-ac">parfum untuk kantor ber-AC</Link> dan <Link href="/journal/etika-pakai-parfum-di-kantor">etika pakai parfum di kantor</Link>. Peta semua suasana ada di <Link href="/journal/parfum-sesuai-suasana">parfum sesuai suasana</Link>.
        </p>
      </section>
    </ArticleShell>
  );
}
