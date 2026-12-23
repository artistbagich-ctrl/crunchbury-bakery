import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { products } from "@/data/catalog";
import { useShop } from "@/lib/shop-store";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Your Wishlist — Crunchbury" },
      { name: "description", content: "The Crunchbury cookies you’ve saved for later." },
      { property: "og:title", content: "Your Wishlist — Crunchbury" },
      { property: "og:description", content: "The Crunchbury cookies you’ve saved for later." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist } = useShop();
  const saved = products.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <PageHero crumb="Wishlist" eyebrow="Saved for later" title="Your Wishlist">
        Saved on this device.
      </PageHero>
      <div className="shell py-14 sm:py-20">
        {saved.length ? (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {saved.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="mx-auto max-w-md rounded-3xl bg-card p-12 text-center shadow-soft">
            <span className="mx-auto grid size-20 place-items-center rounded-full bg-peach"><Heart className="size-8" /></span>
            <p className="mt-5 font-display text-2xl">Nothing saved yet</p>
            <p className="mt-2 text-muted-foreground">Tap the heart on any cookie to keep it here.</p>
            <Button asChild className="mt-6"><Link to="/shop">Browse Cookies</Link></Button>
          </div>
        )}
      </div>
    </>
  );
}
