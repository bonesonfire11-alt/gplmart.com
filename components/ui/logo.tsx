import Link from "next/link";
import { LOCKUP_BLUE, LOCKUP_MART, LOCKUP_PL, LOCKUP_VIEWBOX } from "@/components/ui/logo-paths";

/**
 * The G-lens brandmark as pure vector geometry: the letter G whose crossbar
 * exits through the rim gap and bends into a magnifying-glass handle - one
 * continuous stroke joining the publication's initial to its job, examining
 * products. Sources of truth: assets/logo.svg (mark), assets/logo-lockup.svg (full lockup).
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
      <path
        d="M 59.4 21.3 A 27 27 0 1 0 66 51"
        fill="none"
        stroke="url(#logoGblue)"
        strokeWidth="9.5"
        strokeLinecap="round"
      />
      <path
        d="M 36 42 L 68 42 L 84 58"
        fill="none"
        stroke="url(#logoGblue)"
        strokeWidth="9.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * The complete logo as one self-contained vector image: G-lens mark + "PLMart."
 * letterforms converted from Roboto Condensed Bold. No live text - identical
 * rendering everywhere. The "PL" inherits currentColor so the same lockup
 * serves the light header and the dark footer.
 */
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
      <path
        d="M 59.4 21.3 A 27 27 0 1 0 66 51"
        fill="none"
        stroke="url(#lockupGblue)"
        strokeWidth="9.5"
        strokeLinecap="round"
      />
      <path
        d="M 36 42 L 68 42 L 84 58"
        fill="none"
        stroke="url(#lockupGblue)"
        strokeWidth="9.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d={LOCKUP_PL} fill="currentColor" />
      <path d={LOCKUP_MART} fill={LOCKUP_BLUE} />
    </svg>
  );
}

export function LogoMark({ className = "size-8" }: { className?: string }) {
  return <LogoMarkSvg className={className} />;
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center text-fg" aria-label="GPLMart home">
      <LogoLockup className="h-10 shrink-0" />
    </Link>
  );
}
