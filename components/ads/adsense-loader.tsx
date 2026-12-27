"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

const blockedPrefixes = [
  "/access",
  "/account",
  "/admin",
  "/auth",
  "/checkout",
  "/forgot-password",
  "/login",
  "/payment",
  "/reset-password",
  "/signup",
];

export function AdSenseLoader({ client }: { client: string }) {
  const pathname = usePathname();
  if (blockedPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) return null;

  return (
    <Script
      id="adsense-loader"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
