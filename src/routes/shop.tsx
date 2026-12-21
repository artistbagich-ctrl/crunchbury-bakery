import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { z } from "zod";

import { PageHero } from "@/components/page-hero";
import { ProductCard } from "@/components/product-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { products } from "@/data/catalog";
import { categories, lowestPrice } from "@/data/site";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  category: z.string().optional(),
  tag: z.string().optional(),
  sort: z.string().optional(),
  q: z.string().optional(),
  max: z.number().optional(),
});
type ShopSearch = z.infer<typeof searchSchema>;

export const Route = createFileRoute("/shop")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Shop All Cookies — Crunchbury" },
      {
        name: "description",
        content:
          "Browse every Crunchbury cookie: traditional, sprouted and wholesome ranges plus bundle boxes. Filter by category and price.",
      },
      { property: "og:title", content: "Shop All Cookies — Crunchbury" },
      {
        property: "og:description",
        content: "Traditional, sprouted and wholesome cookies, and boxes made for sharing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

const PRICE_FLOOR = Math.floor(Math.min(...products.map(lowestPrice)) / 10) * 10;
const PRICE_CEIL = Math.ceil(Math.max(...products.map(lowestPrice)) / 10) * 10;

const tags = [
  { id: "best-sellers", label: "Best Sellers" },
  { id: "new", label: "New Arrivals" },
];

/** Merge a change into the current filters, leaving empty ones out of the address. */
function merge(prev: ShopSearch, patch: ShopSearch): ShopSearch {
  const m = { ...prev, ...patch };
  const next: ShopSearch = {};
  if (m.category) next.category = m.category;
  if (m.tag) next.tag = m.tag;
  if (m.sort) next.sort = m.sort;
  if (m.q) next.q = m.q;
  if (m.max !== undefined && m.max < PRICE_CEIL) next.max = m.max;
  return next;
}

function ShopPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const update = (patch: ShopSearch) =>
    void navigate({ to: ".", search: (prev) => merge(prev, patch), replace: true, resetScroll: false });

  const max = Math.min(PRICE_CEIL, Math.max(PRICE_FLOOR, search.max ?? PRICE_CEIL));
  const term = (search.q ?? "").trim().toLowerCase();
  const activeCategory = categories.find((c) => c.id === search.category);

  const visible = products
    .filter((p) => !activeCategory || p.category === activeCategory.id)
    .filter((p) =>
      search.tag === "best-sellers" ? p.bestSeller : search.tag === "new" ? p.newArrival : true,
    )
    .filter((p) => lowestPrice(p) <= max)
    .filter((p) => !term || `${p.name} ${p.summary}`.toLowerCase().includes(term))
    .sort((a, b) => {
      if (search.sort === "price-asc") return lowestPrice(a) - lowestPrice(b);
      if (search.sort === "price-desc") return lowestPrice(b) - lowestPrice(a);
      if (search.sort === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  const hasFilters = Boolean(search.category || search.tag || search.q || search.max !== undefined);
  const chip = (active: boolean) =>
    cn(
      "block w-full rounded-full px-4 pb-2 pt-2.5 text-left font-bold transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60",
      active ? "bg-cocoa text-cocoa-foreground" : "hover:bg-peach",
    );

  return (
    <>
      <PageHero
        crumb="Shop"
        eyebrow="The full range"
        title={activeCategory ? activeCategory.name : search.tag === "best-sellers" ? "Best Sellers" : search.tag === "new" ? "New Arrivals" : "Shop All Cookies"}
      >
        {activeCategory ? activeCategory.description : "Every cookie and box we bake, in one place."}
      </PageHero>

      <div className="shell grid gap-10 py-12 lg:grid-cols-[17rem_1fr] lg:gap-12">
        <aside aria-label="Filters" className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          <div>
            <label htmlFor="shop-search" className="mb-2 block text-sm font-bold uppercase tracking-wider">
              Search
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="shop-search"
                type="search"
                value={search.q ?? ""}
                onChange={(e) => update({ q: e.target.value })}
                placeholder="Search cookies"
                className="h-11 w-full rounded-full border border-input bg-card pl-11 pr-4 pt-0.5 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60"
              />
            </div>
          </div>

          <div>
            <h2 className="mb-2 font-sans text-sm font-bold uppercase tracking-wider">Category</h2>
            <ul className="space-y-1">
              <li>
                <button type="button" className={chip(!search.category)} aria-pressed={!search.category} onClick={() => update({ category: "" })}>
                  All
                </button>
              </li>
              {categories.map((c) => (
                <li key={c.id}>
                  <button type="button" className={chip(search.category === c.id)} aria-pressed={search.category === c.id} onClick={() => update({ category: c.id })}>
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-2 font-sans text-sm font-bold uppercase tracking-wider">Highlights</h2>
            <ul className="space-y-1">
              {tags.map((t) => (
                <li key={t.id}>
                  <button type="button" className={chip(search.tag === t.id)} aria-pressed={search.tag === t.id} onClick={() => update({ tag: search.tag === t.id ? "" : t.id })}>
                    {t.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 id="price-label" className="mb-3 font-sans text-sm font-bold uppercase tracking-wider">
              Price up to {formatINR(max)}
            </h2>
            <Slider
              aria-labelledby="price-label"
              min={PRICE_FLOOR}
              max={PRICE_CEIL}
              step={10}
              value={[max]}
              onValueChange={(v) => update({ max: v[0] ?? PRICE_CEIL })}
            />
            <p className="mt-2 flex justify-between text-sm text-muted-foreground">
              <span>{formatINR(PRICE_FLOOR)}</span>
              <span>{formatINR(PRICE_CEIL)}</span>
            </p>
          </div>

          {hasFilters ? (
            <Link to="/shop" className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider underline underline-offset-4">
              <X className="size-4" /> Clear filters
            </Link>
          ) : null}
        </aside>

        <section aria-label="Products">
          <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
            <p className="text-muted-foreground" role="status">
              {visible.length} {visible.length === 1 ? "product" : "products"}
            </p>
            <Select value={search.sort ?? "featured"} onValueChange={(v) => update({ sort: v === "featured" ? "" : v })}>
              <SelectTrigger aria-label="Sort products" className="h-11 w-48 rounded-full border-input bg-card px-5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-asc">Price: low to high</SelectItem>
                <SelectItem value="price-desc">Price: high to low</SelectItem>
                <SelectItem value="name">Name: A to Z</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {visible.length ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 xl:grid-cols-3">
              {visible.map((p, i) => (
                <ProductCard key={p.id} product={p} eager={i < 3} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-card p-12 text-center shadow-soft">
              <p className="font-display text-2xl">No cookies match those filters</p>
              <p className="mt-2 text-muted-foreground">Try a different category or a higher price.</p>
              <Link to="/shop" className="mt-5 inline-block font-bold uppercase tracking-wider underline underline-offset-4">
                Clear filters
              </Link>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
