import Link from "next/link";

export const metadata = {
  title: "Garansi 30 Hari · DOMANIC",
  description:
    "Garansi 30 hari Domanic Scent untuk paket rusak atau kendala produk: apa yang ditanggung, cara klaim, dan penggantiannya.",
  alternates: { canonical: "/garansi" },
  openGraph: {
    type: "website",
    url: "/garansi",
    title: "Garansi 30 Hari · DOMANIC",
    description: "Garansi 30 hari Domanic Scent untuk paket rusak atau kendala produk: apa yang ditanggung, cara klaim, dan penggantiannya.",
  },
};

export default function GaransiPage() {
  return (
    <div className="wrap infopage">
      <p className="eyebrow">Help</p>
      <h1>Garansi 30 hari</h1>
      <p className="infopage__lead">
        Kalau paketmu sampai rusak atau ada kendala sama produknya, kami ganti.
      </p>

      <section className="infopage__item">
        <h2>Yang ditanggung</h2>
        <p>
          Garansi berlaku 30 hari sejak paket kamu terima, untuk:
        </p>
        <ul>
          <li>Botol pecah, retak, atau bocor saat sampai</li>
          <li>Sprayer nggak berfungsi</li>
          <li>Produk yang datang salah atau kurang dari pesanan</li>
        </ul>
      </section>

      <section className="infopage__item">
        <h2>Yang nggak ditanggung</h2>
        <p>
          Garansi ini nggak berlaku kalau wanginya ternyata kurang cocok, atau rusak karena pemakaian setelah diterima (misalnya jatuh). Masih ragu soal wangi? Ikut <Link href="/persona">kuis persona</Link> atau tanya kami dulu lewat WhatsApp sebelum order.
        </p>
      </section>

      <section className="infopage__item">
        <h2>Cara klaim</h2>
        <ul>
          <li>Hubungi kami di <a href="https://wa.me/6285871007891" target="_blank" rel="noopener noreferrer">WhatsApp 0858-7100-7891</a></li>
          <li>Kirim nomor order (format DMN-...) dan foto atau video kondisi paketnya</li>
          <li>Tim kami cek, lalu kabari langkah berikutnya</li>
        </ul>
      </section>

      <section className="infopage__item">
        <h2>Penggantian</h2>
        <p>
          Kalau klaimnya diterima, kami kirim botol pengganti. Uang dikembalikan hanya kalau barang penggantinya nggak ada. Ongkir kirim balik dan kirim pengganti kami yang tanggung.
        </p>
      </section>

      <div className="infopage__foot">
        <p>
          Info ongkir dan pengiriman ada di <Link href="/shipping">halaman shipping</Link>.
        </p>
      </div>
    </div>
  );
}
