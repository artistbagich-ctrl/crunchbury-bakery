import { createFileRoute, Link } from "@tanstack/react-router";

import familyStory from "@/assets/brand/brand-family-story.webp.asset.json";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { photo } from "@/data/site";

export const Route = createFileRoute("/our-story")({
  head: () => ({
    meta: [
      { title: "Our Story — Crunchbury" },
      { name: "description", content: "How Crunchbury began in family kitchens in Punjab, and the mission, philosophy and vision behind every cookie." },
      { property: "og:title", content: "Our Story — Crunchbury" },
      { property: "og:description", content: "Rooted in tradition. Driven by purpose." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StoryPage,
});

const journey = [
  { title: "Two family kitchens", text: "Satwant and Harminder, through their own journeys, believed in simple, wholesome food made with care." },
  { title: "Encouraged at home", text: "Their early ideas were supported by their partners, Surat and Manmohan, laying a foundation rooted in tradition and trust." },
  { title: "The next generation", text: "Their children carried the vision forward, with backgrounds in healthcare, food science and business management." },
  { title: "Crunchbury Foods today", text: "A family-owned snack store in Moga, Punjab, with a state-of-the-art manufacturing facility in Jaipur, Rajasthan." },
];

function StoryPage() {
  return (
    <>
      <PageHero crumb="Our Story" eyebrow="Rooted in tradition" title="Rooted in Tradition. Driven by Purpose.">
        A family-led food brand, shaped years ago in family kitchens.
      </PageHero>

      <section className="shell grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-20">
        <img src={familyStory.url} alt="A smiling child at the family table" width={1600} height={899} fetchPriority="high" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift" />
        <div>
          <p className="eyebrow mb-2">How it all started</p>
          <h2 className="text-3xl sm:text-4xl">Welcome to Crunchbury Foods</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            We are a family-owned snack store nestled in the heart of Moga, Punjab, with a
            state-of-the-art manufacturing facility in Jaipur, Rajasthan. Our journey blends culture,
            tradition, and innovation, fusing family recipes with modern techniques to create snacks
            that are both wholesome and delicious.
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            From humble beginnings, we’ve remained committed to using only the finest sprouted and
            natural ingredients, crafted to nourish your body while satisfying your cravings.
          </p>
        </div>
      </section>

      <section className="bg-cream-deep/70 py-16 sm:py-20">
        <div className="shell">
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="eyebrow mb-2">Our journey</p>
            <h2 className="text-3xl sm:text-4xl">From Kitchen Table to Cookie Box</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Crunchbury was born from a vision shaped years ago in family kitchens. What began as a
              personal commitment to better food at home eventually shaped the foundation of a
              family-led food brand.
            </p>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {journey.map((step, i) => (
              <li key={step.title} className="reveal rounded-2xl bg-card p-6 shadow-soft">
                <span className="font-display text-4xl text-caramel">0{i + 1}</span>
                <h3 className="mt-3 font-sans text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="reveal mx-auto mt-12 max-w-2xl text-center font-script text-3xl leading-snug text-primary">
            Though Harminder is no longer with us, her values, dedication, and love for honest food
            continue to guide everything we create.
          </p>
        </div>
      </section>

      <section className="shell grid gap-6 py-16 sm:py-20 lg:grid-cols-3">
        {[
          { h: "Our Philosophy", t: "We believe good food should feel familiar, be made responsibly, and support everyday wellness one mindful bite at a time." },
          { h: "Our Mission", t: "To craft nutritious, delicious, and trustworthy snacks that seamlessly fit into your lifestyle, using premium-quality, sprouted, and natural ingredients." },
          { h: "Our Vision", t: "A family-driven mission to make healthier, tastier snacks accessible to all, and to build a community rooted in better choices and shared goodness." },
        ].map((b) => (
          <article key={b.h} className="reveal rounded-3xl border border-border bg-card p-8 shadow-soft">
            <h2 className="text-2xl">{b.h}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{b.t}</p>
          </article>
        ))}
      </section>

      <section className="bg-cocoa text-cocoa-foreground">
        <div className="shell grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <p className="eyebrow mb-2 text-gold">Our commitment to quality</p>
            <h2 className="text-3xl sm:text-4xl">Experience the Crunchbury Difference</h2>
            <p className="mt-5 text-lg text-cocoa-foreground/85">
              When tradition meets innovation, you get snacks that feel as good as they taste. Our
              blend of sprouted ingredients and clean recipes brings you the best of both worlds —
              the wisdom of time-tested sprouting and the joy of modern snacking.
            </p>
            <ul className="mt-6 space-y-2 text-cocoa-foreground/90">
              <li>· Made with the finest nuts and dried fruits</li>
              <li>· Ingredients sourced from trusted suppliers</li>
              <li>· Family recipes, baked with modern techniques</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild variant="gold" size="lg"><Link to="/shop">Shop the Range</Link></Button>
              <Button asChild size="lg" className="bg-cocoa-foreground/15 hover:bg-cocoa-foreground/25"><Link to="/values">Our Values</Link></Button>
            </div>
          </div>
          <img src={photo("heritage-cookie-box", 1)} alt="Heritage Cookie Box flavours with jaggery, cocoa and coconut" width={1200} height={1200} loading="lazy" className="reveal aspect-square w-full rounded-[2rem] object-cover shadow-lift" />
        </div>
      </section>
    </>
  );
}
