import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { mainNav, siteConfig } from "@/lib/site";
import { CartIcon } from "@/components/cart/cart-icon";
import { MobileNav } from "./mobile-nav";

export function AnnouncementBar() {
  if (!siteConfig.announcement) return null;
  return (
    <div className="border-b border-line bg-gradient-to-r from-accent/20 via-ink-800 to-mint/15 text-center text-xs text-fg sm:text-sm">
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
      <header className="sticky top-0 z-50 border-b border-line bg-ink-950/80 backdrop-blur">
        <Container className="relative flex h-16 items-center justify-between gap-6">
          <Logo />
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-ink-800 hover:text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <CartIcon />
            <MobileNav />
          </div>
        </Container>
      </header>
    </>
  );
}
