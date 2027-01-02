"use client";

import { usePathname } from "next/navigation";

// Sembunyiin header/footer/cart storefront di area admin dan halaman
// standalone: link-in-bio (/bio + alias /instagram /tiktok) dan game /blending.
const STANDALONE_PATHS = new Set(["/bio", "/instagram", "/tiktok", "/blending"]);

export default function SiteChrome({ children }) {
  const pathname = usePathname() || "";
  if (pathname.startsWith("/admin") || STANDALONE_PATHS.has(pathname)) return null;
  return <>{children}</>;
}
