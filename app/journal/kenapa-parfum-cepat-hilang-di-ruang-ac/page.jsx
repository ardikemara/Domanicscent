import Link from "next/link";
import ArticleShell, { articleMetadata } from "@/components/ArticleShell";
import { getArticle } from "@/lib/journal";

const meta = getArticle("kenapa-parfum-cepat-hilang-di-ruang-ac");

export const metadata = articleMetadata(meta);

const faqs = [
  {
    q: "Apakah AC bikin parfum cepat hilang?",
    a: "Udara kering membuat kulit kering, dan kulit kering kurang menahan minyak wangi.",
  },
  {
    q: "Kenapa aku tidak mencium parfumku sendiri?",
    a: "Hidung cepat terbiasa dengan aroma yang terus ada. Orang lain mungkin masih menciumnya.",
  },
  {
    q: "Bagaimana biar lebih awet?",
    a: "Pakai pelembap tanpa wangi sebelum parfum, dan jangan gosok pergelangan.",
  },
  {
    q: "Apakah extrait de parfum lebih tahan di ruang AC?",
    a: "Umumnya iya, karena konsentrasi minyak wanginya paling tinggi.",
  },
];

export default function Article() {
  return (
    <ArticleShell
      meta={meta}
      h1="Kenapa Parfum Cepat Hilang di Ruang AC?"
      lead="Parfum terasa cepat hilang di ruang AC karena dua hal: AC membuat udara dan kulit lebih kering, dan hidungmu cepat terbiasa dengan wangimu sendiri. Kadang parfumnya masih ada, kamu saja yang sudah tidak sadar."
      alt="Perempuan berjalan di ruang terang, menggambarkan wangi parfum di ruang ber-AC"
      faqs={faqs}
      next={<>Lanjut baca: <Link href="/journal/parfum-untuk-kantor-ber-ac">parfum untuk kantor ber-AC</Link>.</>}
    >
      <section className="infopage__item">
        <h2>Apa penyebabnya?</h2>
        <table className="article__table">
          <thead>
            <tr><th>Penyebab</th><th>Yang bisa dilakukan</th></tr>
          </thead>
          <tbody>
            <tr><td>Kulit kering karena AC</td><td>Pelembap tanpa wangi dulu</td></tr>
            <tr><td>Hidung sudah terbiasa</td><td>Jangan langsung tambah semprot</td></tr>
            <tr><td>Parfum digosok</td><td>Semprot, biarkan kering sendiri</td></tr>
            <tr><td>Konsentrasi ringan</td><td>Pilih yang lebih pekat</td></tr>
          </tbody>
        </table>
      </section>
      <section className="infopage__item">
        <h2>Perlu semprot ulang?</h2>
        <p>
          Tanya dulu orang terdekat sebelum menambah. Di ruang tertutup, tambahan yang tidak perlu cepat mengganggu. Baca <Link href="/journal/etika-pakai-parfum-di-kantor">etika pakai parfum di kantor</Link>.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Pilih yang awet tapi sopan</h2>
        <p>
          <Link href="/journal/apa-itu-extrait-de-parfum">Extrait de parfum</Link> paling pekat. Pilihan kantornya ada di <Link href="/journal/rekomendasi-parfum-untuk-kantor">rekomendasi parfum untuk kantor</Link>. Kulit tiap orang beda, istilahnya <Link href="/journal/kamus-istilah-parfum#skin-chemistry">skin chemistry</Link>.
        </p>
      </section>
    </ArticleShell>
  );
}
