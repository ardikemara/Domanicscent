import "server-only";
import { getSql } from "@/lib/db";

// Kabar order ke Salam (WhatsApp tim), kontrak v1. Cuma ke tim, nggak pernah ke customer.
// Tanpa SALAM_ORDER_KEY semuanya diam dan checkout tetap normal.
// Tabel domanic.salam_kabar cuma nyimpen antrean (tanpa data customer); isi kabar
// selalu disusun ulang dari order. SQL tabelnya ada di PR "kabar order ke Salam".

const ENDPOINT = "https://app.amanahmudigital.com/api/salam/order";
const TIMEOUT_MS = 5000;
const MAX_TRIES = 5;
const WAIT_SECONDS = [2, 8, 600, 3600]; // jeda setelah percobaan ke-1, 2, 3, 4
const INLINE_MAX = 10;                  // jeda sampai segini ditunggu langsung, sisanya masuk antrean
const EVENTS = { "order.dibuat": "dibuat", "order.dibayar": "dibayar" };

const orderKey = () => (process.env.SALAM_ORDER_KEY || "").trim();
export const salamAktif = () => !!orderKey();

function waktuWib(d) {
  return new Date(new Date(d).getTime() + 7 * 3600 * 1000).toISOString().slice(0, 19) + "+07:00";
}

function wa62(phone) {
  const digits = String(phone || "").replace(/\D/g, "").replace(/^(62|0)+/, "");
  return digits.length >= 8 && digits.length <= 13 ? `62${digits}` : null;
}

// Label RajaOngkir: "KELURAHAN, KECAMATAN, KOTA, PROVINSI, KODEPOS". Yang dikirim cuma kotanya.
function kotaDari(label) {
  const parts = String(label || "").split(",").map((s) => s.trim());
  return (parts.length >= 5 ? parts[parts.length - 3] : "") || null;
}

function susunKabar(kejadian, o, items) {
  const wa = wa62(o.phone);
  const kota = kotaDari(o.shipping_city);
  const catatan = String(o.note || "").trim().slice(0, 300);
  return {
    id_kejadian: `${o.order_number}:${EVENTS[kejadian]}`,
    kejadian,
    uji: false,
    waktu: waktuWib((kejadian === "order.dibayar" && o.paid_at) || o.created_at),
    nomor_order: o.order_number,
    pelanggan: { nama: String(o.name || "").trim().slice(0, 80) || "Tanpa nama", ...(wa && { wa }) },
    ...(kota && { kota }),
    barang: items.slice(0, 20).map((it) => ({
      nama: it.product_name, jumlah: Number(it.qty), harga: Number(it.unit_price),
    })),
    total: Number(o.total),
    ...(o.promo_code && { kode_promo: o.promo_code }),
    ...(catatan && { catatan }),
  };
}

async function kirimKeSalam(isi) {
  try {
    const res = await fetch(process.env.SALAM_ORDER_URL || ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${orderKey()}`, "Content-Type": "application/json" },
      body: JSON.stringify(isi),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data, ulangi: res.status === 429 || res.status >= 500 };
  } catch {
    return { ok: false, status: 0, data: {}, ulangi: true }; // putus atau lewat 5 detik
  }
}

// Kirim satu kabar dari antrean, sampai diterima, ditolak, atau jatah coba habis.
async function proses(id) {
  const sql = getSql();
  // Klaim 2 menit biar proses lain nggak ngirim kabar yang sama barengan. Kalau
  // server mati di tengah jalan, kabar ini otomatis bisa diambil lagi.
  const [job] = await sql`
    update domanic.salam_kabar set next_try_at = now() + interval '2 minutes'
    where id_kejadian = ${id} and status = 'antri' and next_try_at <= now()
    returning kejadian, order_number, attempts`;
  if (!job) return;
  const [o] = await sql`
    select id, order_number, name, phone, shipping_city, note, total, promo_code, created_at, paid_at
    from domanic.orders where order_number = ${job.order_number} limit 1`;
  if (!o) {
    await sql`update domanic.salam_kabar set status = 'gagal', last_error = 'order tidak ada' where id_kejadian = ${id}`;
    return;
  }
  const items = await sql`
    select product_name, qty, unit_price from domanic.order_items where order_id = ${o.id}`;
  const isi = susunKabar(job.kejadian, o, items);

  for (let n = job.attempts + 1; n <= MAX_TRIES; n++) {
    const r = await kirimKeSalam(isi);
    if (r.ok) {
      await sql`
        update domanic.salam_kabar set status = 'diterima', attempts = ${n}, last_error = null
        where id_kejadian = ${id}`;
      return;
    }
    const selesai = !r.ulangi || n === MAX_TRIES;
    const jeda = WAIT_SECONDS[n - 1] || 0;
    const langsung = !selesai && jeda <= INLINE_MAX;
    console.error("[salam] kabar gagal", id, "percobaan", n, "status", r.status);
    await sql`
      update domanic.salam_kabar
      set status = ${selesai ? "gagal" : "antri"}, attempts = ${n},
          last_error = ${`${r.status} ${JSON.stringify(r.data)}`.slice(0, 300)},
          next_try_at = now() + make_interval(secs => ${langsung ? 120 : jeda})
      where id_kejadian = ${id}`;
    if (!langsung) return;
    await new Promise((ok) => setTimeout(ok, jeda * 1000));
  }
}

// Jalan di belakang layar: respons ke customer nggak nunggu. Di Vercel, waitUntil
// yang bikin function tetap hidup sampai selesai (isi yang sama dengan @vercel/functions).
function diBelakang(kerja) {
  const p = kerja().catch((e) => console.error("[salam] antrean gagal", e?.code || e?.name));
  globalThis[Symbol.for("@vercel/request-context")]?.get?.()?.waitUntil?.(p);
}

async function prosesTertunda() {
  const rows = await getSql()`
    select id_kejadian from domanic.salam_kabar
    where status = 'antri' and next_try_at <= now()
    order by created_at limit 10`;
  for (const r of rows) await proses(r.id_kejadian);
}

// Dipanggil setelah order tersimpan (order.dibuat) dan setelah server mastiin
// lunas lewat webhook (order.dibayar). Nggak pernah throw, nggak perlu di-await.
export function kabariSalam(kejadian, orderNumber) {
  if (!salamAktif() || !EVENTS[kejadian]) return;
  diBelakang(async () => {
    const id = `${orderNumber}:${EVENTS[kejadian]}`;
    await getSql()`
      insert into domanic.salam_kabar (id_kejadian, kejadian, order_number)
      values (${id}, ${kejadian}, ${orderNumber})
      on conflict (id_kejadian) do nothing`;
    await proses(id);
    await prosesTertunda();
  });
}

// ponytail: percobaan ke-4 dan ke-5 baru jalan waktu ada order berikutnya atau
// admin buka halaman Orders. Kalau kurang cepat, tambah cron.
export function kirimKabarTertunda() {
  if (salamAktif()) diBelakang(prosesTertunda);
}

// Order uji dari admin: isi contoh, nggak nyentuh database sama sekali. Stempel
// waktu yang sama = isi yang sama, jadi klik kedua cuma ngecek status.
export async function kirimUji(stamp) {
  if (!salamAktif()) return { ok: false, status: 0, belumAktif: true, data: {} };
  const nomor = `DMN-UJI-${stamp}`;
  return kirimKeSalam({
    id_kejadian: `${nomor}:dibuat`,
    kejadian: "order.dibuat",
    uji: true,
    waktu: waktuWib(stamp),
    nomor_order: nomor,
    pelanggan: { nama: "Pelanggan Uji" },
    kota: "Bekasi",
    barang: [{ nama: "Whisper", jumlah: 1, harga: 329000 }],
    total: 296100,
    kode_promo: "DOMANIC10",
    catatan: "Order uji dari admin",
  });
}
