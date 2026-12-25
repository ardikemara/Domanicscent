import Link from "next/link";
import ArticleShell, { articleMetadata } from "@/components/ArticleShell";
import { getArticle } from "@/lib/journal";

const meta = getArticle("parfum-untuk-date-malam");

export const metadata = articleMetadata(meta);

const faqs = [
  {
    q: "Parfum apa yang cocok untuk kencan pertama?",
    a: "Yang lembut dan tidak terlalu berani, seperti Whisper. Velvet Rum kalau kamu ingin kesan hangat dan dalam.",
  },
  {
    q: "Di mana menyemprot parfum untuk date?",
    a: "Leher, belakang telinga, dan pergelangan. Area ini hangat sehingga aroma keluar pelan.",
  },
  {
    q: "Kapan menyemprotnya?",
    a: "Sekitar 30 menit sebelum bertemu, supaya yang tercium sudah middle dan base notes.",
  },
  {
    q: "Semakin banyak semprot semakin menarik?",
    a: "Tidak. Di jarak dekat, terlalu banyak malah bikin pusing. 2 sampai 3 semprot cukup.",
  },
];

export default function Article() {
  return (
    <ArticleShell
      meta={meta}
      h1="Parfum untuk Date Malam: Hangat, Dekat, dan Diingat"
      lead="Parfum untuk date sebaiknya hangat dan enak dicium dari dekat, bukan yang memenuhi satu restoran. Aroma gourmand, vanilla, dan kayu biasanya pas untuk suasana intim."
      alt="Pria memandang lampu kota di malam hari, menggambarkan parfum untuk date malam"
      faqs={faqs}
      next={<>Lanjut baca: <Link href="/journal/rekomendasi-parfum-untuk-kantor-date-dan-acara">rekomendasi parfum untuk kantor, date, dan acara</Link>.</>}
    >
      <section className="infopage__item">
        <h2>Parfum apa yang cocok untuk date?</h2>
        <table className="article__table">
          <thead>
            <tr><th>Suasana date</th><th>Pilihan</th><th>Kesan</th></tr>
          </thead>
          <tbody>
            <tr><td>Dinner intim</td><td>Velvet Rum</td><td>Hangat, manis, dalam</td></tr>
            <tr><td>Kencan sore atau pertama</td><td>Whisper</td><td>Lembut, anggun</td></tr>
            <tr><td>Acara malam berdua</td><td>Oud Majesty</td><td>Berani, magnetik</td></tr>
          </tbody>
        </table>
      </section>
      <section className="infopage__item">
        <h2>Kenapa gourmand enak di jarak dekat?</h2>
        <p>
          Vanilla, cokelat, dan tonka terasa hangat dan akrab. <Link href="/products/velvet-rum">Velvet Rum</Link> membuka dengan rum lalu turun ke kopi, dark chocolate, dan vanilla. Lebih jauh soal keluarga aroma ini di <Link href="/journal/parfum-gourmand">parfum gourmand</Link>.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Jangan nilai dari semprotan pertama</h2>
        <p>
          Wangi yang menemani sepanjang malam adalah <Link href="/journal/kamus-istilah-parfum#dry-down">dry down</Link>. Coba dulu di kulit sebelum hari H. Lihat juga <Link href="/journal/kenapa-wangi-parfum-beda-di-tiap-orang">kenapa wangi parfum beda di tiap orang</Link> dan <Link href="/journal/parfum-sesuai-suasana">panduan parfum sesuai suasana</Link>.
        </p>
      </section>

    </ArticleShell>
  );
}
