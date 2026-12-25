// Server-only: isi artikel terjadwal berat, jangan diimport dari komponen client.
import { articles } from "@/lib/journal";
import { suasanaArticles } from "@/lib/suasana";

// Klaster suasana terbit 1 per hari mulai START, urut sesuai lib/suasana.
const START = "2026-12-26";
const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

let urutan = 0; // artikel bertanggal sendiri tidak makan slot antrean
const scheduled = suasanaArticles.map((a) => {
  const d = new Date(`${a.date || START}T00:00:00Z`);
  if (!a.date) d.setUTCDate(d.getUTCDate() + urutan++);
  return {
    ...a,
    image: `/images/journal/s-${a.slug}.jpg`,
    date: d.toISOString().slice(0, 10),
    dateDisplay: `${d.getUTCDate()} ${BULAN[d.getUTCMonth()]} ${d.getUTCFullYear()}`,
    readTime: "3 menit",
  };
});

const all = [...scheduled, ...articles];

export const findArticle = (slug) => all.find((a) => a.slug === slug);

// Tanggal WIB. Halaman yang memakai ini wajib punya `revalidate`.
export const isPublished = (a) =>
  a.date <= new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);

export const publishedArticles = () =>
  all.filter(isPublished).sort((a, b) => b.date.localeCompare(a.date));
