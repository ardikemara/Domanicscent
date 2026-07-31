"use client";

import Link from "next/link";
import {
  BIO_HANDLE,
  BIO_TAGLINE,
  bioCards,
  bioProductSlugs,
  bioJournalSlugs,
  bioAffiliate,
  withBioUtm,
} from "@/lib/bioLinks";
import { products } from "@/lib/products";
import { getArticle } from "@/lib/journal";
import { trackBioClick } from "@/lib/analytics";

// Halaman Link-in-Bio (dipakai /bio, /instagram, /tiktok lewat prop source).
// Semua isi kartu dari lib/bioLinks.js. Tiap klik nge-fire bio_link_click.
// Mobile-first: kolom sempit di tengah, 100% traffic-nya dari HP.
export default function BioPage({ source }) {
  const click = (label) => () => trackBioClick(label, source);
  const utm = (href) => withBioUtm(href, source);

  const cards = bioCards.filter((c) => c.enabled);
  const chips = bioProductSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter(Boolean);
  const articles = bioJournalSlugs.map((slug) => getArticle(slug)).filter(Boolean);

  return (
    <div className="bio">
      <header className="bio__head">
        <p className="bio__logo">DOMANIC</p>
        <p className="bio__tagline">{BIO_TAGLINE}</p>
        <p className="bio__handle">{BIO_HANDLE}</p>
      </header>

      {cards.map((c) => {
        const isExternal = !c.href.startsWith("/");
        const cls =
          c.style === "primary"
            ? "bio__card bio__card--primary"
            : c.style === "row"
            ? "bio__row"
            : "bio__card";
        const inner = (
          <>
            {c.badge && <span className="bio__badge">{c.badge}</span>}
            <span className="bio__cardtitle">{c.title}</span>
            {c.sub && <span className="bio__cardsub">{c.sub}</span>}
          </>
        );
        return isExternal ? (
          <a key={c.id} className={cls} href={c.href} target="_blank" rel="noopener noreferrer" onClick={click(c.id)}>
            {inner}
          </a>
        ) : (
          <Link key={c.id} className={cls} href={utm(c.href)} onClick={click(c.id)}>
            {inner}
          </Link>
        );
      })}

      <p className="bio__sectionlabel">Pilih parfummu</p>
      <div className="bio__chips">
        {chips.map((p) => (
          <Link
            key={p.slug}
            className="bio__chip"
            href={utm(`/products/${p.slug}`)}
            onClick={click(`product_${p.slug}`)}
          >
            {p.name}
          </Link>
        ))}
      </div>

      <p className="bio__sectionlabel">Dari Journal</p>
      <div className="bio__articles">
        {articles.map((a) => (
          <Link
            key={a.slug}
            className="bio__article"
            href={utm(`/journal/${a.slug}`)}
            onClick={click(`journal_${a.slug}`)}
          >
            <img src={a.image} alt={a.title} width="72" height="48" loading="lazy" />
            <span>{a.title}</span>
          </Link>
        ))}
      </div>

      {bioAffiliate.enabled && (
        <Link
          className="bio__affiliate"
          href={utm(bioAffiliate.href)}
          onClick={click("affiliate")}
        >
          <span className="bio__cardtitle">{bioAffiliate.title}</span>
          <span className="bio__cardsub">{bioAffiliate.sub}</span>
        </Link>
      )}

      <footer className="bio__foot">
        <Link href={utm("/")} onClick={click("home")}>domanicscent.com</Link>
      </footer>
    </div>
  );
}
