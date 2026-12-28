"use server";

import { cookies } from "next/headers";
import { getSql } from "@/lib/db";
import { products } from "@/lib/products";
import { REF_COOKIE, validSlug } from "@/lib/affiliate";
import { createPayment, getMethods } from "@/lib/komercePay";
import { searchDestination, quoteJne } from "@/lib/rajaongkir";
import { kabariSalam } from "@/lib/salam";
import { sendEmail, personaResultEmail, orderConfirmationEmail, welcomeEmail } from "@/lib/email";

const SHIPPING_FALLBACK = 25000;   // dipakai kalau API ongkir gagal
const FREE_SHIP_MIN = 500000;
const GRAMS_PER_BOTTLE = 500;      // asumsi botol 50ml + packaging; update setelah ditimbang

function priceFor(slug) {
  const p = products.find((x) => x.slug === slug);
  return p ? p : null;
}

function weightFor(totalQty) {
  return Math.max(1, totalQty) * GRAMS_PER_BOTTLE;
}

// Samain format nomor HP: 0812.., 62812.., +62 812-.. semuanya jadi 812...
function phoneKeyFor(phone) {
  return String(phone || "").replace(/[^0-9]/g, "").replace(/^(62|0)+/, "");
}

// Order pertama = email DAN nomor HP sama-sama belum pernah ada di order lunas.
// Kalau datanya belum lengkap atau DB gagal: false (ongkir normal).
// ponytail: dua order belum dibayar bisa sama-sama gratis; kalau disalahgunakan,
// cek ulang waktu bikin pembayaran di startKomercePayment.
async function isFirstOrder(contact) {
  const email = String(contact?.email || "").trim().toLowerCase();
  const phone = phoneKeyFor(contact?.phone);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || phone.length < 8) return false;
  try {
    const sql = getSql();
    const rows = await sql`
      select 1 from domanic.orders o
      left join domanic.customers c on c.id = o.customer_id
      where o.payment_status = 'paid'
        and (lower(trim(c.email)) = ${email}
          or regexp_replace(regexp_replace(o.phone, '[^0-9]', '', 'g'), '^(62|0)+', '') = ${phone}
          or regexp_replace(regexp_replace(c.phone, '[^0-9]', '', 'g'), '^(62|0)+', '') = ${phone})
      limit 1`;
    return rows.length === 0;
  } catch {
    return false;
  }
}

// Hitung ongkir server-side. Gratis di atas FREE_SHIP_MIN atau untuk order
// pertama, sisanya real-time JNE (origin gudang Bekasi) dengan fallback flat
// kalau API bermasalah. Order pertama tetap bawa layanan + estimasi JNE.
async function shippingQuoteFor(subtotal, totalQty, destinationId, contact) {
  if (subtotal >= FREE_SHIP_MIN) return { cost: 0, service: null, etd: null, free: true, firstOrder: false };
  const [q, firstOrder] = await Promise.all([
    destinationId ? quoteJne(destinationId, weightFor(totalQty)).catch(() => null) : null,
    isFirstOrder(contact),
  ]);
  return {
    cost: firstOrder ? 0 : q ? q.cost : SHIPPING_FALLBACK,
    service: q ? q.service : null,
    etd: q ? q.etd : null,
    free: firstOrder,
    firstOrder,
  };
}

// Autocomplete tujuan pengiriman (dipakai checkout page).
export async function findDestinations(query) {
  try {
    return await searchDestination(query);
  } catch {
    return [];
  }
}

// Quote ongkir untuk ditampilkan di ringkasan checkout (sebelum order dibuat).
export async function quoteShipping(destinationId, items, contact) {
  try {
    const list = Array.isArray(items) ? items : [];
    let subtotal = 0;
    let qty = 0;
    for (const it of list) {
      const p = priceFor(it.slug);
      const n = Math.max(1, parseInt(it.qty, 10) || 1);
      if (!p) continue;
      subtotal += p.price * n;
      qty += n;
    }
    const s = await shippingQuoteFor(subtotal, qty, destinationId, contact);
    return { ok: true, ...s };
  } catch {
    return { ok: true, cost: SHIPPING_FALLBACK, service: null, etd: null, free: false, firstOrder: false };
  }
}

// Validate a promo code against the DB. Returns discount in rupiah.
// lines: [{ slug, lineTotal }] opsional, buat promo yang cuma berlaku ke produk tertentu.
export async function checkPromo(code, subtotal, lines) {
  const clean = (code || "").trim().toUpperCase();
  if (!clean) return { valid: false, discount: 0, freeship: false, message: "" };
  try {
    const sql = getSql();
    const rows = await sql`
      select code, type, value, min_spend, active, starts_at, ends_at, usage_limit, used_count, product_slugs
      from domanic.promo_codes
      where upper(code) = ${clean} limit 1`;
    if (rows.length === 0) return { valid: false, discount: 0, freeship: false, message: "Kode promo nggak ketemu." };
    const promo = rows[0];
    const now = new Date();
    if (!promo.active) return { valid: false, discount: 0, freeship: false, message: "Kode promo udah nggak aktif." };
    if (promo.starts_at && new Date(promo.starts_at) > now)
      return { valid: false, discount: 0, freeship: false, message: "Kode promo belum berlaku." };
    if (promo.ends_at && new Date(promo.ends_at) < now)
      return { valid: false, discount: 0, freeship: false, message: "Kode promo udah lewat." };
    if (promo.usage_limit != null && promo.used_count >= promo.usage_limit)
      return { valid: false, discount: 0, freeship: false, message: "Kuota promo udah habis." };
    if (subtotal < promo.min_spend)
      return { valid: false, discount: 0, freeship: false, message: `Minimal belanja Rp ${promo.min_spend.toLocaleString("id-ID")}.` };

    // Promo yang dibatasi ke produk tertentu: diskon dihitung dari harga produk itu aja.
    const slugs = Array.isArray(promo.product_slugs) ? promo.product_slugs : [];
    let base = subtotal;
    if (slugs.length > 0) {
      base = Array.isArray(lines)
        ? lines.filter((l) => slugs.includes(l.slug)).reduce((s, l) => s + (l.lineTotal || 0), 0)
        : 0;
      if (base <= 0)
        return { valid: false, discount: 0, freeship: false, message: "Promo ini cuma buat produk tertentu, nggak ada di keranjang." };
    }

    if (promo.type === "freeship") {
      return { valid: true, discount: 0, freeship: true, code: clean, message: `Promo ${clean} kepakai (gratis ongkir).` };
    }

    let discount = promo.type === "percent" ? Math.round((base * promo.value) / 100) : Math.min(promo.value, base);
    if (discount > subtotal) discount = subtotal;
    const label = promo.type === "percent" ? `${promo.value}% off` : `Rp ${promo.value.toLocaleString("id-ID")} off`;
    return { valid: true, discount, freeship: false, code: clean, message: `Promo ${clean} kepakai (${label}).` };
  } catch (e) {
    return { valid: false, discount: 0, freeship: false, message: "Gagal cek promo, coba lagi." };
  }
}

// Create an order. Totals are recomputed server-side; client prices are ignored.
export async function createOrder(payload) {
  try {
    const items = Array.isArray(payload?.items) ? payload.items : [];
    const c = payload?.customer || {};
    if (items.length === 0) return { ok: false, error: "Keranjang kosong." };
    if (!c.name || !c.phone || !c.address) {
      return { ok: false, error: "Nama, nomor HP, dan alamat wajib diisi." };
    }
    if (!c.email || !String(c.email).includes("@")) {
      return { ok: false, error: "Email wajib diisi dan harus valid." };
    }

    // recompute line items from server data
    const lines = [];
    let subtotal = 0;
    let totalQty = 0;
    for (const it of items) {
      const p = priceFor(it.slug);
      const qty = Math.max(1, parseInt(it.qty, 10) || 1);
      if (!p) continue;
      const lineTotal = p.price * qty;
      subtotal += lineTotal;
      totalQty += qty;
      lines.push({ slug: p.slug, name: p.name, unit: p.price, qty, lineTotal });
    }
    if (lines.length === 0) return { ok: false, error: "Produk nggak valid." };

    const promo = await checkPromo(payload?.promoCode, subtotal, lines);
    const discount = promo.valid ? promo.discount : 0;
    const promoApplied = promo.valid ? promo.code : null;
    const destinationId = payload?.destination?.id ? parseInt(payload.destination.id, 10) : null;
    const destinationLabel = (payload?.destination?.label || "").slice(0, 200) || null;
    const ship = await shippingQuoteFor(subtotal, totalQty, destinationId, c);
    const shipping = (promo.valid && promo.freeship) ? 0 : ship.cost;
    const total = subtotal - discount + shipping;

    // Jangan pernah nagih lebih dari yang dilihat pembeli. Kalau hitungan server
    // lebih tinggi, balikin angka barunya dulu biar dicek sebelum bayar.
    const shown = Number(payload?.shownTotal);
    if (Number.isFinite(shown) && total > shown) {
      return {
        ok: false,
        error: "Totalnya berubah. Cek lagi ringkasan order kamu, lalu klik bayar sekali lagi.",
        ship: { cost: ship.cost, etd: ship.etd, firstOrder: ship.firstOrder },
        promo: { discount, message: promo.message, valid: promo.valid, freeship: promo.freeship },
      };
    }

    const sql = getSql();
    let orderNumber = null;

    // Atribusi affiliate (last-touch): cookie referral -> affiliate approved.
    // Best-effort; kalau gagal, order tetap jalan tanpa atribusi.
    let affiliateId = null;
    try {
      const refSlug = validSlug(cookies().get(REF_COOKIE)?.value);
      if (refSlug) {
        const aff = await sql`
          select id from domanic.affiliates
          where slug = ${refSlug} and status = 'approved' limit 1`;
        if (aff.length) affiliateId = aff[0].id;
      }
    } catch {}

    await sql.begin(async (tx) => {
      // Cari customer lama (dedup by email, fallback HP) biar 1 orang = 1 customer.
      // Kalau ketemu, reuse + update kontak ke yang terbaru; kalau nggak, insert baru.
      const emailKey = (c.email || "").trim().toLowerCase() || null;
      const phoneKey = (c.phone || "").trim() || null;
      const existing = await tx`
        select id from domanic.customers
        where (${emailKey}::text is not null and lower(trim(email)) = ${emailKey})
           or (${emailKey}::text is null and ${phoneKey}::text is not null and trim(phone) = ${phoneKey})
        order by created_at desc limit 1`;
      let custId;
      if (existing.length) {
        custId = existing[0].id;
        await tx`
          update domanic.customers
          set name = ${c.name}, phone = ${c.phone}, email = ${c.email || null},
              address = ${c.address}, city = ${c.city || null}, notes = ${c.note || null}
          where id = ${custId}`;
      } else {
        const [cust] = await tx`
          insert into domanic.customers (name, phone, email, address, city, notes)
          values (${c.name}, ${c.phone}, ${c.email || null}, ${c.address}, ${c.city || null}, ${c.note || null})
          returning id`;
        custId = cust.id;
      }

      const [order] = await tx`
        insert into domanic.orders
          (order_number, customer_id, status, payment_status, payment_method,
           subtotal, discount, shipping, total, promo_code,
           name, phone, shipping_address, shipping_city, note,
           shipping_destination_id, shipping_courier, shipping_etd, affiliate_id)
        values
          ('DMN-' || to_char(now() at time zone 'Asia/Jakarta','YYYYMMDD') || '-' || lpad(nextval('domanic.order_seq')::text, 4, '0'),
           ${custId}, 'pending', 'unpaid', 'komerce',
           ${subtotal}, ${discount}, ${shipping}, ${total}, ${promoApplied},
           ${c.name}, ${c.phone}, ${c.address}, ${destinationLabel || c.city || null}, ${c.note || null},
           ${destinationId}, ${ship.service ? 'jne' : null}, ${ship.etd || null}, ${affiliateId})
        returning order_number`;
      orderNumber = order.order_number;

      for (const l of lines) {
        await tx`
          insert into domanic.order_items (order_id, product_slug, product_name, unit_price, qty, line_total)
          values (
            (select id from domanic.orders where order_number = ${orderNumber}),
            ${l.slug}, ${l.name}, ${l.unit}, ${l.qty}, ${l.lineTotal})`;
      }

      if (promoApplied) {
        await tx`update domanic.promo_codes set used_count = used_count + 1 where upper(code) = ${promoApplied}`;
      }

      // capture a lead from checkout (best effort)
      await tx`
        insert into domanic.leads (source, email, name, phone)
        values ('checkout', ${c.email || null}, ${c.name}, ${c.phone})`;
    });

    kabariSalam("order.dibuat", orderNumber);

    // Email konfirmasi order (best-effort, jangan blokir alur order).
    try {
      const { subject, html } = orderConfirmationEmail({
        orderNumber, name: c.name,
        items: lines.map((l) => ({ name: l.name, qty: l.qty, lineTotal: l.lineTotal })),
        subtotal, discount, shipping, total, promoCode: promoApplied,
      });
      await sendEmail({ to: c.email, subject, html });
    } catch (e) {
      // diamkan, order tetap jadi
    }

    // Pembayaran dibuat nanti di halaman /pay saat customer pilih metode
    // (VA bank / QRIS), lewat startKomercePayment. Order tetap tersimpan
    // (payment_status 'unpaid') sampai itu.
    return { ok: true, orderNumber };
  } catch (e) {
    return { ok: false, error: "Gagal: " + (e?.message || String(e)) };
  }
}

// List metode bayar Komerce buat picker di halaman /pay.
export async function getKomerceMethods() {
  try {
    return { ok: true, methods: await getMethods() };
  } catch {
    return { ok: false, methods: [] };
  }
}

// Bikin transaksi Komerce untuk metode yang dipilih customer, lalu balikin
// payment_url (halaman bayar hosted Komerce) buat di-redirect.
// paymentType: "qris" | "bank_transfer". channelCode wajib untuk bank_transfer.
export async function startKomercePayment(orderNumber, channelCode, paymentType) {
  const clean = (orderNumber || "").trim();
  if (!clean) return { ok: false, error: "Order nggak ketemu." };
  const type = paymentType === "qris" ? "qris" : "bank_transfer";
  if (type === "bank_transfer" && !channelCode) {
    return { ok: false, error: "Pilih bank dulu." };
  }
  try {
    const sql = getSql();
    const rows = await sql`
      select o.order_number, o.total, o.payment_status, o.name, o.phone, c.email
      from domanic.orders o
      left join domanic.customers c on c.id = o.customer_id
      where o.order_number = ${clean} limit 1`;
    if (rows.length === 0) return { ok: false, error: "Order nggak ketemu." };
    const o = rows[0];
    if (o.payment_status === "paid") return { ok: false, error: "Order ini sudah dibayar." };

    const items = await sql`
      select product_name, qty, unit_price
      from domanic.order_items
      where order_id = (select id from domanic.orders where order_number = ${clean})`;

    const pay = await createPayment({
      orderNumber: o.order_number,
      amount: o.total,
      paymentType: type,
      channelCode,
      customer: { name: o.name, email: o.email, phone: o.phone },
      items: items.map((it) => ({ name: it.product_name, quantity: it.qty, price: it.unit_price })),
    });

    await sql`
      update domanic.orders
      set komerce_payment_id = ${pay.paymentId}, komerce_payment_url = ${pay.paymentUrl},
          payment_status = 'pending'
      where order_number = ${clean}`;

    return { ok: true, paymentUrl: pay.paymentUrl };
  } catch (e) {
    console.error("[komerce] gagal bikin pembayaran", clean, type, e?.message);
    return { ok: false, error: "Gagal menyiapkan pembayaran, coba lagi." };
  }
}

// Cek status pembayaran order (dipakai "ruang tunggu" di /pay buat auto-lanjut
// ke thank-you begitu webhook nandain lunas). Cuma baca DB, murah di-poll.
export async function getOrderPaymentStatus(orderNumber) {
  const clean = (orderNumber || "").trim();
  if (!clean) return { ok: false };
  try {
    const sql = getSql();
    const rows = await sql`
      select payment_status from domanic.orders where order_number = ${clean} limit 1`;
    if (rows.length === 0) return { ok: false };
    return { ok: true, paymentStatus: rows[0].payment_status };
  } catch {
    return { ok: false };
  }
}

// Newsletter / lead capture
export async function subscribeLead(email, persona, source, name, phone) {
  const clean = (email || "").trim();
  if (!clean || !clean.includes("@")) return { ok: false, error: "Email nggak valid." };
  const src = source === "persona" ? "persona" : "newsletter";
  const nm = (name || "").toString().trim().slice(0, 120) || null;
  const ph = (phone || "").toString().trim().slice(0, 40) || null;
  try {
    const sql = getSql();
    await sql`
      insert into domanic.leads (source, email, persona, name, phone)
      values (${src}, ${clean}, ${persona || null}, ${nm}, ${ph})`;
  } catch (e) {
    return { ok: false, error: "Gagal subscribe, coba lagi." };
  }

  // Kirim email hasil quiz (best-effort). Gagal kirim nggak bikin lead gagal.
  if (src === "persona" && persona) {
    try {
      const product = products.find((p) => p.slug === persona);
      if (product) {
        const { subject, html } = personaResultEmail(product, nm);
        await sendEmail({ to: clean, subject, html });
      }
    } catch (e) {
      // diamkan, lead tetap tersimpan
    }
  }

  if (src === "newsletter") {
    try {
      const { subject, html } = welcomeEmail({ name: nm });
      await sendEmail({ to: clean, subject, html });
    } catch (e) {
      // diamkan, lead tetap tersimpan
    }
  }

  return { ok: true };
}
