import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Renders article body text, converting markdown-style internal links
 * `[anchor](/blog/slug)` into real links. Only internal paths are linked;
 * anything else degrades to plain text (the generator strips invalid ones,
 * this is the second line of defense).
 */
export function InlineText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={key++} href={m[2]!} className="font-medium text-accent underline decoration-accent/40 underline-offset-2 transition hover:decoration-accent">
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
