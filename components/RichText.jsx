import Link from "next/link";
import { findArticle, isPublished } from "@/lib/schedule";

// Teks dengan link [label](/path). Link ke artikel yang belum terbit jadi teks biasa.
export default function RichText({ text }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return part;
    const [, label, href] = m;
    const target = href.startsWith("/journal/") && findArticle(href.slice(9).split("#")[0]);
    if (target && !isPublished(target)) return label;
    return <Link key={i} href={href}>{label}</Link>;
  });
}
