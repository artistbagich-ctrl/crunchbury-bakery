import { createFileRoute, Link } from "@tanstack/react-router";
import { HandHeart, TreePine } from "lucide-react";

import sapling from "@/assets/brand/brand-sapling.webp.asset.json";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/cares")({
  head: () => ({
    meta: [
      { title: "Crunchbury Cares — Spreading Kindness, One Snack at a Time" },
      { name: "description", content: "Through the Heroic Giving Project, a portion of Crunchbury’s profits goes towards planting trees and helping communities." },
      { property: "og:title", content: "Crunchbury Cares" },
      { property: "og:description", content: "Spreading kindness, one snack at a time." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaresPage,
});

function CaresPage() {
  return (
    <>
      <PageHero crumb="Crunchbury Cares" eyebrow="Giving back" title="Spreading Kindness, One Snack at a Time">
        At Crunchbury, we don’t just make tasty snacks — we care deeply about people and the planet.
        Giving back is a part of who we are.
      </PageHero>

      <section className="shell grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-md">
          <div aria-hidden className="absolute inset-6 rounded-full bg-pistachio/15 blur-2xl" />
          <img src={sapling.url} alt="Hands holding a young sapling in soil" width={506} height={506} fetchPriority="high" className="relative w-full" />
        </div>
        <div>
          <p className="eyebrow mb-2">The Heroic Giving Project</p>
          <h2 className="text-3xl sm:text-4xl">Every Crunch Counts</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Every time you enjoy a Crunchbury snack, you’re also helping someone in need and
            supporting a greener planet. Through our Heroic Giving Project, a portion of our profits
            goes toward two important causes.
          </p>
        </div>
      </section>

      <section className="bg-cream-deep/70 py-16 sm:py-20">
        <div className="shell grid gap-6 md:grid-cols-2">
          <article className="reveal rounded-3xl bg-card p-8 shadow-soft sm:p-10">
            <span className="grid size-16 place-items-center rounded-full bg-pistachio/15 text-pistachio">
              <TreePine className="size-8" strokeWidth={1.6} />
            </span>
            <h2 className="mt-6 text-2xl sm:text-3xl">Planting Trees for a Greener Tomorrow</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              With every purchase, we plant trees to help fight climate change, support wildlife, and
              improve air quality. It’s our small way of giving back to nature and building a better
              future for all.
            </p>
          </article>
          <article className="reveal rounded-3xl bg-card p-8 shadow-soft sm:p-10">
            <span className="grid size-16 place-items-center rounded-full bg-peach text-primary">
              <HandHeart className="size-8" strokeWidth={1.6} />
            </span>
            <h2 className="mt-6 text-2xl sm:text-3xl">Helping Communities with Shelter, Food &amp; Warmth</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We believe everyone deserves the basics — a safe home, nourishing food, and warm
              clothing. That’s why we work with trusted organizations to support people in need
              across communities.
            </p>
          </article>
        </div>
      </section>

      <section className="shell py-16 text-center sm:py-24">
        <div className="reveal mx-auto max-w-2xl">
          <p className="eyebrow mb-2">Join the movement</p>
          <h2 className="text-3xl sm:text-4xl">Let’s Make Tomorrow Brighter, Together.</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Even the smallest act of kindness can make a big difference. By choosing Crunchbury,
            you’re not just snacking — you’re spreading kindness, hope, and a little love into the world.
          </p>
          <Button asChild size="lg" className="mt-8"><Link to="/shop">Shop Cookies</Link></Button>
        </div>
      </section>
    </>
  );
}
