import { PRICE_TIERS, type PriceTier } from "@/features/catalog";

/** Three dots for the rough cost guide. Not a fee. */
export function CostGuide({ tier, dark = false }: { tier: PriceTier | null; dark?: boolean }) {
  if (!tier) return null;
  return (
    <span className="inline-flex items-center gap-2" title="Rough cost guide, not a fee">
      <span className="flex gap-1" aria-hidden="true">
        {[1, 2, 3].map((n) => <i key={n} className={`h-2 w-4 rounded-full ${n <= tier ? "bg-tomato" : dark ? "bg-cream/20" : "bg-ink/15"}`} />)}
      </span>
      <span>{PRICE_TIERS[tier]} cost</span>
    </span>
  );
}
