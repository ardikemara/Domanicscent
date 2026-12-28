import { products } from "./products.js";

const MAX_QTY = 10;

// Link checkout: /checkout?items=velvet-rum:1,lily-wood:2&promo=DOMANIC10&src=wa
// Slug nggak dikenal diabaikan, qty dibatasi 1-10, harga selalu dari lib/products.js.
// rest = parameter lain (utm, fbclid) yang tetap dibiarkan di URL.
export function parseCheckoutLink(search) {
  const params = new URLSearchParams(search);
  const found = ["items", "promo", "src"].some((k) => params.has(k));

  const qtys = new Map();
  for (const part of (params.get("items") || "").split(",")) {
    const [slug, rawQty] = part.trim().toLowerCase().split(":");
    const qty = Math.max(1, parseInt(rawQty, 10) || 1);
    qtys.set(slug, Math.min(MAX_QTY, (qtys.get(slug) || 0) + qty));
  }
  const items = products
    .filter((p) => qtys.has(p.slug))
    .map((p) => ({ slug: p.slug, name: p.name, price: p.price, image: p.image, qty: qtys.get(p.slug) }));

  const promo = (params.get("promo") || "").trim().toUpperCase().slice(0, 40);

  for (const k of ["items", "promo", "src"]) params.delete(k);
  const rest = params.toString();
  return { found, items, promo, rest: rest ? `?${rest}` : "" };
}
