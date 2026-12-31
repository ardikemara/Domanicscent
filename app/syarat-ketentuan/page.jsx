import Link from "next/link";

export const metadata = {
  title: "Syarat dan Ketentuan · DOMANIC",
  description:
    "Syarat belanja di Domanic Scent: pesanan, harga, pembayaran, promo, pengiriman, garansi, dan program affiliate.",
  alternates: { canonical: "/syarat-ketentuan" },
  openGraph: {
    type: "website",
    url: "/syarat-ketentuan",
    title: "Syarat dan Ketentuan · DOMANIC",
    description: "Syarat belanja di Domanic Scent: pesanan, harga, pembayaran, promo, pengiriman, garansi, dan program affiliate.",
  },
};

export default function SyaratPage() {
  return (
    <div className="wrap infopage">
      <p className="eyebrow">Help</p>
      <h1>Syarat dan ketentuan</h1>
      <p className="infopage__lead">
        Aturan main belanja di domanicscent.com, yang dikelola oleh Domanic Scent. Berlaku sejak 25 Desember 2026.
      </p>

      <section className="infopage__item">
        <h2>Pesanan</h2>
        <p>
          Pastikan nama, nomor HP, email, dan alamat yang kamu isi benar, karena itu yang kami pakai buat mengirim paket. Pesanan diproses setelah pembayarannya lunas.
        </p>
        <p>
          Salah isi data atau mau mengubah pesanan? Secepatnya hubungi <a href="https://wa.me/6285871007891" target="_blank" rel="noopener noreferrer">WhatsApp 0858-7100-7891</a>. Kami bantu selama paketnya belum dikirim.
        </p>
      </section>

      <section className="infopage__item">
        <h2>Harga dan pembayaran</h2>
        <p>
          Harga ditulis dalam Rupiah. Total akhir, termasuk ongkir dan diskon, tampil sebelum kamu bayar.
        </p>
        <p>
          Pembayaran lewat virtual account bank atau QRIS, diproses oleh Komerce. Virtual account berlaku 24 jam dan QRIS 5 menit. Kalau kedaluwarsa, kamu bisa pilih metode lagi dari halaman pembayaran. Di QRIS, nama merchant yang muncul adalah Komerce.
        </p>
      </section>

      <section className="infopage__item">
        <h2>Promo</h2>
        <p>
          Satu pesanan bisa memakai satu kode promo. Tiap kode bisa punya masa berlaku, kuota, minimal belanja, atau produk tertentu, dan dicek otomatis di checkout.
        </p>
      </section>

      <section className="infopage__item">
        <h2>Pengiriman dan garansi</h2>
        <p>
          Paket dikirim dari gudang kami di Bekasi atau Cibubur lewat JNE. Estimasi waktu tampil di checkout dan bisa berubah tergantung kurir. Detailnya di <Link href="/shipping">halaman shipping</Link>. Barang rusak atau bermasalah ikut <Link href="/garansi">garansi 30 hari</Link>.
        </p>
      </section>

      <section className="infopage__item">
        <h2>Pemakaian produk</h2>
        <p>
          Parfum hanya buat pemakaian luar. Jauhkan dari api, mata, dan jangkauan anak-anak. Hentikan pemakaian kalau kulitmu iritasi. Ketahanan wangi bisa beda di tiap orang, tergantung kulit, cuaca, dan cara pakai.
        </p>
      </section>

      <section className="infopage__item">
        <h2>Program affiliate</h2>
        <p>
          Pendaftaran affiliate kami setujui satu per satu. Komisinya 15% dari harga produk setelah diskon, tanpa ongkir, buat pesanan lunas yang masuk lewat link kamu. Komisi bisa dicairkan setelah 7 hari dengan saldo minimal Rp 250.000, dan hangus kalau pesanannya dibatalkan, di-refund, atau dibuat oleh affiliate itu sendiri.
        </p>
      </section>

      <section className="infopage__item">
        <h2>Data pribadi</h2>
        <p>
          Cara kami memakai data kamu ada di <Link href="/privasi">kebijakan privasi</Link>.
        </p>
      </section>

      <div className="infopage__foot">
        <p>
          Ada yang kurang jelas? Tanya kami di <a href="https://wa.me/6285871007891" target="_blank" rel="noopener noreferrer">WhatsApp 0858-7100-7891</a>.
        </p>
      </div>
    </div>
  );
}
