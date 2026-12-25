import Link from "next/link";
import ArticleShell, { articleMetadata } from "@/components/ArticleShell";
import { getArticle } from "@/lib/journal";

const meta = getArticle("rekomendasi-parfum-untuk-kantor-date-dan-acara");

export const metadata = articleMetadata(meta);

const faqs = [
  {
    q: "Parfum apa yang cocok untuk kantor?",
    a: "Lily Wood untuk yang segar dan unisex, atau Whisper untuk floral lembut. Pakai 2 sampai 3 semprot.",
  },
  {
    q: "Parfum apa yang cocok untuk date?",
    a: "Velvet Rum. Aroma rum, kopi, dan dark chocolate dengan dasar vanilla yang hangat, enak di jarak dekat.",
  },
  {
    q: "Parfum apa yang cocok untuk kondangan atau pesta?",
    a: "Oud Majesty kalau ingin bold, Whisper kalau ingin anggun dan tidak terlalu menonjol.",
  },
  {
    q: "Kalau cuma mau beli satu, pilih yang mana?",
    a: "Lily Wood paling fleksibel untuk dipakai harian. Kalau lebih sering keluar malam, Velvet Rum.",
  },
];

export default function Article() {
  return (
    <ArticleShell
      meta={meta}
      h1="Rekomendasi Parfum untuk Kantor, Date, dan Acara"
      lead="Rekomendasi singkatnya: Lily Wood atau Whisper untuk kantor, Velvet Rum untuk date, Oud Majesty untuk acara di mana kamu ingin terlihat. Keempatnya extrait de parfum Domanic 50 ml, Rp 329.000."
      alt="Suasana dermaga di siang hari, menggambarkan rekomendasi parfum sesuai suasana"
      faqs={faqs}
      next={<>Belum yakin? Coba <Link href="/persona">kuis persona</Link> untuk melihat mana yang paling kamu.</>}
    >
      <section className="infopage__item">
        <h2>Parfum mana untuk suasanamu?</h2>
        <table className="article__table">
          <thead>
            <tr><th>Kebutuhan</th><th>Pilihan</th><th>Aroma</th></tr>
          </thead>
          <tbody>
            <tr><td>Kantor, harian</td><td>Lily Wood</td><td>Litchi, bergamot, rose, cedar, vetiver</td></tr>
            <tr><td>Kantor, meeting, acara siang</td><td>Whisper</td><td>Pear, jasmine, vanilla, sandalwood</td></tr>
            <tr><td>Date dan dinner</td><td>Velvet Rum</td><td>Rum, kopi, dark chocolate, vanilla</td></tr>
            <tr><td>Pesta, jadi pusat perhatian</td><td>Oud Majesty</td><td>Peach, wild rose, patchouli, oud</td></tr>
          </tbody>
        </table>
      </section>
      <section className="infopage__item">
        <h2>Untuk kantor</h2>
        <p>
          <Link href="/products/lily-wood">Lily Wood</Link> segar dan tidak berat. <Link href="/products/whisper">Whisper</Link> lembut dan feminin, pas juga untuk presentasi. Detailnya di <Link href="/journal/parfum-untuk-kantor-ber-ac">parfum untuk kantor ber-AC</Link>.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Untuk date</h2>
        <p>
          <Link href="/products/velvet-rum">Velvet Rum</Link> hangat dan dekat, wangi yang diingat tanpa perlu berteriak. Lihat juga <Link href="/journal/parfum-untuk-date-malam">parfum untuk date malam</Link>.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Untuk acara</h2>
        <p>
          <Link href="/products/oud-majesty">Oud Majesty</Link> bold dan magnetik, cocok untuk event malam. Kalau acaranya formal dan tenang, <Link href="/products/whisper">Whisper</Link> lebih aman.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Kenapa extrait de parfum?</h2>
        <p>
          Extrait punya konsentrasi paling tinggi, jadi tidak perlu sering disemprot ulang. Domanic juga dimaserasi (resting) 2 sampai 4 minggu. Lihat peta lengkapnya di <Link href="/journal/parfum-sesuai-suasana">parfum sesuai suasana</Link> dan <Link href="/journal/apa-itu-extrait-de-parfum">apa itu extrait de parfum</Link>.
        </p>
      </section>

    </ArticleShell>
  );
}
