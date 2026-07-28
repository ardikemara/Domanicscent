import BioPage from "@/components/BioPage";

// Link-in-bio untuk sosmed. Kanonik di /bio; alias /instagram dan /tiktok
// render halaman yang sama dengan utm_source berbeda. noindex + follow:
// tidak perlu diindeks Google, tapi link-nya tetap dialirkan.
export const metadata = {
  title: "DOMANIC · Link",
  description: "Extrait de parfum Indonesia. Kuis persona, belanja, journal.",
  alternates: { canonical: "/bio" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "DOMANIC · Wear Your Identity",
    description: "Extrait de parfum Indonesia. Kuis persona, belanja, journal.",
    images: [{ url: "/images/hero.jpg", width: 1200, height: 800 }],
  },
};

export default function Page() {
  return <BioPage source="instagram" />;
}
