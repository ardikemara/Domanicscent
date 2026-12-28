import Link from "next/link";

export const metadata = {
  title: "Kebijakan Privasi · DOMANIC",
  description:
    "Data apa yang Domanic Scent kumpulkan, dipakai buat apa, dan dibagikan ke siapa waktu kamu belanja di domanicscent.com.",
  alternates: { canonical: "/privasi" },
  openGraph: {
    type: "website",
    url: "/privasi",
    title: "Kebijakan Privasi · DOMANIC",
    description: "Data apa yang Domanic Scent kumpulkan, dipakai buat apa, dan dibagikan ke siapa waktu kamu belanja di domanicscent.com.",
  },
};

export default function PrivasiPage() {
  return (
    <div className="wrap infopage">
      <p className="eyebrow">Help</p>
      <h1>Kebijakan privasi</h1>
      <p className="infopage__lead">
        Data apa yang kami kumpulkan di domanicscent.com, dipakai buat apa, dan ke siapa dibagikan. Berlaku sejak 25 Desember 2026.
      </p>

      <section className="infopage__item">
        <h2>Data yang kamu isi</h2>
        <ul>
          <li><b>Checkout:</b> nama, nomor HP/WhatsApp, email, alamat, kecamatan tujuan, catatan, dan isi pesanan</li>
          <li><b>Kuis persona dan newsletter:</b> email, hasil kuis, serta nama dan nomor WhatsApp kalau kamu isi</li>
          <li><b>Program affiliate:</b> nama, email, nomor HP, akun sosial media, dan rekening bank buat pencairan komisi</li>
        </ul>
        <p>
          Kami nggak menerima atau menyimpan PIN, OTP, atau data kartu kamu. Pembayaran diproses di halaman Komerce.
        </p>
      </section>

      <section className="infopage__item">
        <h2>Dipakai buat apa</h2>
        <ul>
          <li>Memproses pesanan, menghitung ongkir, dan mengirim paket</li>
          <li>Menghubungi kamu soal pesanan lewat WhatsApp dan email</li>
          <li>Mengirim hasil kuis dan email newsletter yang kamu minta</li>
          <li>Mengecek promo dan klaim garansi</li>
          <li>Menghitung dan membayar komisi affiliate</li>
          <li>Memahami bagaimana website dan iklan kami dipakai</li>
        </ul>
        <p>
          Kontak dari checkout, kuis, dan newsletter juga masuk ke daftar kontak kami.
        </p>
      </section>

      <section className="infopage__item">
        <h2>Dibagikan ke siapa</h2>
        <p>
          Kami nggak menjual data kamu. Data dibagikan secukupnya ke layanan yang membantu kami:
        </p>
        <ul>
          <li><b>Komerce:</b> nama, email, nomor HP, dan pesanan, buat pembayaran dan pengiriman</li>
          <li><b>JNE (lewat Komerce):</b> nama, nomor HP, dan alamat penerima, buat mengirim paket</li>
          <li><b>Resend:</b> alamat email dan isi email, buat mengirim email dari kami</li>
          <li><b>Salam (Amanahmu Digital):</b> nama, nomor HP, kota, catatan, dan isi pesanan, buat mengabari tim kami lewat WhatsApp</li>
          <li><b>Supabase dan Vercel:</b> tempat database dan website kami berjalan</li>
          <li><b>Google Analytics dan Meta (Facebook/Instagram):</b> data kunjungan, lihat bagian di bawah</li>
        </ul>
        <p>
          Sebagian layanan ini memproses data di server di luar Indonesia.
        </p>
      </section>

      <section className="infopage__item">
        <h2>Cookie dan data kunjungan</h2>
        <p>
          Kami memakai Google Analytics dan Meta Pixel buat mencatat halaman yang dibuka, produk yang dilihat atau dimasukkan ke keranjang, tombol yang diklik, serta nomor dan nilai pesanan yang sudah dibayar. Nama, nomor HP, email, dan alamat kamu nggak kami kirim ke sana. Google dan Meta bisa menerima data teknis seperti alamat IP dan jenis perangkat, dan memasang cookie mereka sendiri.
        </p>
        <p>
          Isi keranjang disimpan di browser kamu. Kalau kamu datang lewat link affiliate, kami simpan cookie selama 30 hari buat mencatat asal pesanannya.
        </p>
        <p>
          Kamu bisa menghapus atau memblokir cookie lewat pengaturan browser. Belanja tetap bisa jalan.
        </p>
      </section>

      <section className="infopage__item">
        <h2>Penyimpanan dan hak kamu</h2>
        <p>
          Data pesanan kami simpan buat catatan penjualan, garansi, dan bantuan. Kamu bisa minta melihat, memperbaiki, atau menghapus data kamu, atau berhenti menerima email, lewat <a href="https://wa.me/6285871007891" target="_blank" rel="noopener noreferrer">WhatsApp 0858-7100-7891</a>. Catatan transaksi bisa tetap kami simpan kalau masih dibutuhkan.
        </p>
      </section>

      <section className="infopage__item">
        <h2>Perubahan</h2>
        <p>
          Kalau kebijakan ini berubah, versi terbarunya ada di halaman ini.
        </p>
      </section>

      <div className="infopage__foot">
        <p>
          Lihat juga <Link href="/syarat-ketentuan">syarat dan ketentuan</Link>.
        </p>
      </div>
    </div>
  );
}
