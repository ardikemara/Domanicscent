import Link from "next/link";
import ArticleShell, { articleMetadata } from "@/components/ArticleShell";
import { getArticle } from "@/lib/journal";

const meta = getArticle("kenapa-wangi-parfum-beda-di-tiap-orang");

export const metadata = articleMetadata(meta);

const faqs = [
  {
    q: "Kenapa parfum temanku wangi di dia tapi tidak di aku?",
    a: "Kulit kalian beda. Kadar minyak dan suhu memengaruhi notes mana yang menonjol.",
  },
  {
    q: "Kulit kering bikin parfum cepat hilang?",
    a: "Umumnya iya, karena minyak wangi kurang tertahan. Pelembap tanpa wangi sebelum parfum bisa membantu.",
  },
  {
    q: "Kenapa parfumku tercium beda dari hari ke hari?",
    a: "Cuaca, keringat, aktivitas, dan hidung yang sudah terbiasa bisa mengubah persepsimu.",
  },
  {
    q: "Bagaimana cara mencoba parfum yang benar?",
    a: "Coba di pergelangan, tunggu 15 sampai 20 menit, dan cium lagi setelah beberapa jam.",
  },
];

export default function Article() {
  return (
    <ArticleShell
      meta={meta}
      h1="Kenapa Wangi Parfum Beda di Tiap Orang?"
      lead="Wangi parfum beda di tiap orang karena skin chemistry, alias kondisi kulit masing-masing. Kadar minyak, kelembapan, suhu tubuh, dan lingkungan mengubah cara aroma menguap dan tercium."
      alt="Perempuan berjalan di ruang terang, menggambarkan wangi parfum di kulit"
      faqs={faqs}
      next={<>Lanjut baca: <Link href="/journal/apa-itu-sillage-dan-longevity">apa itu sillage dan longevity</Link>.</>}
    >
      <section className="infopage__item">
        <h2>Apa saja yang mengubah wangi di kulit?</h2>
        <table className="article__table">
          <thead>
            <tr><th>Faktor</th><th>Pengaruhnya</th></tr>
          </thead>
          <tbody>
            <tr><td>Kadar minyak kulit</td><td>Kulit berminyak cenderung menahan aroma lebih lama</td></tr>
            <tr><td>Suhu tubuh</td><td>Kulit hangat membuat aroma lebih cepat menyebar</td></tr>
            <tr><td>Cuaca</td><td>Panas tropis mempercepat penguapan</td></tr>
            <tr><td>pH dan pola makan</td><td>Bisa menggeser cara notes tercium</td></tr>
          </tbody>
        </table>
      </section>
      <section className="infopage__item">
        <h2>Apa itu skin chemistry?</h2>
        <p>
          <Link href="/journal/kamus-istilah-parfum#skin-chemistry">Skin chemistry</Link> (kimia kulit) adalah kondisi alami kulit yang membuat parfum yang sama bisa terasa berbeda. Karena itu review orang lain hanya titik awal.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Jadi, bagaimana memilihnya?</h2>
        <p>
          Coba di kulitmu sendiri dan nilai setelah aromanya tenang. Mulai dari karakter yang kamu suka lewat <Link href="/journal/cara-memilih-parfum-sesuai-kepribadian">cara memilih parfum sesuai kepribadian</Link>, lalu cocokkan dengan <Link href="/journal/parfum-sesuai-suasana">suasana pemakaianmu</Link>. Kalau untuk harian, lihat <Link href="/journal/parfum-untuk-kantor-ber-ac">parfum untuk kantor</Link>.
        </p>
      </section>

    </ArticleShell>
  );
}
