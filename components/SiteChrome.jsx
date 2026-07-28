"use client";

import { usePathname } from "next/navigation";

// Sembunyiin header/footer/cart storefront di area admin dan halaman
// link-in-bio (/bio + alias /instagram /tiktok, tampil standalone).
const BIO_PATHS = new Set(["/bio", "/instagram", "/tiktok"]);

export default function SiteChrome({ children }) {
  const pathname = usePathname() || "";
  if (pathname.startsWith("/admin") || BIO_PATHS.has(pathname)) return null;
  return <>{children}</>;
}
