import { Link } from "@tanstack/react-router";
import { Check, Gift } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/data/catalog";
import { getProduct, lowestPrice } from "@/data/site";
import { formatINR } from "@/lib/format";
import { addToCart, setCartOpen } from "@/lib/shop-store";

export function BundleCard({ bundle, showDescription = false }: { bundle: Product; showDescription?: boolean }) {
  const first = bundle.variants[0];
  const included = (bundle.includes ?? []).map(getProduct).filter((p) => p !== undefined);

  return (
    <article className="reveal group flex flex-col overflow-hidden rounded-3xl bg-cocoa text-cocoa-foreground shadow-lift">
      <Link to="/product/$slug" params={{ slug: bundle.slug }} className="relative block overflow-hidden" aria-label={bundle.name}>
        <img
          src={bundle.images[0]}
          alt={`${bundle.name} box`}
          width={800}
          height={800}
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-gold px-3 pb-1 pt-1.5 text-xs font-bold uppercase tracking-wider text-cocoa">
          <Gift className="size-3.5" /> {included.length} cookies in one box
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-2xl">
          <Link to="/product/$slug" params={{ slug: bundle.slug }} className="underline-offset-4 hover:underline">
            {bundle.name}
          </Link>
        </h3>
        {showDescription ? <p className="mt-3 text-cocoa-foreground/80">{bundle.summary}</p> : null}
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-gold">What’s inside</p>
        <ul className="mt-2 space-y-1.5">
          {included.map((p) => (
            <li key={p.id} className="flex items-start gap-2 text-cocoa-foreground/90">
              <Check className="mt-1 size-4 shrink-0 text-gold" />
              {p.name}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
          <p>
            <span className="block text-sm text-cocoa-foreground/70">From</span>
            <span className="text-3xl font-bold">{formatINR(lowestPrice(bundle))}</span>
          </p>
          <Button
            variant="gold"
            onClick={() => {
              if (!first) return;
              addToCart(bundle.id, first.id);
              setCartOpen(true);
            }}
          >
            Shop Bundle
          </Button>
        </div>
      </div>
    </article>
  );
}
