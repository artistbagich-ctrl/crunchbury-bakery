import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { Minus, PackageCheck, Plus, ShieldCheck, ShoppingBag, Truck, Heart } from "lucide-react";
import { useState, type FormEvent, type MouseEvent } from "react";
import { toast } from "sonner";

import { ProductCard } from "@/components/product-card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { PriceLine, VariantPicker } from "@/components/variant-picker";
import { products } from "@/data/catalog";
import { categoryName, getProduct } from "@/data/site";
import { addToCart, setCartOpen, toggleWishlist, useShop } from "@/lib/shop-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Product not found — Crunchbury" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${p.name} — Crunchbury` },
        { name: "description", content: p.summary.slice(0, 158) },
        { property: "og:title", content: `${p.name} — Crunchbury` },
        { property: "og:description", content: p.summary.slice(0, 158) },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="shell py-24 text-center">
      <h1 className="text-4xl">We couldn’t find that cookie</h1>
      <p className="mt-3 text-muted-foreground">It may have been renamed or is no longer baked.</p>
      <Button asChild className="mt-8">
        <Link to="/shop">Back to the shop</Link>
      </Button>
    </div>
  ),
  errorComponent: () => (
    <div className="shell py-24 text-center">
      <h1 className="text-4xl">This page didn’t load</h1>
      <Button asChild className="mt-8">
        <Link to="/shop">Back to the shop</Link>
      </Button>
    </div>
  ),
  component: ProductPage,
});

function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const src = images[active] ?? images[0];

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  }

  return (
    <div className="lg:sticky lg:top-28 lg:self-start">
      <div
        className="overflow-hidden rounded-3xl bg-cream-deep shadow-soft [@media(hover:hover)]:cursor-zoom-in"
        onMouseMove={onMove}
        onMouseLeave={() => setZoom(null)}
      >
        <img
          src={src}
          alt={`${name} — photo ${active + 1} of ${images.length}`}
          width={1200}
          height={1200}
          fetchPriority="high"
          className="aspect-square w-full object-cover transition-transform duration-200 ease-out"
          style={zoom ? { transform: "scale(2)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
        />
      </div>
      {images.length > 1 ? (
        <ul className="mt-4 grid grid-cols-6 gap-2 sm:gap-3">
          {images.map((img, i) => (
            <li key={img}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === active}
                className={cn(
                  "block overflow-hidden rounded-xl border-2 transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60",
                  i === active ? "border-cocoa" : "border-transparent hover:border-caramel",
                )}
              >
                <img src={img} alt="" width={160} height={160} loading="lazy" className="aspect-square w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function PincodeChecker() {
  const [pin, setPin] = useState("");
  const [result, setResult] = useState<"ok" | "invalid" | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setResult(/^[1-9][0-9]{5}$/.test(pin.trim()) ? "ok" : "invalid");
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <form onSubmit={onSubmit}>
        <label htmlFor="pincode" className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
          <Truck className="size-4" /> Delivery
        </label>
        <div className="mt-3 flex gap-2">
          <input
            id="pincode"
            inputMode="numeric"
            maxLength={6}
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="Enter 6-digit pincode"
            className="h-11 min-w-0 flex-1 rounded-full border border-input bg-background px-5 pt-0.5 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60"
          />
          <Button type="submit" variant="outline">Check</Button>
        </div>
      </form>
      <p role="status" className="mt-3 text-sm text-muted-foreground">
        {result === "invalid"
          ? "Please enter a valid 6-digit Indian pincode."
          : result === "ok"
            ? `We deliver across India. Orders are dispatched within 2 days and usually arrive 2–5 business days after shipping. Live checks for pincode ${pin.trim()} aren’t connected yet.`
            : "Dispatched within 2 days · 2–5 business days after shipping, across India."}
      </p>
    </div>
  );
}

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { wishlist } = useShop();
  const navigate = useNavigate();
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const wished = wishlist.includes(product.id);
  const isBundle = product.category === "bundles";
  const included = (product.includes ?? []).map(getProduct).filter((p) => p !== undefined);
  const related = products
    .filter((p) => p.id !== product.id && (isBundle ? p.category === "bundles" : p.category === product.category))
    .slice(0, 4);
  const upsell = isBundle ? [] : products.filter((p) => p.includes?.includes(product.slug)).slice(0, 1);

  function add(thenCheckout: boolean) {
    if (!variant) return;
    addToCart(product.id, variant.id, qty);
    if (thenCheckout) void navigate({ to: "/checkout" });
    else setCartOpen(true);
  }

  return (
    <div className="shell py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link to="/" className="underline-offset-4 hover:underline">Home</Link>
        <span className="mx-2" aria-hidden>/</span>
        {isBundle ? (
          <Link to="/bundles" className="underline-offset-4 hover:underline">Bundle Savers</Link>
        ) : (
          <Link to="/shop" search={{ category: product.category }} className="underline-offset-4 hover:underline">
            {categoryName(product.category)}
          </Link>
        )}
        <span className="mx-2" aria-hidden>/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Gallery key={product.id} images={product.images} name={product.name} />

        <div className="flex flex-col gap-6">
          <div>
            <p className="eyebrow">{categoryName(product.category)}</p>
            <h1 className="mt-1 text-4xl sm:text-5xl">{product.name}</h1>
          </div>
          {variant ? <PriceLine variant={variant} /> : null}
          <p className="text-lg text-muted-foreground">{product.summary}</p>
          {product.description ? <p className="text-muted-foreground">{product.description}</p> : null}

          {included.length ? (
            <div className="rounded-2xl bg-peach/60 p-5">
              <p className="text-sm font-bold uppercase tracking-wider">What’s inside</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {included.map((p) => (
                  <li key={p.id}>
                    <Link to="/product/$slug" params={{ slug: p.slug }} className="flex items-center gap-3 rounded-xl bg-card p-2 pr-3 font-bold leading-tight hover:shadow-soft">
                      <img src={p.images[0]} alt="" width={48} height={48} loading="lazy" className="size-12 rounded-lg object-cover" />
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <VariantPicker variants={product.variants} selectedId={variant?.id ?? ""} onSelect={setVariantId} />

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex h-12 items-center rounded-full border border-input bg-card">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-12 place-items-center rounded-full hover:bg-accent focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60">
                <Minus className="size-4" />
              </button>
              <span className="w-8 text-center text-lg font-bold" aria-live="polite" aria-label={`Quantity ${qty}`}>{qty}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} className="grid size-12 place-items-center rounded-full hover:bg-accent focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60">
                <Plus className="size-4" />
              </button>
            </div>
            <Button size="lg" className="flex-1" onClick={() => add(false)}>
              <ShoppingBag /> Add to Cart
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="size-12"
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              onClick={() => {
                const added = toggleWishlist(product.id);
                toast(added ? "Saved to your wishlist" : "Removed from your wishlist", { description: product.name });
              }}
            >
              <Heart className={cn(wished && "fill-current")} />
            </Button>
            <Button size="lg" variant="cocoa" className="w-full" onClick={() => add(true)}>
              Buy Now
            </Button>
          </div>

          <PincodeChecker />

          <ul className="grid gap-3 text-sm sm:grid-cols-3">
            <li className="flex items-center gap-2"><PackageCheck className="size-5 shrink-0 text-pistachio" /> Dispatched within 2 days</li>
            <li className="flex items-center gap-2"><Truck className="size-5 shrink-0 text-pistachio" /> Delivered across India</li>
            <li className="flex items-center gap-2"><ShieldCheck className="size-5 shrink-0 text-pistachio" /> Replacement if damaged</li>
          </ul>

          <Accordion type="single" collapsible defaultValue="ingredients" className="border-t border-border">
            <AccordionItem value="ingredients">
              <AccordionTrigger className="text-base font-bold">Ingredients, nutrition &amp; allergens</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {isBundle
                  ? "Each cookie in this box has its own ingredient list, nutrition table and allergen information — open any cookie above to see its pack."
                  : "The full ingredient list, nutrition table and allergen information are printed on the back of the pack. See the pack-back photo in the gallery, and please check it if you have an allergy."}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="sizes">
              <AccordionTrigger className="text-base font-bold">Pack sizes</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {product.variants.length > 1
                  ? `Available in ${product.variants.map((v) => v.label).join(", ")}.`
                  : isBundle
                    ? `One box with ${included.length} cookie packs.`
                    : "Sold as a single pack."}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="storage">
              <AccordionTrigger className="text-base font-bold">Storage</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                Please follow the storage instructions and best-before date printed on your pack.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="returns">
              <AccordionTrigger className="text-base font-bold">Returns &amp; replacements</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                Purchases are final and not returnable. If anything arrives damaged, contact us within 3 days of
                delivery and we’ll send a replacement.{" "}
                <Link to="/policies/$slug" params={{ slug: "return-policy" }} className="font-bold text-foreground underline underline-offset-4">
                  Read the full policy
                </Link>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="reviews">
              <AccordionTrigger className="text-base font-bold">Customer reviews</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                There are no reviews yet.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      {upsell.length ? (
        <section className="mt-16 rounded-3xl bg-peach/50 p-6 sm:p-10">
          <p className="eyebrow">Try it in a box</p>
          <h2 className="mt-1 text-3xl">Also part of a Bundle Saver</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {upsell.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      ) : null}

      {related.length ? (
        <section className="mt-16">
          <h2 className="text-3xl">You might also like</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      ) : null}
    </div>
  );
}
