import PromoPopup from "@/components/PromoPopup";

// Layout semua halaman journal (index + artikel): konten normal + popup promo
// (exit-intent di desktop, timer di mobile).
// Artikel terjadwal (lib/journal.js) muncul tanpa deploy ulang.
export const revalidate = 3600;

export default function JournalLayout({ children }) {
  return (
    <>
      {children}
      <PromoPopup />
    </>
  );
}
