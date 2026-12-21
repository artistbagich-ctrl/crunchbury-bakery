import { createFileRoute } from "@tanstack/react-router";

import { BundleCard } from "@/components/bundle-card";
import { PageHero } from "@/components/page-hero";
import { products } from "@/data/catalog";

export const Route = createFileRoute("/bundles")({
  head: () => ({
    meta: [
      { title: "Bundle Savers & Cookie Boxes — Crunchbury" },
      { name: "description", content: "Crunchbury cookie trios and five-flavour boxes for gifting, family gatherings and sharing." },
      { property: "og:title", content: "Bundle Savers & Cookie Boxes — Crunchbury" },
      { property: "og:description", content: "Trios and five-flavour cookie boxes, made for sharing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BundlesPage,
});

const bundles = products.filter((p) => p.category === "bundles");
const boxes = bundles.filter((b) => (b.includes?.length ?? 0) > 3);
const trios = bundles.filter((b) => (b.includes?.length ?? 0) <= 3);

function BundlesPage() {
  return (
    <>
      <PageHero crumb="Bundle Savers" eyebrow="Made for sharing" title="Bundle Savers">
        Our favourite cookies, brought together in boxes for gifting, family gatherings and everyday sharing.
      </PageHero>
      <div className="shell py-14 sm:py-20">
        <h2 className="text-3xl">Five-Flavour Boxes</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {boxes.map((b) => <BundleCard key={b.id} bundle={b} showDescription />)}
        </div>
        <h2 className="mt-16 text-3xl">Cookie Trios</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trios.map((b) => <BundleCard key={b.id} bundle={b} showDescription />)}
        </div>
      </div>
    </>
  );
}
