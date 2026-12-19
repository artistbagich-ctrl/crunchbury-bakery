import type { Variant } from "@/data/catalog";
import { savingPercent } from "@/lib/cart-math";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";

interface Props {
  variants: Variant[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function VariantPicker({ variants, selectedId, onSelect }: Props) {
  if (variants.length < 2) return null;
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold uppercase tracking-wider">Pack size</legend>
      <div className="flex flex-wrap gap-2">
        {variants.map((v) => {
          const saving = savingPercent(v);
          const active = v.id === selectedId;
          return (
            <label
              key={v.id}
              className={cn(
                "relative cursor-pointer rounded-xl border-2 px-4 py-2 text-center transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/60",
                active
                  ? "border-cocoa bg-cocoa text-cocoa-foreground"
                  : "border-border bg-card hover:border-caramel",
              )}
            >
              <input
                type="radio"
                name="pack-size"
                value={v.id}
                checked={active}
                onChange={() => onSelect(v.id)}
                className="sr-only"
              />
              <span className="block font-bold leading-tight">{v.label}</span>
              <span className={cn("block text-sm", active ? "opacity-90" : "text-muted-foreground")}>
                {formatINR(v.price)}
              </span>
              {saving ? (
                <span className="absolute -right-2 -top-2.5 rounded-full bg-gold px-2 pt-0.5 text-[0.7rem] font-bold text-cocoa">
                  -{saving}%
                </span>
              ) : null}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function PriceLine({ variant }: { variant: Variant }) {
  const saving = savingPercent(variant);
  return (
    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className="text-3xl font-bold">{formatINR(variant.price)}</span>
      {variant.compareAt && saving ? (
        <>
          <span className="text-lg text-muted-foreground line-through">
            <span className="sr-only">Regular price </span>
            {formatINR(variant.compareAt)}
          </span>
          <span className="rounded-full bg-gold px-3 pb-0.5 pt-1 text-sm font-bold text-cocoa">
            Save {saving}%
          </span>
        </>
      ) : null}
    </p>
  );
}
