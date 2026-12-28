"use client";

import { useState } from "react";
import { testSalam } from "@/app/admin/actions";

// Kirim order uji ke Salam, lalu cek statusnya (isi yang sama dikirim ulang).
export default function SalamTest() {
  const [stamp, setStamp] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function run(s) {
    setBusy(true);
    setMsg("");
    try {
      const r = await testSalam(s);
      setMsg(r.message);
      if (r.ok) setStamp(s);
    } catch {
      setMsg("Gagal, coba lagi.");
    }
    setBusy(false);
  }

  return (
    <section className="adm__loginform">
      <h2>Kabar order ke WhatsApp</h2>
      <p className="adm__hint">
        Kirim satu order uji ke nomor tim lewat Salam. Nggak bikin tagihan, nggak ngurangin stok, nggak masuk laporan.
      </p>
      <button className="btn btn--ghost" type="button" disabled={busy} onClick={() => run(Date.now())}>
        {busy ? "Memproses..." : "Kirim order uji"}
      </button>
      {stamp && (
        <button className="btn btn--ghost" type="button" disabled={busy} onClick={() => run(stamp)}>
          Cek status (tunggu 30 detik)
        </button>
      )}
      {msg && <p role="status">{msg}</p>}
    </section>
  );
}
