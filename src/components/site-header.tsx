import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useState, type FormEvent } from "react";

import logo from "@/assets/brand/crunchbury-logo.png.asset.json";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { products } from "@/data/catalog";
import { announcements, categories, lowestPrice } from "@/data/site";
import { cartCount } from "@/lib/cart-math";
import { formatINR } from "@/lib/format";
import { setCartOpen, useShop } from "@/lib/shop-store";
import { cn } from "@/lib/utils";

const navLink =
  "rounded-full px-3 pb-1.5 pt-2 text-[0.95rem] font-bold uppercase tracking-[0.06em] transition-colors hover:bg-peach focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60";
const iconBtn =
  "relative grid size-11 place-items-center rounded-full transition-colors hover:bg-peach focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60";

function CountDot({ n }: { n: number }) {
  if (n < 1) return null;
  return (
    <span className="absolute right-0.5 top-0.5 grid min-w-5 place-items-center rounded-full bg-primary px-1 pt-px text-xs font-bold leading-5 text-primary-foreground">
      {n}
    </span>
  );
}

function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const term = q.trim().toLowerCase();
  const results = term
    ? products
        .filter((p) => `${p.name} ${p.summary}`.toLowerCase().includes(term))
        .slice(0, 6)
    : [];

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!term) return;
    onOpenChange(false);
    void navigate({ to: "/shop", search: { q: q.trim() } });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[12%] max-w-xl translate-y-0 rounded-2xl border-0 p-6 sm:rounded-3xl">
        <DialogTitle className="font-display text-2xl font-normal">Search cookies</DialogTitle>
        <DialogDescription className="sr-only">Search the Crunchbury range by name or flavour.</DialogDescription>
        <form onSubmit={onSubmit} role="search">
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <input
              id="site-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try “pistachio” or “jeera”"
              autoFocus
              className="h-12 w-full rounded-full border border-input bg-card pl-12 pr-5 pt-0.5 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60"
            />
          </div>
        </form>
        {term ? (
          results.length ? (
            <ul className="divide-y divide-border">
              {results.map((p) => (
                <li key={p.id}>
                  <Link
                    to="/product/$slug"
                    params={{ slug: p.slug }}
                    onClick={() => onOpenChange(false)}
                    className="flex items-center gap-4 rounded-xl p-2 hover:bg-peach/60"
                  >
                    <img src={p.images[0]} alt="" width={56} height={56} className="size-14 rounded-lg object-cover" />
                    <span className="min-w-0 flex-1 font-bold leading-tight">{p.name}</span>
                    <span className="text-sm text-muted-foreground">From {formatINR(lowestPrice(p))}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">No cookies match “{q.trim()}”.</p>
          )
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

export function SiteHeader() {
  const { cart, wishlist } = useShop();
  const [megaOpen, setMegaOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const count = cartCount(cart);
  const closeMega = () => setMegaOpen(false);

  return (
    <>
      <div className="bg-cocoa text-cocoa-foreground">
        <p className="shell flex items-center justify-center gap-x-6 py-2 text-center text-sm font-bold uppercase tracking-[0.12em]">
          {announcements.map((msg, i) => (
            <span key={msg} className={cn("items-center gap-x-6", i === 0 ? "flex" : "hidden lg:flex")}>
              {i > 0 ? <span aria-hidden className="size-1 rounded-full bg-gold" /> : null}
              <span className="pt-0.5">{msg}</span>
            </span>
          ))}
        </p>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-cream/95 backdrop-blur-md">
        <div className="shell flex h-18 items-center gap-2 py-3" onMouseLeave={closeMega}>
          <button
            type="button"
            className={cn(iconBtn, "-ml-2 lg:hidden")}
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="size-6" />
          </button>

          <Link to="/" aria-label="Crunchbury home" className="shrink-0 rounded-md focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60">
            <img src={logo.url} alt="Crunch Bury — Eat as you mean it" width={289} height={61} className="h-9 w-auto sm:h-11" />
          </Link>

          <nav aria-label="Main" className="mx-auto hidden items-center lg:flex">
            <Link to="/" className={navLink} onMouseEnter={closeMega}>Home</Link>
            <Link to="/shop" className={navLink} onMouseEnter={closeMega}>Shop All</Link>
            <button
              type="button"
              className={cn(navLink, "flex items-center gap-1", megaOpen && "bg-peach")}
              aria-expanded={megaOpen}
              aria-controls="shop-mega-menu"
              onClick={() => setMegaOpen((o) => !o)}
              onMouseEnter={() => setMegaOpen(true)}
            >
              Shop by Category
              <ChevronDown className={cn("size-4 transition-transform", megaOpen && "rotate-180")} />
            </button>
            <Link to="/shop" search={{ tag: "best-sellers" }} className={navLink} onMouseEnter={closeMega}>Best Sellers</Link>
            <Link to="/bundles" className={navLink} onMouseEnter={closeMega}>Bundle Boxes</Link>
            <Link to="/our-story" className={navLink} onMouseEnter={closeMega}>Our Story</Link>
            <Link to="/contact" className={navLink} onMouseEnter={closeMega}>Contact</Link>
          </nav>

          <div className="ml-auto flex items-center lg:ml-0">
            <button type="button" className={iconBtn} aria-label="Search" onClick={() => setSearchOpen(true)}>
              <Search className="size-5" />
            </button>
            <Link to="/account" className={cn(iconBtn, "hidden sm:grid")} aria-label="Account">
              <User className="size-5" />
            </Link>
            <Link to="/wishlist" className={iconBtn} aria-label={`Wishlist, ${wishlist.length} saved`}>
              <Heart className="size-5" />
              <CountDot n={wishlist.length} />
            </Link>
            <button
              type="button"
              className={iconBtn}
              aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag className="size-5" />
              <CountDot n={count} />
            </button>
          </div>

          <div
            id="shop-mega-menu"
            hidden={!megaOpen}
            className="absolute inset-x-0 top-full border-b border-border bg-cream shadow-lift animate-in fade-in-0 slide-in-from-top-2 duration-200"
          >
            <div className="shell grid grid-cols-4 gap-6 py-8">
              {categories.map((c) => {
                const inner = (
                  <>
                    <span className="block overflow-hidden rounded-2xl bg-cream-deep">
                      <img src={c.image} alt="" width={400} height={400} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </span>
                    <span className="mt-3 block text-lg font-bold leading-tight">{c.name}</span>
                    <span className="block text-sm text-muted-foreground">{c.blurb}</span>
                  </>
                );
                const cls = "group rounded-2xl focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60";
                return c.id === "bundles" ? (
                  <Link key={c.id} to="/bundles" className={cls} onClick={closeMega}>{inner}</Link>
                ) : (
                  <Link key={c.id} to="/shop" search={{ category: c.id }} className={cls} onClick={closeMega}>{inner}</Link>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[88%] max-w-sm overflow-y-auto border-0 p-6">
          <SheetTitle className="font-display text-2xl font-normal">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
          <nav aria-label="Mobile" className="mt-6 flex flex-col text-lg font-bold" onClick={() => setMenuOpen(false)}>
            <Link to="/" className="border-b border-border py-3.5">Home</Link>
            <Link to="/shop" className="border-b border-border py-3.5">Shop All</Link>
            {categories.map((c) =>
              c.id === "bundles" ? null : (
                <Link key={c.id} to="/shop" search={{ category: c.id }} className="border-b border-border py-3 pl-4 text-base font-normal">
                  {c.name}
                </Link>
              ),
            )}
            <Link to="/shop" search={{ tag: "best-sellers" }} className="border-b border-border py-3.5">Best Sellers</Link>
            <Link to="/bundles" className="border-b border-border py-3.5">Bundle Boxes</Link>
            <Link to="/our-story" className="border-b border-border py-3.5">Our Story</Link>
            <Link to="/cares" className="border-b border-border py-3.5">Crunchbury Cares</Link>
            <Link to="/values" className="border-b border-border py-3.5">Our Values</Link>
            <Link to="/faq" className="border-b border-border py-3.5">FAQ</Link>
            <Link to="/contact" className="border-b border-border py-3.5">Contact</Link>
            <Link to="/account" className="py-3.5">Account</Link>
          </nav>
        </SheetContent>
      </Sheet>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
