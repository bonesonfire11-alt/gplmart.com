"use client";

import { useMemo, useState } from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";

interface Service {
  name: string;
  monthly: number;
  on: boolean;
  custom?: boolean;
}

const PRESETS: Service[] = [
  { name: "Netflix Standard", monthly: 15.49, on: false },
  { name: "YouTube Premium", monthly: 13.99, on: false },
  { name: "Spotify Premium", monthly: 11.99, on: false },
  { name: "Amazon Prime", monthly: 14.99, on: false },
  { name: "Disney+", monthly: 9.99, on: false },
  { name: "Max", monthly: 16.99, on: false },
  { name: "Hulu", monthly: 9.99, on: false },
  { name: "Apple TV+", monthly: 9.99, on: false },
  { name: "ChatGPT Plus", monthly: 20, on: false },
  { name: "Claude Pro", monthly: 20, on: false },
  { name: "Gemini Advanced", monthly: 19.99, on: false },
  { name: "Midjourney", monthly: 10, on: false },
  { name: "Microsoft 365 Personal", monthly: 9.99, on: false },
  { name: "Adobe Creative Cloud", monthly: 59.99, on: false },
  { name: "Canva Pro", monthly: 12.99, on: false },
  { name: "iCloud+ 200GB", monthly: 2.99, on: false },
  { name: "Google One 100GB", monthly: 1.99, on: false },
  { name: "Dropbox Plus", monthly: 11.99, on: false },
  { name: "NordVPN (monthly plan)", monthly: 12.99, on: false },
  { name: "Xbox Game Pass Ultimate", monthly: 19.99, on: false },
  { name: "PlayStation Plus Extra", monthly: 13.49, on: false },
  { name: "iCloud+ 2TB", monthly: 9.99, on: false },
  { name: "Audible", monthly: 14.95, on: false },
  { name: "Notion Plus", monthly: 10, on: false },
];

const fmt = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function SubscriptionCalculator() {
  const [services, setServices] = useState<Service[]>(PRESETS);
  const [customName, setCustomName] = useState("");
  const [customPrice, setCustomPrice] = useState("");

  const totals = useMemo(() => {
    const monthly = services.filter((s) => s.on).reduce((acc, s) => acc + s.monthly, 0);
    return { monthly, yearly: monthly * 12, fiveYear: monthly * 60, count: services.filter((s) => s.on).length };
  }, [services]);

  const toggle = (name: string) =>
    setServices((prev) => prev.map((s) => (s.name === name ? { ...s, on: !s.on } : s)));

  const removeCustom = (name: string) => setServices((prev) => prev.filter((s) => s.name !== name));

  const addCustom = () => {
    const price = parseFloat(customPrice);
    if (!customName.trim() || !Number.isFinite(price) || price <= 0) return;
    setServices((prev) => [...prev, { name: customName.trim().slice(0, 40), monthly: Math.round(price * 100) / 100, on: true, custom: true }]);
    setCustomName("");
    setCustomPrice("");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      {/* Service picker */}
      <div>
        <div className="grid gap-2 sm:grid-cols-2">
          {services.map((s) => (
            <div key={s.name} className="relative">
              <button
                type="button"
                onClick={() => toggle(s.name)}
                aria-pressed={s.on}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition ${
                  s.on
                    ? "border-accent bg-accent/10 font-semibold text-fg"
                    : "border-line bg-white text-muted hover:border-line-strong"
                }`}
              >
                <span>{s.name}</span>
                <span className="shrink-0 tabular-nums">{fmt(s.monthly)}/mo</span>
              </button>
              {s.custom && (
                <button
                  type="button"
                  aria-label={`Remove ${s.name}`}
                  onClick={() => removeCustom(s.name)}
                  className="absolute -right-1.5 -top-1.5 rounded-full border border-line bg-white p-1 text-subtle transition hover:text-accent"
                >
                  <Trash2 className="size-3" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Custom row */}
        <div className="mt-5 flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-line-strong p-3">
          <input
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            aria-label="Custom subscription name"
            placeholder="Add your own (e.g. Gym app)"
            className="h-10 min-w-40 flex-1 rounded-md border border-line bg-white px-3 py-2 text-sm outline-none focus:border-accent"
          />
          <div className="flex items-center gap-1">
            <span className="text-sm text-subtle">$</span>
            <input
              value={customPrice}
              onChange={(e) => setCustomPrice(e.target.value)}
              aria-label="Custom subscription monthly price in US dollars"
              placeholder="9.99"
              inputMode="decimal"
              className="h-10 w-20 rounded-md border border-line bg-white px-3 py-2 text-sm outline-none focus:border-accent"
              onKeyDown={(e) => e.key === "Enter" && addCustom()}
            />
          </div>
          <button
            type="button"
            onClick={addCustom}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-ink-800 px-3 py-2 text-sm font-semibold text-fg transition hover:bg-ink-700"
          >
            <Plus className="size-4" /> Add
          </button>
        </div>
      </div>

      {/* Totals panel */}
      <div className="h-fit rounded-xl border border-line bg-ink-800 p-6 lg:sticky lg:top-24">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Your real cost</p>
        {totals.count === 0 ? (
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Select the services you pay for. Most people underestimate by half - the average American
            household now spends over <strong>$200/month</strong> on subscriptions.
          </p>
        ) : (
          <>
            <p className="mt-4 font-display text-4xl font-bold tabular-nums">{fmt(totals.monthly)}<span className="text-base font-normal text-muted">/mo</span></p>
            <dl className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Per year</dt>
                <dd className="font-bold tabular-nums">{fmt(totals.yearly)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Over 5 years</dt>
                <dd className="font-bold tabular-nums text-accent">{fmt(totals.fiveYear)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Active subscriptions</dt>
                <dd className="font-bold tabular-nums">{totals.count}</dd>
              </div>
            </dl>
            {totals.yearly > 500 && (
              <p className="mt-5 rounded-lg bg-accent/10 p-3 text-xs leading-relaxed text-fg">
                {fmt(totals.yearly)} a year is a round-trip flight to Europe, a decent laptop, or a solid
                emergency fund contribution - every single year.
              </p>
            )}
            <button
              type="button"
              onClick={() => setServices((prev) => prev.map((s) => ({ ...s, on: false })))}
              className="mt-5 inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-subtle transition hover:text-fg"
            >
              <RotateCcw className="size-3.5" /> Reset all
            </button>
          </>
        )}
      </div>
    </div>
  );
}
