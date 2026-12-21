import "server-only";
import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

/**
 * Author portrait with graceful fallback: uses the AI-generated editorial
 * headshot when it exists (public/img/authors/<slug>.jpg - produced by the
 * image pipeline), otherwise the initials medallion.
 */
const present = new Map<string, boolean>();
function hasPortrait(slug: string): boolean {
  if (!present.has(slug)) {
    present.set(slug, fs.existsSync(path.join(process.cwd(), "public", "img", "authors", `${slug}.jpg`)));
  }
  return present.get(slug)!;
}

export function AuthorAvatar({
  slug,
  initials,
  name,
  size = 44,
  className = "",
}: {
  slug: string;
  initials: string;
  name: string;
  size?: number;
  className?: string;
}) {
  if (hasPortrait(slug)) {
    return (
      <span
        className={`relative block shrink-0 overflow-hidden rounded-full border border-line ${className}`}
        style={{ width: size, height: size }}
      >
        <Image src={`/img/authors/${slug}.jpg`} alt={`Portrait of ${name}`} fill sizes={`${size}px`} className="object-cover" unoptimized />
      </span>
    );
  }
  const textSize = size >= 56 ? "text-lg" : "text-sm";
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full bg-ink-800 font-display font-bold text-accent ${textSize} ${className}`}
      style={{ width: size, height: size }}
    >
      {initials}
    </span>
  );
}
