import Link from "next/link";

/**
 * The G-lens brandmark as pure vector geometry: the letter G whose crossbar
 * exits through the rim gap and bends into a magnifying-glass handle - one
 * continuous stroke joining the publication's initial to its job, examining
 * products. Source of truth: assets/logo.svg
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

export function LogoMark({ className = "size-8" }: { className?: string }) {
  return <LogoMarkSvg className={className} />;
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="GPLMart home">
      <LogoMarkSvg className="size-9 shrink-0" />
      <span className="flex items-baseline gap-px">
        <span className="font-display text-[1.65rem] font-bold leading-none tracking-tight text-fg">
          GPL<span className="text-accent">Mart</span>
        </span>
        <span className="font-display text-[1.65rem] font-bold leading-none text-accent">.</span>
      </span>
    </Link>
  );
}
