"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { shouldLoadAdSense } from "@/lib/ads";

export function AdSenseLoader({ client }: { client: string }) {
  const pathname = usePathname();
  if (!shouldLoadAdSense(pathname)) return null;

  return (
    <Script
      id="adsense-loader"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
