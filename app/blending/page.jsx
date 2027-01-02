import BlendingGame from "@/components/BlendingGame";

// Game "Domanic Blending". Isinya satu file HTML mandiri di
// public/blending-game, ditampilkan satu layar penuh tanpa header/footer.
export const metadata = {
  title: "Domanic Blending · Game Meracik Parfum",
  description:
    "Belajar top, middle, dan base note, lalu racik parfum pesanan pelanggan dalam 60 detik. Dapatkan gelar Perfume Specialist Domanic Scent.",
  alternates: { canonical: "/blending" },
  openGraph: {
    title: "Domanic Blending · Berani meracik dalam 60 detik?",
    description: "Kenali top, middle, dan base note, lalu layani pelangganmu. Gratis, main langsung dari HP.",
    url: "/blending",
    siteName: "DOMANIC",
    locale: "id_ID",
    type: "website",
    // ganti nama file kalau gambarnya berubah, supaya WhatsApp dan Facebook tidak memakai cache lama
    images: [{ url: "/images/blending/og-kertas.jpg", width: 1200, height: 630, alt: "Game Domanic Blending" }],
  },
};

export default function Page() {
  return <BlendingGame />;
}
