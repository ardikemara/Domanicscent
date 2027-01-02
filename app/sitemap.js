import { products } from "@/lib/products";
import { publishedArticles } from "@/lib/schedule";

const BASE = "https://www.domanicscent.com";

export const revalidate = 3600;

export default function sitemap() {
  const now = new Date();

  const staticPages = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/persona`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/blending`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/shipping`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/garansi`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/privasi`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/syarat-ketentuan`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/journal`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE}/journal/kamus-istilah-parfum`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  const productPages = products.map((p) => ({
    url: `${BASE}/products/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const personaPages = products.map((p) => ({
    url: `${BASE}/persona/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const articlePages = publishedArticles().map((a) => ({
    url: `${BASE}/journal/${a.slug}`,
    lastModified: new Date(a.updated || a.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticPages, ...productPages, ...personaPages, ...articlePages];
}
