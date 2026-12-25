import Link from "next/link";
import ArticleShell, { articleMetadata } from "@/components/ArticleShell";
import { getArticle } from "@/lib/journal";

const meta = getArticle("etika-pakai-parfum-di-kantor");

export const metadata = articleMetadata(meta);

const faqs = [
  {
    q: "Boleh semprot parfum di meja kerja?",
    a: "Sebaiknya jangan. Partikelnya sampai ke orang di sekitar. Semprot di toilet atau sebelum berangkat.",
  },
  {
    q: "Berapa semprot yang sopan?",
    a: "2 sampai 3 semprot untuk extrait de parfum.",
  },
  {
    q: "Bagaimana kalau rekan kerja sensitif wangi?",
    a: "Kurangi semprotan, pakai di area yang tertutup baju, atau tidak usah pakai saat rapat di ruang kecil.",
  },
  {
    q: "Semprot di baju atau kulit?",
    a: "Utamakan kulit. Kalau di baju, coba di bagian tersembunyi dulu supaya tidak bernoda.",
  },
];

export default function Article() {
  return (
    <ArticleShell
      meta={meta}
      h1="Etika Pakai Parfum di Kantor"
      lead="Aturan paling gampang: wangimu cukup tercium saat orang berdekatan, bukan memenuhi ruangan. Semprot di rumah, jangan di meja kerja."
      alt="Pria memandang lampu kota, menggambarkan sikap tenang dalam memakai parfum di kantor"
      faqs={faqs}
      next={<>Lanjut baca: <Link href="/journal/rekomendasi-parfum-untuk-kantor">rekomendasi parfum untuk kantor</Link>.</>}
    >
      <section className="infopage__item">
        <h2>Apa yang boleh dan tidak?</h2>
        <table className="article__table">
          <thead>
            <tr><th>Lakukan</th><th>Hindari</th></tr>
          </thead>
          <tbody>
            <tr><td>Semprot sebelum berangkat</td><td>Semprot di meja kerja</td></tr>
            <tr><td>2 sampai 3 semprot</td><td>Menambah terus karena tidak tercium</td></tr>
            <tr><td>Pilih wangi segar atau lembut</td><td>Wangi pekat dalam jumlah banyak</td></tr>
          </tbody>
        </table>
      </section>
      <section className="infopage__item">
        <h2>Kenapa sering kebanyakan?</h2>
        <p>
          Hidung cepat terbiasa, jadi kamu mengira wanginya hilang. Penjelasannya di <Link href="/journal/kenapa-parfum-cepat-hilang-di-ruang-ac">kenapa parfum cepat hilang di ruang AC</Link>.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Pilih wangi yang ramah ruangan</h2>
        <p>
          <Link href="/products/lily-wood">Lily Wood</Link> dan <Link href="/products/whisper">Whisper</Link> paling gampang diterima. Lihat juga <Link href="/journal/parfum-untuk-kantor-ber-ac">parfum untuk kantor ber-AC</Link> dan <Link href="/journal/parfum-sesuai-suasana">parfum sesuai suasana</Link>.
        </p>
      </section>
    </ArticleShell>
  );
}
