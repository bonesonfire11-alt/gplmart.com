import Image from "next/image";
import Link from "next/link";
import { LOCKUP_BLUE, LOCKUP_MART, LOCKUP_PL, LOCKUP_VIEWBOX, MARK_BAR_HANDLE, MARK_RIM_ARC } from "@/components/ui/logo-paths";

/**
 * The G-lens vector brandmark (assets/logo.svg) - retained for small-square
 * contexts like avatars. The primary brand lockup is the raster artwork:
 * public/img/brand-lockup-dark.png (for light surfaces) and
 * public/img/brand-lockup-light.png (for dark surfaces).
 */
export function LogoMarkSvg({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden className={className}>
      <defs>
        <linearGradient id="logoGblue" gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="86" y2="86">
          <stop offset="0" stopColor="#3b8bf2" />
          <stop offset="1" stopColor="#1765cc" />
        </linearGradient>
      </defs>
      <circle cx="42" cy="42" r="20.5" fill="#dbe7fd" />
      <path d={MARK_RIM_ARC} fill="none" stroke="url(#logoGblue)" strokeWidth="9.5" strokeLinecap="round" />
      <path d={MARK_BAR_HANDLE} fill="none" stroke="url(#logoGblue)" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LogoLockup({ className = "h-9" }: { className?: string }) {
  return (
    <svg viewBox={LOCKUP_VIEWBOX} aria-hidden className={`w-auto ${className}`}>
      <defs>
        <linearGradient id="lockupGblue" gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="86" y2="86">
          <stop offset="0" stopColor="#3b8bf2" />
          <stop offset="1" stopColor="#1765cc" />
        </linearGradient>
      </defs>
      <circle cx="42" cy="42" r="20.5" fill="#dbe7fd" />
      <path d={MARK_RIM_ARC} fill="none" stroke="url(#lockupGblue)" strokeWidth="9.5" strokeLinecap="round" />
      <path d={MARK_BAR_HANDLE} fill="none" stroke="url(#lockupGblue)" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d={LOCKUP_PL} fill="currentColor" />
      <path d={LOCKUP_MART} fill={LOCKUP_BLUE} />
    </svg>
  );
}

export function LogoMark({ className = "size-8" }: { className?: string }) {
  return <LogoMarkSvg className={className} />;
}

/** Header logo - dark-lettered artwork for the light header surface. */
export function Logo() {
  return (
    <Link href="/" className="flex h-10 shrink-0 items-center" aria-label="GPLMart home">
      <Image
        src="/img/brand-lockup-dark.png"
        alt="GPLMart"
        width={785}
        height={205}
        priority
        className="h-7 w-auto"
      />
    </Link>
  );
}

/** Footer logo - light-lettered artwork for dark surfaces. */
export function LogoLight() {
  return (
    <Image
      src="/img/brand-lockup-light.png"
      alt="GPLMart"
      width={785}
      height={205}
      className="h-7 w-auto"
    />
  );
}
