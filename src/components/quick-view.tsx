import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PriceLine, VariantPicker } from "@/components/variant-picker";
import type { Product } from "@/data/catalog";
import { addToCart, setCartOpen } from "@/lib/shop-store";

interface Props {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuickView({ product, open, onOpenChange }: Props) {
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "");
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto rounded-2xl border-0 p-0 sm:rounded-3xl">
        <div className="grid sm:grid-cols-2">
          <img
            src={product.images[0]}
            alt={`${product.name} pack`}
            width={600}
            height={600}
            className="aspect-square w-full object-cover sm:rounded-l-3xl"
          />
          <div className="flex flex-col gap-4 p-6 sm:p-8">
            <DialogTitle className="font-display text-2xl font-normal leading-tight">
              {product.name}
            </DialogTitle>
            <DialogDescription className="text-base text-muted-foreground">
              {product.summary}
            </DialogDescription>
            {variant ? <PriceLine variant={variant} /> : null}
            <VariantPicker
              variants={product.variants}
              selectedId={variant?.id ?? ""}
              onSelect={setVariantId}
            />
            <div className="mt-auto flex flex-col gap-3 pt-2">
              <Button
                size="lg"
                onClick={() => {
                  if (!variant) return;
                  addToCart(product.id, variant.id);
                  onOpenChange(false);
                  setCartOpen(true);
                }}
              >
                <ShoppingBag /> Add to Cart
              </Button>
              <Link
                to="/product/$slug"
                params={{ slug: product.slug }}
                onClick={() => onOpenChange(false)}
                className="text-center text-sm font-bold uppercase tracking-wider underline underline-offset-4"
              >
                View full details
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
