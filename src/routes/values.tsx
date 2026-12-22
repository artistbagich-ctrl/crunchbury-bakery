import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Gem, HandHeart, Heart, Leaf, Scale, Sprout, Target, TrendingUp, Users } from "lucide-react";

import sproutedChana from "@/assets/brand/brand-sprouted-chana.webp.asset.json";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { coreValues } from "@/data/site";

export const Route = createFileRoute("/values")({
  head: () => ({
    meta: [
      { title: "Our Values — Crunchbury" },
      { name: "description", content: "The ten core values behind Crunchbury, and why we bake with sprouted ingredients." },
      { property: "og:title", content: "Our Values — Crunchbury" },
      { property: "og:description", content: "Customer first, uncompromised quality, honesty and care for the community." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ValuesPage,
});

const icons = [Heart, Leaf, Award, Sprout, HandHeart, Scale, TrendingUp, Users, Target, Gem];

function ValuesPage() {
  return (
    <>
      <PageHero crumb="Our Values" eyebrow="What we stand for" title="Our Core Values">
        Ten promises that guide every recipe, every pack and every conversation.
      </PageHero>

      <section className="shell py-16 sm:py-20">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((v, i) => {
            const Icon = icons[i] ?? Heart;
            return (
              <li key={v.title} className="reveal flex gap-5 rounded-2xl border border-border bg-card p-6 shadow-soft">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-peach text-primary">
                  <Icon className="size-6" strokeWidth={1.6} />
                </span>
                <div>
                  <h2 className="font-sans text-xl font-bold">{v.title}</h2>
                  <p className="mt-1.5 text-muted-foreground">{v.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-cream-deep/70 py-16 sm:py-20">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <img src={sproutedChana.url} alt="A bowl of sprouted chickpeas" width={807} height={807} loading="lazy" className="reveal mx-auto w-full max-w-sm" />
          <div className="reveal">
            <p className="eyebrow mb-2 text-pistachio">Why sprouted?</p>
            <h2 className="text-3xl sm:text-4xl">A Tradition Rooted in Indian Homes</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Sprouting isn’t new to us — it’s a deeply rooted practice in Indian kitchens. From
              homemade sprouted moong salads to fermented idli and dosa batters, home cooks have been
              soaking, sprouting, and fermenting ingredients for generations.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              We partner only with approved and trusted suppliers, and include a carefully measured
              percentage of sprouted components in our snacks. Not every ingredient in our recipes is
              sprouted, but the ones that are truly make a difference.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link to="/shop" search={{ category: "sprouted" }}>Shop Sprouted Cookies</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
