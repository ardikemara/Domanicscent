import Link from "next/link";
import ArticleShell, { articleMetadata } from "@/components/ArticleShell";
import { getArticle } from "@/lib/journal";

const meta = getArticle("apa-itu-sillage-dan-longevity");

export const metadata = articleMetadata(meta);

const faqs = [
  {
    q: "Apa bedanya sillage dan projection?",
    a: "Projection adalah pancaran wangi saat kamu diam. Sillage adalah jejak yang tertinggal saat kamu bergerak.",
  },
  {
    q: "Longevity bagus itu berapa lama?",
    a: "Tergantung konsentrasi, base notes, kulit, dan cuaca. Extrait de parfum umumnya paling tahan.",
  },
  {
    q: "Sillage besar selalu lebih bagus?",
    a: "Tidak. Untuk kantor dan date, sillage yang dekat justru lebih nyaman.",
  },
  {
    q: "Kenapa aku tidak mencium parfumku sendiri?",
    a: "Hidung cepat terbiasa dengan aroma yang terus ada. Orang lain mungkin masih menciumnya.",
  },
];

export default function Article() {
  return (
    <ArticleShell
      meta={meta}
      h1="Apa Itu Sillage dan Longevity Parfum?"
      lead="Sillage adalah jejak wangi yang tertinggal saat kamu lewat. Longevity adalah berapa lama parfum bertahan di kulit. Satu soal jarak, satu soal waktu."
      alt="Suasana kota di malam hari, menggambarkan jejak aroma parfum"
      faqs={faqs}
      next={<>Lanjut baca: <Link href="/journal/parfum-sesuai-suasana">parfum sesuai suasana</Link>.</>}
    >
      <section className="infopage__item">
        <h2>Apa bedanya sillage dan longevity?</h2>
        <table className="article__table">
          <thead>
            <tr><th>Istilah</th><th>Artinya</th><th>Pertanyaannya</th></tr>
          </thead>
          <tbody>
            <tr><td>Sillage</td><td>Jejak aroma di udara</td><td>Seberapa jauh tercium?</td></tr>
            <tr><td>Longevity</td><td>Ketahanan di kulit</td><td>Seberapa lama bertahan?</td></tr>
            <tr><td>Projection</td><td>Pancaran saat diam</td><td>Seberapa kuat di sekitarmu?</td></tr>
          </tbody>
        </table>
        <p>
          Definisi lengkapnya ada di kamus: <Link href="/journal/kamus-istilah-parfum#sillage">sillage</Link> dan <Link href="/journal/kamus-istilah-parfum#longevity">longevity</Link>.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Apa yang memengaruhi longevity?</h2>
        <p>
          Konsentrasi, base notes, kulit, dan cuaca. Itu sebabnya <Link href="/journal/perbedaan-edp-dan-edt">EDP dan EDT</Link> beda ketahanannya, dan kenapa <Link href="/journal/kenapa-wangi-parfum-beda-di-tiap-orang">wanginya beda di tiap orang</Link>.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Mana yang kamu butuhkan?</h2>
        <p>
          Untuk <Link href="/journal/parfum-untuk-kantor-ber-ac">kantor</Link> pilih sillage yang sopan. Untuk acara malam, sillage lebih besar tidak masalah. Lihat <Link href="/journal/rekomendasi-parfum-untuk-kantor-date-dan-acara">rekomendasi parfum per suasana</Link>.
        </p>
      </section>

    </ArticleShell>
  );
}
