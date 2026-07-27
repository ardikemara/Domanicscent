"use client";

import { INTERNAL_KEY } from "@/lib/internalDevice";
import { useIsInternalDevice } from "@/components/AnalyticsGate";

// Kartu status + tombol penanda perangkat internal (halaman /internal).
// Setelah mengubah status, halaman dimuat ulang supaya efeknya langsung
// terlihat dan gerbang analytics membaca ulang penandanya.
export default function InternalToggle() {
  const internal = useIsInternalDevice();

  function tandai() {
    try {
      window.localStorage.setItem(INTERNAL_KEY, "1");
    } catch {}
    window.location.reload();
  }

  function hapus() {
    try {
      window.localStorage.removeItem(INTERNAL_KEY);
    } catch {}
    window.location.reload();
  }

  if (internal === null) {
    return <p className="internal__checking">Memeriksa status perangkat...</p>;
  }

  return (
    <div className={`internal__card${internal ? " internal__card--off" : ""}`}>
      <p className="internal__label">Status perangkat ini</p>
      <p className="internal__status">
        {internal
          ? "TIDAK TERHITUNG di statistik"
          : "Terhitung di statistik (pengunjung biasa)"}
      </p>
      <p className="internal__desc">
        {internal
          ? "Perangkat ini ditandai sebagai perangkat internal tim. GA4 dan Meta Pixel tidak dimuat dari browser ini, apa pun jaringan yang dipakai. Penanda berlaku per browser per perangkat dan hilang bila data browser dibersihkan; buka halaman ini lagi untuk menandai ulang."
          : "Kunjungan dari browser ini tercatat di analytics seperti pengunjung biasa. Bila ini perangkat tim (kerja harian, pengecekan, UAT), tandai sebagai internal supaya tidak mencemari data."}
      </p>
      {internal ? (
        <button type="button" className="btn btn--ghost" onClick={hapus}>
          Hapus tanda internal
        </button>
      ) : (
        <button type="button" className="btn" onClick={tandai}>
          Tandai perangkat ini sebagai internal
        </button>
      )}
    </div>
  );
}
