"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart, rupiah } from "@/components/cart/CartContext";
import { createOrder, checkPromo, findDestinations, quoteShipping } from "@/app/checkout/actions";
import { trackBeginCheckout } from "@/lib/analytics";
import { parseCheckoutLink } from "@/lib/checkoutLink";

const FREE_SHIP_MIN = 500000;

export default function CheckoutPage() {
  const { items, clear, replaceItems, subtotal, ready: cartReady } = useCart();
  const router = useRouter();

  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", city: "", note: "" });
  const [promo, setPromo] = useState("");
  const [promoState, setPromoState] = useState({ discount: 0, message: "", valid: false, freeship: false });
  const [checking, setChecking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [error, setError] = useState("");
  const [linkRead, setLinkRead] = useState(false);
  const ready = cartReady && linkRead;

  // Link checkout dari WhatsApp: isi keranjang + pasang promo, lalu bersihin URL
  // biar refresh nggak ngulang. Harga nggak ikut link, tetap dihitung server.
  useEffect(() => {
    if (!cartReady || linkRead) return;
    const link = parseCheckoutLink(window.location.search);
    if (link.items.length > 0) replaceItems(link.items);
    if (link.promo) {
      setPromo(link.promo);
      applyPromo(link.promo, link.items.length > 0 ? link.items : items);
    }
    if (link.found) router.replace(`/checkout${link.rest}`, { scroll: false });
    setLinkRead(true);
  }, [cartReady, linkRead]); // eslint-disable-line react-hooks/exhaustive-deps

  // Tujuan pengiriman (autocomplete RajaOngkir) + ongkir real-time JNE
  const [destQuery, setDestQuery] = useState("");
  const [destOptions, setDestOptions] = useState([]);
  const [dest, setDest] = useState(null); // { id, label }
  const [ship, setShip] = useState({ cost: null, etd: null, firstOrder: false, loading: false });
  const debounceRef = useRef(null);

  useEffect(() => {
    if (dest || destQuery.trim().length < 3) {
      setDestOptions([]);
      return;
    }
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      const opts = await findDestinations(destQuery);
      setDestOptions(opts);
    }, 450);
    return () => clearTimeout(debounceRef.current);
  }, [destQuery, dest]);

  // Email + HP ikut dikirim: server yang nentuin ini order pertama atau bukan.
  // Ditunda sebentar biar nggak manggil server tiap ketikan.
  useEffect(() => {
    let alive = true;
    async function run() {
      if (items.length === 0) return;
      if (subtotal >= FREE_SHIP_MIN) {
        setShip({ cost: 0, etd: null, firstOrder: false, loading: false });
        return;
      }
      if (!dest) {
        setShip({ cost: null, etd: null, firstOrder: false, loading: false });
        return;
      }
      setShip((s) => ({ ...s, loading: true }));
      const q = await quoteShipping(
        dest.id,
        items.map((it) => ({ slug: it.slug, qty: it.qty })),
        { email: form.email, phone: form.phone }
      );
      if (!alive) return;
      setShip({ cost: q.cost, etd: q.etd, firstOrder: q.firstOrder, loading: false });
    }
    const timer = setTimeout(run, 400);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [dest, subtotal, items, form.email, form.phone]);

  // begin_checkout sekali per mount (refresh halaman = fire lagi, itu normal).
  const trackedRef = useRef(false);
  useEffect(() => {
    if (!ready || trackedRef.current || items.length === 0) return;
    trackedRef.current = true;
    trackBeginCheckout(items.map((it) => ({ slug: it.slug, qty: it.qty })));
  }, [items, ready]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const promoFreeship = promoState.valid && promoState.freeship;
  const shipping = (subtotal >= FREE_SHIP_MIN || promoFreeship) ? 0 : ship.cost;
  const discount = promoState.valid ? promoState.discount : 0;
  const total = Math.max(0, subtotal - discount + (shipping || 0));

  async function applyPromo(code = promo, cart = items) {
    if (cart.length === 0) return;
    setChecking(true);
    const lines = cart.map((it) => ({ slug: it.slug, lineTotal: it.price * it.qty }));
    const res = await checkPromo(code, lines.reduce((s, l) => s + l.lineTotal, 0), lines);
    setPromoState({ discount: res.discount || 0, message: res.message || "", valid: !!res.valid, freeship: !!res.freeship });
    setChecking(false);
  }

  async function submit() {
    setError("");
    if (!form.name || !form.phone || !form.email || !form.address) {
      setError("Nama, email, nomor HP, dan alamat wajib diisi.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Email-nya belum bener.");
      return;
    }
    if (subtotal < FREE_SHIP_MIN && !dest) {
      setError("Pilih kecamatan/kota tujuan dulu buat hitung ongkir.");
      return;
    }
    setSubmitting(true);
    const res = await createOrder({
      items: items.map((it) => ({ slug: it.slug, qty: it.qty })),
      customer: form,
      promoCode: promoState.valid ? promo : "",
      destination: dest,
      shownTotal: total,
    });
    if (!res.ok) {
      setSubmitting(false);
      setError(res.error || "Gagal membuat order.");
      if (res.ship) setShip({ ...res.ship, loading: false });
      if (res.promo) setPromoState(res.promo);
      return;
    }

    // Tandai lagi diarahkan DULU, baru kosongkan keranjang: kalau kebalik,
    // halaman sempat nampilin "keranjang kosong" sebelum nyampe /pay.
    setRedirecting(true);
    clear();
    router.push(`/pay/${encodeURIComponent(res.orderNumber)}`);
  }

  // Keranjang dibaca dari localStorage setelah mount; jangan keburu nampilin
  // "keranjang kosong" sebelum kebaca (bikin flash halaman kosong).
  if (!ready) {
    return <div className="wrap checkout checkout--empty" aria-busy="true" />;
  }

  if (redirecting) {
    return (
      <div className="wrap checkout checkout--empty">
        <h1>Checkout</h1>
        <p>Order kebuat! Mengarahkan ke halaman pembayaran...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="wrap checkout checkout--empty">
        <h1>Checkout</h1>
        <p>Keranjang kamu masih kosong.</p>
        <Link className="btn btn--solid" href="/#collection">Lihat collection</Link>
      </div>
    );
  }

  return (
    <div className="wrap checkout">
      <h1>Checkout</h1>
      <div className="checkout__grid">
        <div className="checkout__form">
          <h3>Detail pengiriman</h3>
          <div className="field">
            <label>Nama lengkap *</label>
            <input value={form.name} onChange={set("name")} placeholder="Nama kamu" />
          </div>
          <div className="field">
            <label>Nomor HP / WhatsApp *</label>
            <input value={form.phone} onChange={set("phone")} placeholder="08xxxxxxxxxx" />
          </div>
          <div className="field">
            <label>Email *</label>
            <input type="email" value={form.email} onChange={set("email")} placeholder="email@kamu.com" />
          </div>
          <div className="field">
            <label>Alamat lengkap *</label>
            <textarea value={form.address} onChange={set("address")} rows={3} placeholder="Jalan, nomor, kelurahan, kecamatan, kode pos" />
          </div>
          <div className="field field--dest">
            <label>Kecamatan / kota tujuan *</label>
            <input
              value={dest ? dest.label : destQuery}
              onChange={(e) => {
                setDest(null);
                setDestQuery(e.target.value);
              }}
              placeholder="Ketik minimal 3 huruf, mis. Pondok Gede"
              autoComplete="off"
            />
            {destOptions.length > 0 && !dest && (
              <ul className="dest__options">
                {destOptions.map((o) => (
                  <li key={o.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setDest(o);
                        setDestQuery("");
                        setDestOptions([]);
                      }}
                    >
                      {o.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <p className="field__hint">Dipakai buat hitung ongkir JNE dari gudang kami di Bekasi.</p>
          </div>
          <div className="field">
            <label>Catatan (opsional)</label>
            <textarea value={form.note} onChange={set("note")} rows={2} placeholder="Catatan buat kurir / hadiah" />
          </div>
        </div>

        <aside className="checkout__summary">
          <h3>Ringkasan order</h3>
          <div className="summary__items">
            {items.map((it) => (
              <div className="summary__row" key={it.slug}>
                <img src={it.image} alt={it.name} />
                <div>
                  <p className="summary__name">{it.name}</p>
                  <p className="summary__qty">{it.qty} × {rupiah(it.price)}</p>
                </div>
                <span className="summary__line">{rupiah(it.price * it.qty)}</span>
              </div>
            ))}
          </div>

          <div className="promoform">
            <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Kode promo (mis. DOMANIC10)" />
            <button type="button" onClick={() => applyPromo()} disabled={checking}>{checking ? "..." : "Pakai"}</button>
          </div>
          {promoState.message && (
            <p className={`promoform__msg ${promoState.valid ? "ok" : "bad"}`}>{promoState.message}</p>
          )}

          <div className="summary__totals">
            <div><span>Subtotal</span><span>{rupiah(subtotal)}</span></div>
            {discount > 0 && <div className="disc"><span>Diskon</span><span>- {rupiah(discount)}</span></div>}
            <div>
              <span>Ongkir{ship.etd ? ` (JNE, est. ${ship.etd} hari)` : " (JNE)"}</span>
              <span>
                {subtotal >= FREE_SHIP_MIN || promoFreeship || (ship.firstOrder && !ship.loading)
                  ? "Gratis"
                  : ship.loading
                  ? "Menghitung..."
                  : shipping == null
                  ? "Pilih tujuan"
                  : rupiah(shipping)}
              </span>
            </div>
            <div className="grand"><span>Total</span><span>{rupiah(total)}</span></div>
          </div>

          {subtotal < FREE_SHIP_MIN && !promoFreeship && !ship.firstOrder && (!form.email || !form.phone) && (
            <p className="field__hint">Order pertama? Ongkirnya gratis. Isi email dan nomor HP dulu, nanti kehitung otomatis.</p>
          )}

          {error && <p className="checkout__err">{error}</p>}

          <button className="btn btn--solid checkout__submit" type="button" onClick={submit} disabled={submitting}>
            {submitting ? "Memproses..." : "Bayar sekarang"}
          </button>
          <p className="checkout__paynote">
            Pembayaran aman via Komerce. Bisa pakai QRIS (GoPay, OVO, Dana, ShopeePay) atau transfer bank (Virtual Account).
          </p>
        </aside>
      </div>
    </div>
  );
}
