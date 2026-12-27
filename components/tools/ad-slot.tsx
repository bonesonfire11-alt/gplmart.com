import { AdSenseUnit } from "./adsense-unit";

interface AdSlotProps {
  position: string;
  className?: string;
  consent?: "unknown" | "granted" | "denied";
  adSlot?: string;
}

export function AdSlot({ position, className = "", consent = "unknown", adSlot }: AdSlotProps) {
  const explicitlyEnabled = process.env.NEXT_PUBLIC_TOOLS_ADS_ENABLED === "true";
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const slot = adSlot ?? process.env.NEXT_PUBLIC_TOOLS_ADS_SLOT;
  if (!explicitlyEnabled || !client || !slot || consent !== "granted") return null;

  return (
    <aside
      aria-label="Advertisement"
      data-ad-position={position}
      className={`min-h-[280px] overflow-hidden rounded-xl border border-line bg-ink-800/40 p-3 ${className}`}
    >
      <span className="mb-2 block text-center text-[10px] font-bold uppercase tracking-[0.16em] text-subtle">Advertisement</span>
      <AdSenseUnit client={client} slot={slot} position={position} />
    </aside>
  );
}
