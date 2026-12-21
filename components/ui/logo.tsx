import Image from "next/image";
import Link from "next/link";

/** The G-lens brandmark: the letter G formed by a magnifying glass - examining products is the publication's job. */
export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <Image
      src="/img/logo.png"
      alt=""
      width={96}
      height={84}
      aria-hidden
      className={`object-contain ${className}`}
    />
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="GPLMart home">
      <Image src="/img/logo.png" alt="" width={96} height={84} priority aria-hidden className="size-8 object-contain" />
      <span className="flex items-baseline gap-px">
        <span className="font-display text-[1.65rem] font-bold leading-none tracking-tight text-fg">
          GPL<span className="text-accent">Mart</span>
        </span>
        <span className="font-display text-[1.65rem] font-bold leading-none text-accent">.</span>
      </span>
    </Link>
  );
}
