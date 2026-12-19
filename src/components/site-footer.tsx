import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import logo from "@/assets/brand/crunchbury-logo.png.asset.json";
import { NewsletterForm } from "@/components/newsletter-form";
import { categories, contact, socials } from "@/data/site";

const linkClass =
  "text-cocoa-foreground/80 underline-offset-4 transition-colors hover:text-gold hover:underline";

export function SiteFooter() {
  return (
    <footer className="bg-cocoa text-cocoa-foreground">
      <div className="shell grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr] lg:gap-16">
        <div>
          <span className="inline-block rounded-xl bg-cream px-4 py-3">
            <img src={logo.url} alt="Crunch Bury — Eat as you mean it" width={289} height={61} loading="lazy" className="h-11 w-auto" />
          </span>
          <p className="mt-5 max-w-md text-cocoa-foreground/80">
            Crunchbury Foods is a family-owned snack store nestled in Punjab, with a
            state-of-the-art manufacturing facility in Jaipur, Rajasthan.
          </p>
          <p className="mt-8 font-display text-xl">A Little Crunch in Your Inbox.</p>
          <div className="mt-4 max-w-md">
            <NewsletterForm tone="dark" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <nav aria-label="Shop">
            <h2 className="mb-4 font-sans text-sm font-bold uppercase tracking-[0.14em] text-gold">Shop</h2>
            <ul className="space-y-2.5">
              <li><Link to="/shop" className={linkClass}>Shop All</Link></li>
              <li><Link to="/shop" search={{ tag: "best-sellers" }} className={linkClass}>Best Sellers</Link></li>
              <li><Link to="/shop" search={{ tag: "new" }} className={linkClass}>New Arrivals</Link></li>
              <li><Link to="/bundles" className={linkClass}>Bundle Boxes</Link></li>
              <li><Link to="/wishlist" className={linkClass}>Wishlist</Link></li>
            </ul>
          </nav>
          <nav aria-label="Categories">
            <h2 className="mb-4 font-sans text-sm font-bold uppercase tracking-[0.14em] text-gold">Categories</h2>
            <ul className="space-y-2.5">
              {categories.map((c) => (
                <li key={c.id}>
                  {c.id === "bundles" ? (
                    <Link to="/bundles" className={linkClass}>{c.name}</Link>
                  ) : (
                    <Link to="/shop" search={{ category: c.id }} className={linkClass}>{c.name}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company and support">
            <h2 className="mb-4 font-sans text-sm font-bold uppercase tracking-[0.14em] text-gold">Support</h2>
            <ul className="space-y-2.5">
              <li><Link to="/our-story" className={linkClass}>Our Story</Link></li>
              <li><Link to="/cares" className={linkClass}>Crunchbury Cares</Link></li>
              <li><Link to="/values" className={linkClass}>Our Values</Link></li>
              <li><Link to="/faq" className={linkClass}>FAQ</Link></li>
              <li><Link to="/contact" className={linkClass}>Contact</Link></li>
              <li><Link to="/policies/$slug" params={{ slug: "shipping-policy" }} className={linkClass}>Shipping Policy</Link></li>
              <li><Link to="/policies/$slug" params={{ slug: "return-policy" }} className={linkClass}>Return &amp; Refund Policy</Link></li>
              <li><Link to="/policies/$slug" params={{ slug: "privacy-policy" }} className={linkClass}>Privacy Policy</Link></li>
              <li><Link to="/policies/$slug" params={{ slug: "terms-conditions" }} className={linkClass}>Terms &amp; Conditions</Link></li>
            </ul>
          </nav>
          <div>
            <h2 className="mb-4 font-sans text-sm font-bold uppercase tracking-[0.14em] text-gold">Contact</h2>
            <ul className="space-y-3 text-cocoa-foreground/80">
              <li className="flex gap-2.5">
                <Phone className="mt-1 size-4 shrink-0 text-gold" />
                <a href={contact.phoneHref} className={linkClass}>{contact.phone}</a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-1 size-4 shrink-0 text-gold" />
                <a href={`mailto:${contact.email}`} className={`${linkClass} break-all`}>{contact.email}</a>
              </li>
              <li className="flex gap-2.5">
                <MapPin className="mt-1 size-4 shrink-0 text-gold" />
                <span className="text-sm">{contact.headOffice}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-cocoa-foreground/15">
        <div className="shell flex flex-col items-center justify-between gap-4 py-6 text-sm text-cocoa-foreground/70 md:flex-row">
          <p>Copyright 2026 Crunchbury. All Rights Reserved.</p>
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer" className={linkClass}>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
