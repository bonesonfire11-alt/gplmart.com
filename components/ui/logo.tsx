import Link from "next/link";

/** Typographic wordmark - editorial publications use type, not mascots. */
export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <span aria-hidden className={`inline-flex items-center justify-center rounded-md bg-accent font-display text-sm font-bold text-white ${className}`}>
      G
    </span>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-baseline gap-px" aria-label="GPLMart home">
      <span className="font-display text-[1.65rem] font-bold leading-none tracking-tight text-fg">
        GPL<span className="text-accent">Mart</span>
      </span>
      <span className="font-display text-[1.65rem] font-bold leading-none text-accent">.</span>
    </Link>
  );
}
