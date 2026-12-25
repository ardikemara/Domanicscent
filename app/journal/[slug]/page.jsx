import { notFound } from "next/navigation";
import ArticleShell, { articleMetadata } from "@/components/ArticleShell";
import RichText from "@/components/RichText";
import { findArticle, isPublished } from "@/lib/schedule";

// Dirender per request: 404 yang di-cache ISR tidak berubah jadi 200 saat jadwalnya tiba.
export const dynamic = "force-dynamic";

export function generateMetadata({ params }) {
  const meta = findArticle(params.slug);
  return meta && isPublished(meta) ? articleMetadata(meta) : {};
}

export default function Page({ params }) {
  const meta = findArticle(params.slug);
  if (!meta || !isPublished(meta)) notFound();

  return (
    <ArticleShell
      meta={meta}
      h1={meta.title}
      lead={meta.lead}
      alt={meta.alt}
      faqs={meta.faqs.map(([q, a]) => ({ q, a }))}
      next={<RichText text={meta.next} />}
    >
      {meta.sections.map(([h2, ...blocks]) => (
        <section key={h2} className="infopage__item">
          <h2>{h2}</h2>
          {blocks.map((b, i) =>
            typeof b === "string" ? (
              <p key={i}><RichText text={b} /></p>
            ) : (
              <table key={i} className="article__table">
                <thead>
                  <tr>{b[0].map((c) => <th key={c}>{c}</th>)}</tr>
                </thead>
                <tbody>
                  {b.slice(1).map((row) => (
                    <tr key={row[0]}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            )
          )}
        </section>
      ))}
    </ArticleShell>
  );
}
