import Link from "next/link";
import ArticleShell, { articleMetadata } from "@/components/ArticleShell";
import { getArticle } from "@/lib/journal";

const meta = getArticle("parfum-untuk-kantor-ber-ac");

export const metadata = articleMetadata(meta);

const faqs = [
  {
    q: "Berapa semprot parfum untuk ke kantor?",
    a: "2 sampai 3 semprot sudah cukup, di leher dan pergelangan. Hindari semprot ulang di dalam ruangan.",
  },
  {
    q: "Apakah parfum oud boleh dipakai ke kantor?",
    a: "Boleh, asal tipis. Untuk hari biasa yang lebih aman adalah aroma segar atau floral lembut.",
  },
  {
    q: "Aroma apa yang sebaiknya dihindari di kantor?",
    a: "Yang sangat manis atau pekat kalau disemprot banyak, karena cepat memenuhi ruangan kecil.",
  },
  {
    q: "Kapan waktu terbaik menyemprot?",
    a: "Setelah mandi, sebelum berangkat, supaya top notes sudah mereda saat sampai di kantor.",
  },
];

export default function Article() {
  return (
    <ArticleShell
      meta={meta}
      h1="Parfum untuk Kantor Ber-AC: Wangi yang Tidak Mengganggu"
      lead="Parfum untuk kantor ber-AC sebaiknya segar atau lembut, dan dipakai secukupnya. Udara di ruangan berputar di tempat yang sama, jadi wangi yang terlalu berat cepat terasa mengganggu buat rekan kerja."
      alt="Perempuan berjalan di ruang terang dan tenang, menggambarkan parfum untuk kantor"
      faqs={faqs}
      next={<>Lanjut baca: <Link href="/journal/parfum-untuk-meeting-dan-presentasi">parfum untuk meeting dan presentasi</Link>.</>}
    >
      <section className="infopage__item">
        <h2>Parfum apa yang cocok untuk ruang ber-AC?</h2>
        <table className="article__table">
          <thead>
            <tr><th>Situasi</th><th>Pilihan</th><th>Semprot</th></tr>
          </thead>
          <tbody>
            <tr><td>Hari biasa</td><td>Lily Wood</td><td>2 sampai 3</td></tr>
            <tr><td>Meeting atau presentasi</td><td>Whisper</td><td>2</td></tr>
            <tr><td>Acara kantor malam</td><td>Oud Majesty</td><td>2</td></tr>
          </tbody>
        </table>
        <p>
          <Link href="/products/lily-wood">Lily Wood</Link> segar dan unisex, <Link href="/products/whisper">Whisper</Link> floral lembut yang tidak memenuhi ruangan.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Cara pakai supaya sopan tapi awet</h2>
        <p>
          Semprot di kulit yang lembap, jangan digosok, dan jaga jumlahnya. Panduan lengkapnya di <Link href="/journal/cara-pakai-parfum-biar-tahan-lama">cara pakai parfum biar tahan lama</Link>. Kalau wanginya cepat pudar, baca <Link href="/journal/kenapa-parfum-cepat-hilang-di-ruang-ac">kenapa parfum cepat hilang di ruang AC</Link>.
        </p>
      </section>
      <section className="infopage__item">
        <h2>Seberapa jauh wangimu terasa?</h2>
        <p>
          Targetnya tercium saat orang mendekat, bukan dari ujung ruangan. Istilahnya <Link href="/journal/kamus-istilah-parfum#projection">projection</Link>. Pilihan produknya ada di <Link href="/journal/rekomendasi-parfum-untuk-kantor">rekomendasi parfum untuk kantor</Link>, atau lihat <Link href="/journal/parfum-sesuai-suasana">panduan parfum sesuai suasana</Link>.
        </p>
      </section>
    </ArticleShell>
  );
}
