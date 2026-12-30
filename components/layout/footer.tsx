import Link from "next/link";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LogoLight } from "@/components/ui/logo";
import { footerLinks, mainNav } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 bg-[#202124] text-[#bdc1c6]">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.5fr_repeat(5,1fr)]">
        <div className="sm:col-span-2 md:col-span-3 lg:col-span-1">
          <Link href="/" className="inline-flex py-2" aria-label="GPLMart home">
            <LogoLight />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9aa0a6]">
            The software buyer&apos;s publication. Independent reviews, comparisons, open-source
            alternatives and practical guides - what to pay for, what to get free. No sponsored
            scores, no thin content.
          </p>
          <div className="mt-6 text-xs text-[#9aa0a6]">
            <p className="flex items-center gap-1.5 font-semibold text-[#bdc1c6]">
              <MapPin aria-hidden className="size-3.5 text-[#8ab4f8]" /> Operated by Hexkey Infotech Private Limited
            </p>
            <p className="mt-1 leading-relaxed">House No 1001, Phase 4, Sector 59</p>
            <p className="leading-relaxed">S.A.S. Nagar, Mohali, Punjab 160059, India</p>
          </div>
        </div>
        {Object.entries(footerLinks).map(([group, links]) => (
          <nav key={group} aria-label={group}>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8ab4f8]">{group}</h2>
            <ul className="mt-5 space-y-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="-mx-1 inline-flex min-h-10 items-center px-1 py-2 -my-2 text-sm text-[#9aa0a6] transition hover:text-[#e8eaed]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-xs text-[#9aa0a6] sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>&copy; {new Date().getFullYear()} GPLMart, operated by Hexkey Infotech Private Limited. All rights reserved.</p>
          <nav aria-label="Bottom" className="flex flex-wrap gap-x-5 gap-y-1">
            {mainNav.slice(0, 5).map((l) => (
              <Link key={l.href} href={l.href} className="-mx-1 inline-flex min-h-10 items-center px-1 py-2 -my-2 font-semibold uppercase tracking-wider transition hover:text-[#e8eaed]">
                {l.label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>
    </footer>
  );
}
