import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { footerLinks, mainNav } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 bg-[#202124] text-[#bdc1c6]">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.5fr_repeat(5,1fr)]">
        <div>
          <Link href="/" className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-[#e8eaed]">
            <Image src="/img/logo.png" alt="" width={96} height={84} aria-hidden className="size-8 object-contain" />
            <span>
              GPL<span className="text-[#8ab4f8]">Mart</span>.
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9aa0a6]">
            The software buyer&apos;s publication. Independent reviews, comparisons, open-source
            alternatives and practical guides - what to pay for, what to get free. No sponsored
            scores, no thin content.
          </p>
          <div className="mt-6 text-xs text-[#80868b]">
            <p className="flex items-center gap-1.5 font-semibold text-[#bdc1c6]">
              <MapPin aria-hidden className="size-3.5 text-[#8ab4f8]" /> United States
            </p>
            <p className="mt-1 leading-relaxed">202 Main Street,</p>
            <p className="leading-relaxed">Wasco, Oregon 97065</p>
          </div>
        </div>
        {Object.entries(footerLinks).map(([group, links]) => (
          <nav key={group} aria-label={group}>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8ab4f8]">{group}</h2>
            <ul className="mt-5 space-y-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-[#9aa0a6] transition hover:text-[#e8eaed]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-xs text-[#80868b] sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>&copy; {new Date().getFullYear()} GPLMart. All rights reserved.</p>
          <nav aria-label="Bottom" className="flex flex-wrap gap-x-5 gap-y-1">
            {mainNav.slice(0, 5).map((l) => (
              <Link key={l.href} href={l.href} className="font-semibold uppercase tracking-wider transition hover:text-[#e8eaed]">
                {l.label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>
    </footer>
  );
}
