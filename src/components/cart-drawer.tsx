import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { FreeShippingNote } from "@/components/free-shipping-note";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { products } from "@/data/catalog";
import {
  cartCount,
  cartSubtotal,
  qualifiesForFreeShipping,
  resolveLines,
  type ResolvedLine,
} from "@/lib/cart-math";
import { formatINR } from "@/lib/format";
import { removeLine, setCartOpen, setLineQty, useCartOpen, useShop } from "@/lib/shop-store";

export function QtyStepper({ line }: { line: ResolvedLine }) {
  return (
    <div className="inline-flex items-center rounded-full border border-input bg-card">
      <button
        type="button"
        aria-label={`Decrease quantity of ${line.product.name}`}
        onClick={() => setLineQty(line.product.id, line.variant.id, line.qty - 1)}
        className="grid size-9 place-items-center rounded-full hover:bg-accent focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60"
      >
        <Minus className="size-4" />
      </button>
      <span className="w-8 text-center font-bold" aria-live="polite">
        {line.qty}
      </span>
      <button
        type="button"
        aria-label={`Increase quantity of ${line.product.name}`}
        onClick={() => setLineQty(line.product.id, line.variant.id, line.qty + 1)}
        className="grid size-9 place-items-center rounded-full hover:bg-accent focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}

export function CartDrawer() {
  const open = useCartOpen();
  const { cart } = useShop();
  const lines = resolveLines(cart, products);
  const subtotal = cartSubtotal(lines);
  const count = cartCount(cart);

  return (
    <Sheet open={open} onOpenChange={setCartOpen}>
      <SheetContent className="flex w-full flex-col gap-0 border-0 p-0 sm:max-w-md">
        <div className="border-b border-border px-6 py-5">
          <SheetTitle className="font-display text-2xl font-normal">Your Cart</SheetTitle>
          <SheetDescription className="text-base">
            {count === 0 ? "Nothing here yet." : `${count} ${count === 1 ? "item" : "items"}`}
          </SheetDescription>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid size-20 place-items-center rounded-full bg-peach">
              <ShoppingBag className="size-8" />
            </span>
            <p className="font-display text-xl">Your cart is empty</p>
            <p className="text-muted-foreground">
              It looks like you haven’t added any cookies yet.
            </p>
            <Button asChild>
              <Link to="/shop" onClick={() => setCartOpen(false)}>
                Browse Cookies
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {lines.map((line) => (
                <li key={`${line.product.id}-${line.variant.id}`} className="flex gap-4 py-5">
                  <img
                    src={line.product.images[0]}
                    alt=""
                    width={96}
                    height={96}
                    className="size-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link
                      to="/product/$slug"
                      params={{ slug: line.product.slug }}
                      onClick={() => setCartOpen(false)}
                      className="font-bold leading-tight underline-offset-4 hover:underline"
                    >
                      {line.product.name}
                    </Link>
                    <span className="text-sm text-muted-foreground">
                      {line.variant.label} · {formatINR(line.variant.price)}
                    </span>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                      <QtyStepper line={line} />
                      <span className="font-bold">{formatINR(line.lineTotal)}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${line.product.name} from cart`}
                        onClick={() => removeLine(line.product.id, line.variant.id)}
                        className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-border bg-card px-6 py-5">
              <FreeShippingNote subtotal={subtotal} />
              <div className="mt-4 flex items-baseline justify-between">
                <span className="font-bold uppercase tracking-wider">Subtotal</span>
                <span className="text-2xl font-bold">{formatINR(subtotal)}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {qualifiesForFreeShipping(subtotal) ? "Free shipping applied." : "Shipping is calculated at checkout."}
              </p>
              <Button asChild size="lg" className="mt-4 w-full">
                <Link to="/checkout" onClick={() => setCartOpen(false)}>
                  Checkout
                </Link>
              </Button>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-3 w-full text-center text-sm font-bold uppercase tracking-wider underline underline-offset-4"
              >
                Continue shopping
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
