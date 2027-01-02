import Link from "next/link";
import { products } from "@/lib/products";
import { publishedArticles } from "@/lib/schedule";
import ProductCard from "@/components/ProductCard";
import NewsletterForm from "@/components/NewsletterForm";
import TrackViewItemList from "@/components/analytics/TrackViewItemList";

export function Collection() {
  return (
    <section className="sec collection" id="collection">
      <TrackViewItemList slugs={products.map((p) => p.slug)} listName="Homepage Collection" />
      <div className="wrap">
        <div className="sec__head">
          <p className="eyebrow">Empat parfum · Satu jadi milikmu</p>
          <h2>The Signature Collection</h2>
          <div className="rule" />
        </div>
        <div className="grid4">
          {products.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function PersonaTeaser() {
  return (
    <section className="quiz" id="persona">
      <div className="wrap quiz__inner">
        <p className="eyebrow">Bingung mulai dari mana?</p>
        <h2>Find your persona</h2>
        <p>Jawab beberapa pertanyaan, nanti kami cariin parfum yang sesuai kepribadianmu.</p>
        <div className="chips">
          <span className="chip">The Midnight Intellectual</span>
          <span className="chip">The Free-Spirited Explorer</span>
          <span className="chip">The Graceful Muse</span>
          <span className="chip">The Bold Charmer</span>
        </div>
        <Link className="btn btn--solid" href="/persona">Mulai kuis 60 detik</Link>
      </div>
    </section>
  );
}

export function WhyDomanic() {
  const items = [
    {
      img: "/images/why-photo-1.webp",
      alt: "Tangan meracik formula parfum dengan pipet",
      h: "Created, not cooked",
      p: "Setiap wangi dimulai dari persona dan cerita, baru aromanya disusun. Kami bikin identitas, bukan resep.",
    },
    {
      img: "/images/why-photo-2.webp",
      alt: "Menandai tanggal maserasi di kalender",
      h: "Time-crafted",
      p: "Kami ikut ritme luxury house: berminggu maserasi, berbulan revisi. Karena luxury nggak bisa instan.",
    },
    {
      img: "/images/why-photo-3.webp",
      alt: "Botol Domanic diistirahatkan di rak untuk matang",
      h: "Fully matured",
      p: "Tiap batch diistirahatkan 2 sampai 4 minggu biar notes-nya nyatu, alkoholnya melembut, karakternya keluar penuh.",
    },
  ];
  return (
    <section className="sec why" id="why">
      <div className="wrap">
        <div className="sec__head">
          <p className="eyebrow">Why Domanic</p>
          <h2>Bedanya ada di proses, pelan tapi sungguh-sungguh</h2>
          <div className="rule" />
        </div>
        <div className="usp">
          {items.map((it) => (
            <div className="usp__item" key={it.h}>
              <div className="usp__media"><img src={it.img} alt={it.alt} /></div>
              <div className="usp__txt">
                <h3>{it.h}</h3>
                <p>{it.p}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlendingTeaser() {
  return (
    <section className="blend" id="blending">
      <div className="wrap blend__inner">
        <div className="blend__txt">
          <p className="eyebrow">Domanic Blending</p>
          <h2>Sekarang giliran kamu yang meracik</h2>
          <p>
            Kenalan dulu sama top, middle, dan base note. Lalu layani pelangganmu dalam 60 detik,
            dan lihat kamu pantas jadi Perfume Specialist atau belum.
          </p>
          <Link className="btn blend__btn" href="/blending">Mulai meracik</Link>
        </div>
        <div className="blend__media" aria-hidden="true">
          <img src="/images/blending/main.webp" alt="" width="540" height="1169" loading="lazy" />
          <img src="/images/blending/kartu.webp" alt="" width="540" height="960" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section className="story" id="story">
      <div className="story__bg" aria-hidden="true" />
      <div className="wrap story__inner">
        <p className="eyebrow">Fragrance as identity</p>
        <blockquote>Setiap wangi adalah chapter. Setiap chapter adalah kamu.</blockquote>
        <p>
          Wangi nggak bisa difoto, tapi karakter bisa. Tiap Domanic dibikin biar kerasa kayak sosok
          yang kamu kenali begitu dipakai, dan terus nempel di ingatan.
        </p>
        <cite>Welcome to Domanic</cite>
      </div>
    </section>
  );
}

export function JournalTeaser() {
  return (
    <section className="sec journalhome" id="journal">
      <div className="wrap">
        <div className="sec__head">
          <p className="eyebrow">Journal</p>
          <h2>Kenalan lebih dalam sama parfum</h2>
          <div className="rule" />
        </div>
        <div className="journalhome__grid">
          {publishedArticles().slice(0, 3).map((a) => (
            <Link key={a.slug} href={`/journal/${a.slug}`} className="journal__card">
              <div className="journal__thumb"><img src={a.image} alt={a.title} loading="lazy" /></div>
              <p className="eyebrow">{a.eyebrow}</p>
              <h3>{a.title}</h3>
              <p className="journal__desc">{a.description}</p>
              <p className="journal__meta">{a.dateDisplay} · {a.readTime} baca</p>
            </Link>
          ))}
        </div>
        <div className="journalhome__more">
          <Link className="btn btn--ghost" href="/journal">Lihat semua artikel</Link>
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  return (
    <section className="news">
      <div className="wrap news__inner">
        <p className="eyebrow">Stay in the story</p>
        <h2>Temukan persona profile-mu</h2>
        <p>Gabung buat early drops, styling notes, dan promo khusus member.</p>
        <NewsletterForm />
      </div>
    </section>
  );
}
