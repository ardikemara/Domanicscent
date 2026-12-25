"use client";

import Link from "next/link";
import {
  BIO_TAGLINE,
  BIO_MOTTO,
  BIO_COVER,
  bioPromo,
  bioCards,
  bioProducts,
  bioJournalSlugs,
  bioJournalGroups,
  bioAffiliate,
  withBioUtm,
} from "@/lib/bioLinks";
import { products, rupiah } from "@/lib/products";
import { getArticle } from "@/lib/journal";
import { trackBioClick } from "@/lib/analytics";

// Halaman Link-in-Bio (dipakai /bio, /instagram, /tiktok lewat prop source).
// Semua isi dari lib/bioLinks.js. Tiap klik nge-fire bio_link_click.
// Mobile-first: kolom sempit di tengah, 100% traffic-nya dari HP.
export default function BioPage({ source }) {
  const click = (label) => () => trackBioClick(label, source);
  const utm = (href) => withBioUtm(href, source);

  const items = bioProducts
    .map((b) => ({ ...products.find((p) => p.slug === b.slug), mood: b.image }))
    .filter((p) => p.name);

  const articleRows = (slugs) =>
    slugs
      .map((slug) => getArticle(slug))
      .filter(Boolean)
      .map((a) => (
        <Link
          key={a.slug}
          className="bio__item"
          href={utm(`/journal/${a.slug}`)}
          onClick={click(`journal_${a.slug}`)}
        >
          <img src={a.image} alt="" width="72" height="56" loading="lazy" />
          <span>{a.title}</span>
        </Link>
      ));

  return (
    <div className="bio">
      <header className="bio__head">
        <img className="bio__cover" src={BIO_COVER} alt="Parfum Domanic di meja kayu, ditemani espresso" />
        <h1 className="bio__logo">DOMANIC</h1>
        <p className="bio__motto">{BIO_MOTTO}</p>
        <p className="bio__tagline">{BIO_TAGLINE}</p>
      </header>

      <div className="bio__body">
        {bioCards.filter((c) => c.enabled).map((c) => {
          const cls = `bio__card bio__card--${c.style}`;
          const inner = (
            <>
              {c.style === "wa" && <WaIcon />}
              <span className="bio__cardtitle">{c.title}</span>
              {c.sub && <span className="bio__cardsub">{c.sub}</span>}
            </>
          );
          return c.href.startsWith("/") ? (
            <Link key={c.id} className={cls} href={utm(c.href)} onClick={click(c.id)}>{inner}</Link>
          ) : (
            <a key={c.id} className={cls} href={c.href} target="_blank" rel="noopener noreferrer" onClick={click(c.id)}>{inner}</a>
          );
        })}

        {bioPromo.enabled && (
          <p className="bio__promo">
            <b>{bioPromo.code}</b> · {bioPromo.text}
          </p>
        )}

        <h2 className="bio__label">Empat persona, satu yang kamu</h2>
        <div className="bio__tiles">
          {items.map((p) => (
            <Link
              key={p.slug}
              className="bio__tile"
              href={utm(`/products/${p.slug}`)}
              onClick={click(`product_${p.slug}`)}
            >
              <img src={p.mood} alt="" />
              <span>
                <b>{p.name}</b>
                <small>{p.persona}</small>
              </span>
            </Link>
          ))}
        </div>
        <p className="bio__price">Extrait de parfum · 50 ml · {rupiah(products[0].price)}</p>

        <h2 className="bio__label">Dari Journal</h2>
        {articleRows(bioJournalSlugs)}
        {bioJournalGroups.map((g) => {
          const rows = articleRows(g.slugs);
          return (
            <details key={g.title} className="bio__group">
              <summary>{g.title} <small>{rows.length} artikel</small></summary>
              {rows}
            </details>
          );
        })}

        {bioAffiliate.enabled && (
          <Link className="bio__affiliate" href={utm(bioAffiliate.href)} onClick={click("affiliate")}>
            <span className="bio__cardtitle">{bioAffiliate.title}</span>
            <span className="bio__cardsub">{bioAffiliate.sub}</span>
          </Link>
        )}

        <div className="bio__foot">
          <Link href={utm("/")} onClick={click("home")}>domanicscent.com</Link>
          <a href="https://wa.me/6285871007891" target="_blank" rel="noopener noreferrer" onClick={click("wa_foot")}>
            WhatsApp 0858-7100-7891
          </a>
        </div>
      </div>
    </div>
  );
}

function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
