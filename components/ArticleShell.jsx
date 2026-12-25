import ArticleProductCta from "@/components/ArticleProductCta";

const BASE = "https://www.domanicscent.com";

export function articleMetadata(meta) {
  return {
    title: `${meta.seoTitle || meta.title} · DOMANIC`,
    description: meta.description,
    alternates: { canonical: `/journal/${meta.slug}` },
    openGraph: {
      type: "article",
      url: `/journal/${meta.slug}`,
      title: meta.title,
      description: meta.description,
      publishedTime: meta.date,
      images: [{ url: meta.image, width: 1600, height: 893 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default function ArticleShell({ meta, h1, lead, alt, faqs, next, children }) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: meta.title,
      description: meta.description,
      datePublished: meta.date,
      image: [`${BASE}${meta.image}`],
      author: { "@type": "Organization", name: "Domanic Scent" },
      publisher: { "@type": "Organization", name: "Domanic Scent", url: BASE },
      mainEntityOfPage: `${BASE}/journal/${meta.slug}`,
      inLanguage: "id-ID",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <article className="wrap infopage article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="eyebrow">{meta.eyebrow}</p>
      <h1>{h1}</h1>
      <p className="article__meta">{meta.dateDisplay} · {meta.readTime} baca</p>
      <p className="infopage__lead">{lead}</p>
      <figure className="article__fig">
        <img src={meta.image} alt={alt} width="1600" height="893" />
      </figure>
      {children}
      <ArticleProductCta />
      <section className="infopage__item article__faq">
        <h2>Pertanyaan yang sering muncul</h2>
        {faqs.map((f) => (
          <div key={f.q} className="article__faqitem">
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>
      <div className="infopage__foot">
        <p>{next}</p>
      </div>
    </article>
  );
}
