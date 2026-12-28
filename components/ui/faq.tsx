import { ChevronDown } from "lucide-react";
export interface FAQ {
  question: string;
  answer: string;
}

export function FaqList({ items }: { items: readonly FAQ[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-ink-900/60">
      {items.map((item) => (
        <details key={item.question} className="group px-5 py-3 open:bg-ink-800/50">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown
              aria-hidden
              className="size-4 shrink-0 text-subtle transition group-open:rotate-180"
            />
          </summary>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
