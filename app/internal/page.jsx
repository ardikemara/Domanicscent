import InternalToggle from "@/components/InternalToggle";

// Halaman rahasia untuk tim: menandai perangkat agar tidak dihitung
// analytics. Tidak ditautkan dari mana pun, tidak masuk sitemap, dan
// tidak diindeks mesin pencari.
export const metadata = {
  title: "Perangkat Internal · DOMANIC",
  robots: { index: false, follow: false },
};

export default function InternalPage() {
  return (
    <div className="wrap infopage internal">
      <p className="eyebrow">Khusus tim</p>
      <h1>Perangkat internal Domanic</h1>
      <p className="infopage__lead">
        Tandai tiap perangkat kerja (HP dan laptop) sekali saja di halaman ini.
        Setelah itu kunjunganmu tidak lagi tercatat di statistik pengunjung,
        dari jaringan mana pun.
      </p>
      <InternalToggle />
      <p className="internal__note">
        Penanda disimpan per browser per perangkat. Ulangi di tiap browser dan
        tiap HP yang kamu pakai buat kerja.
      </p>
    </div>
  );
}
