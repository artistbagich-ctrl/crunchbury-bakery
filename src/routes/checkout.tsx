import { createFileRoute, Link } from "@tanstack/react-router";
import { Info, Lock } from "lucide-react";

import { QtyStepper } from "@/components/cart-drawer";
import { FreeShippingNote } from "@/components/free-shipping-note";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { products } from "@/data/catalog";
import { cartSubtotal, qualifiesForFreeShipping, resolveLines } from "@/lib/cart-math";
import { formatINR } from "@/lib/format";
import { useShop } from "@/lib/shop-store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Crunchbury" },
      { name: "description", content: "Review your Crunchbury order and delivery details." },
      { property: "og:title", content: "Checkout — Crunchbury" },
      { property: "og:description", content: "Review your Crunchbury order and delivery details." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

const field =
  "h-12 w-full rounded-full border border-input bg-background px-5 pt-0.5 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60";

function Field({ id, label, type = "text", autoComplete, className }: { id: string; label: string; type?: string; autoComplete?: string; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-bold">{label}</label>
      <input id={id} name={id} type={type} autoComplete={autoComplete} className={field} />
    </div>
  );
}

function CheckoutPage() {
  const { cart } = useShop();
  const lines = resolveLines(cart, products);
  const subtotal = cartSubtotal(lines);
  const freeShipping = qualifiesForFreeShipping(subtotal);

  if (lines.length === 0) {
    return (
      <>
        <PageHero crumb="Checkout" title="Checkout" />
        <div className="shell py-20 text-center">
          <p className="font-display text-2xl">Your cart is empty</p>
          <Button asChild className="mt-6"><Link to="/shop">Browse Cookies</Link></Button>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHero crumb="Checkout" title="Checkout" />
      <div className="shell grid gap-10 py-12 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
          <p className="flex gap-3 rounded-2xl border-2 border-gold bg-gold/20 p-5">
            <Info className="mt-0.5 size-5 shrink-0" />
            <span>
              <strong>Demo checkout — not connected yet.</strong> Orders can’t be placed and no payment
              is taken on this page. Online payment through Razorpay still needs to be set up.
            </span>
          </p>

          <fieldset className="rounded-3xl bg-card p-6 shadow-soft sm:p-8">
            <legend className="float-left mb-5 w-full font-display text-2xl">Contact</legend>
            <div className="clear-both grid gap-4 sm:grid-cols-2">
              <Field id="email" label="Email" type="email" autoComplete="email" />
              <Field id="phone" label="Mobile number" type="tel" autoComplete="tel" />
            </div>
          </fieldset>

          <fieldset className="rounded-3xl bg-card p-6 shadow-soft sm:p-8">
            <legend className="float-left mb-5 w-full font-display text-2xl">Delivery address</legend>
            <div className="clear-both grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Full name" autoComplete="name" className="sm:col-span-2" />
              <Field id="address" label="Address" autoComplete="street-address" className="sm:col-span-2" />
              <Field id="city" label="City" autoComplete="address-level2" />
              <Field id="state" label="State" autoComplete="address-level1" />
              <Field id="pincode" label="Pincode" autoComplete="postal-code" />
            </div>
          </fieldset>

          <div className="rounded-3xl bg-card p-6 shadow-soft sm:p-8">
            <h2 className="font-display text-2xl">Payment</h2>
            <p className="mt-2 text-muted-foreground">
              Secure online payment (UPI, cards, net banking) will appear here once Razorpay is connected.
            </p>
            <Button type="button" size="lg" disabled className="mt-5 w-full">
              <Lock /> Pay {formatINR(subtotal)} — not available yet
            </Button>
          </div>
        </form>

        <aside aria-label="Order summary" className="rounded-3xl bg-card p-6 shadow-soft sm:p-8 lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-2xl">Order summary</h2>
          <ul className="mt-4 divide-y divide-border">
            {lines.map((line) => (
              <li key={`${line.product.id}-${line.variant.id}`} className="flex gap-4 py-4">
                <img src={line.product.images[0]} alt="" width={72} height={72} className="size-18 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="font-bold leading-tight">{line.product.name}</p>
                  <p className="text-sm text-muted-foreground">{line.variant.label}</p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <QtyStepper line={line} />
                    <span className="font-bold">{formatINR(line.lineTotal)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-2"><FreeShippingNote subtotal={subtotal} /></div>
          <dl className="mt-5 space-y-2">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-bold">{formatINR(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd className="font-bold">{freeShipping ? "Free" : "Shown once checkout is connected"}</dd></div>
            <div className="flex justify-between border-t border-border pt-3 text-xl"><dt className="font-bold">Total</dt><dd className="font-bold">{formatINR(subtotal)}{freeShipping ? "" : " + shipping"}</dd></div>
          </dl>
        </aside>
      </div>
    </>
  );
}
