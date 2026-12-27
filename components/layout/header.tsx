import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { mainNav, siteConfig } from "@/lib/site";
import { CartIcon } from "@/components/cart/cart-icon";
import { SearchBox } from "@/components/layout/search-box";
import { MobileNav } from "./mobile-nav";

export function AnnouncementBar() {
  if (!siteConfig.announcement) return null;
  return (
    <div className="border-b border-line bg-ink-800 text-center text-xs text-fg sm:text-sm">
      <Container className="py-2">
        <p>{siteConfig.announcement}</p>
      </Container>
    </div>
  );
}

export function Header() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <header className="sticky top-0 z-50 border-b border-line bg-ink-950/95 backdrop-blur">
        <Container className="relative flex h-16 items-center justify-between gap-6">
          <Logo />
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="whitespace-nowrap px-2 py-2 font-display text-[0.9rem] font-bold uppercase tracking-[0.05em] text-muted transition hover:text-accent xl:px-3 xl:text-[0.95rem]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <SearchBox />
            <CartIcon />
            <MobileNav />
          </div>
        </Container>
      </header>
    </>
  );
}
