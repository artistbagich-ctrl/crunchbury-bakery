import { Link } from "@tanstack/react-router";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { QuickView } from "@/components/quick-view";
import { Button } from "@/components/ui/button";
import type { Product } from "@/data/catalog";
import { lowestPrice } from "@/data/site";
import { formatINR } from "@/lib/format";
import { addToCart, setCartOpen, toggleWishlist, useShop } from "@/lib/shop-store";
import { cn } from "@/lib/utils";

export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const { wishlist } = useShop();
  const [quickOpen, setQuickOpen] = useState(false);
  const wished = wishlist.includes(product.id);
  const first = product.variants[0];
  const price = lowestPrice(product);
  const hasSizes = product.variants.length > 1;
  const isBundle = product.category === "bundles";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-card shadow-soft transition-shadow duration-300 hover:shadow-lift">
      <div className="relative overflow-hidden bg-cream-deep">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="block"
          aria-label={product.name}
        >
          <img
            src={product.images[0]}
            alt={`${product.name} pack`}
            width={600}
            height={600}
            loading={eager ? "eager" : "lazy"}
            className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.bestSeller ? (
            <span className="rounded-full bg-gold px-3 pb-0.5 pt-1 text-xs font-bold uppercase tracking-wider text-cocoa">
              Best Seller
            </span>
          ) : null}
          {product.newArrival ? (
            <span className="rounded-full bg-pistachio px-3 pb-0.5 pt-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
              New
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => {
            const added = toggleWishlist(product.id);
            toast(added ? "Saved to your wishlist" : "Removed from your wishlist", {
              description: product.name,
            });
          }}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-card/95 text-cocoa shadow-soft transition-transform hover:scale-110 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60"
        >
          <Heart className={cn("size-5", wished && "fill-primary text-primary")} />
        </button>

        <div className="absolute inset-x-3 bottom-3 hidden transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:block [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0">
          <button
            type="button"
            onClick={() => setQuickOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-card/95 py-2.5 text-sm font-bold uppercase tracking-wider text-cocoa shadow-soft backdrop-blur-sm hover:bg-card focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60"
          >
            <Eye className="size-4" /> Quick View
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-sans text-lg font-bold leading-tight sm:text-xl">
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="underline-offset-4 hover:underline"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground sm:text-base">
          {product.summary}
        </p>

        <div className="mt-auto pt-4">
          <p className="flex items-baseline gap-1.5">
            {hasSizes || isBundle ? (
              <span className="text-sm text-muted-foreground">From</span>
            ) : null}
            <span className="text-xl font-bold">{formatINR(price)}</span>
            {hasSizes && first ? (
              <span className="text-sm text-muted-foreground">/ {first.label}</span>
            ) : null}
          </p>
          <div className="mt-3 flex gap-2">
            <Button
              className="flex-1"
              onClick={() => {
                if (!first) return;
                addToCart(product.id, first.id);
                setCartOpen(true);
              }}
            >
              <ShoppingBag /> Add to Cart
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="size-11 sm:hidden"
              aria-label={`Quick view ${product.name}`}
              onClick={() => setQuickOpen(true)}
            >
              <Eye />
            </Button>
          </div>
        </div>
      </div>

      <QuickView product={product} open={quickOpen} onOpenChange={setQuickOpen} />
    </article>
  );
}
