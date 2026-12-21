import Link from "next/link";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { footerLinks, mainNav } from "@/lib/site";
import { topics } from "@/lib/editorial";

const addresses = [
  {
    label: "USA",
    lines: ["202 Main Street,", "Wasco, Oregon 97065"],
  },
  {
    label: "India",
    lines: ["Ramanashree Arcade, 18, Mahatma Gandhi Rd,", "Craig Park Layout, Ashok Nagar,", "Bengaluru, Karnataka 560001"],
  },
];

export function Footer() {
  return (
    <footer className="mt-16 bg-[#141210] text-[#b8b2a6]">
      {/* Topic index strip - the publication sitemap */}
      <div className="border-b border-white/10">
        <Container className="flex flex-wrap items-baseline gap-x-5 gap-y-2 py-6">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#e8663d]">Coverage</span>
          {topics.map((t) => (
            <Link key={t.slug} href={`/topics/${t.slug}`} className="text-xs font-semibold uppercase tracking-wider text-[#8f887a] transition hover:text-[#f5f2ea]">
              {t.name}
            </Link>
          ))}
        </Container>
      </div>

      <Container className="grid gap-10 py-14 md:grid-cols-[1.5fr_repeat(4,1fr)]">
        <div>
          <Link href="/" className="font-display text-2xl font-bold tracking-tight text-[#f5f2ea]">
            GPL<span className="text-[#e8663d]">Mart</span>.
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#8f887a]">
            The software buyer&apos;s publication. Independent reviews, comparisons, open-source
            alternatives and practical guides - what to pay for, what to get free. No sponsored
            scores, no thin content.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {addresses.map((a) => (
              <div key={a.label} className="text-xs text-[#6f6a5e]">
                <p className="flex items-center gap-1.5 font-semibold text-[#b8b2a6]">
                  <MapPin aria-hidden className="size-3.5 text-[#e8663d]" /> {a.label}
                </p>
                {a.lines.map((l) => (
                  <p key={l} className="mt-1 leading-relaxed">{l}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
        {Object.entries(footerLinks).map(([group, links]) => (
          <nav key={group} aria-label={group}>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#e8663d]">{group}</h2>
            <ul className="mt-5 space-y-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-[#8f887a] transition hover:text-[#f5f2ea]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-xs text-[#6f6a5e] sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>&copy; {new Date().getFullYear()} GPLMart. All rights reserved.</p>
          <nav aria-label="Bottom" className="flex flex-wrap gap-x-5 gap-y-1">
            {mainNav.slice(0, 5).map((l) => (
              <Link key={l.href} href={l.href} className="font-semibold uppercase tracking-wider transition hover:text-[#f5f2ea]">
                {l.label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>
    </footer>
  );
}
