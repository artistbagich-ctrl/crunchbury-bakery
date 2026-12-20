import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cookie, HeartHandshake, Leaf, MapPin, Sprout, Wheat } from "lucide-react";

import familyStory from "@/assets/brand/brand-family-story.webp.asset.json";
import { BundleCard } from "@/components/bundle-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { Testimonials } from "@/components/testimonials";
import { Button } from "@/components/ui/button";
import { products } from "@/data/catalog";
import { categories, photo, socials } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Crunchbury — Little Moments. Extraordinary Crunch." },
      {
        name: "description",
        content:
          "Thoughtfully crafted traditional, sprouted and wholesome cookies from Crunchbury. Shop best sellers and cookie boxes, baked with honest ingredients.",
      },
      { property: "og:title", content: "Crunchbury — Little Moments. Extraordinary Crunch." },
      {
        property: "og:description",
        content: "Crafted with tradition. Baked for today. Explore the Crunchbury cookie collection.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const bestSellers = products.filter((p) => p.bestSeller);
const boxes = products.filter((p) => p.category === "bundles" && (p.includes?.length ?? 0) === 5);
const instagram = socials.find((s) => s.name === "Instagram");

const why = [
  {
    icon: Leaf,
    title: "All Natural Ingredients",
    text: "Crafted with creativity and love, from nature’s bounty to your taste buds.",
  },
  {
    icon: Cookie,
    title: "Traditional Recipes, Modern Twist",
    text: "A perfect fusion of classic cooking, reinvented for today’s busy families.",
  },
  {
    icon: Sprout,
    title: "Sprouted Goodness",
    text: "Selected recipes are baked with sprouted jowar flour and whole grains.",
  },
  {
    icon: HeartHandshake,
    title: "Made with Love",
    text: "A family-led brand baking for you and your family.",
  },
  {
    icon: MapPin,
    title: "Crafted in India",
    text: "Rooted in Moga, Punjab and baked at our facility in Jaipur, Rajasthan.",
  },
];

const moments = [
  { src: photo("almond-karachi-biscuits-gourmet", 4), alt: "A cookie dipped into a cup of chai", span: "sm:col-span-2 sm:row-span-2" },
  { src: photo("coconut-and-jaggery-cookie", 3), alt: "An elderly couple sharing cookies over tea", span: "" },
  { src: photo("sattu-cranberry-cookies", 5), alt: "Crunchbury cookies on an office desk", span: "" },
  { src: photo("tutti-fruity-cookie", 3), alt: "Tutti fruity cookies in a child’s lunch box", span: "" },
  { src: photo("oats-and-raisin-cookies", 5), alt: "Oats and raisin cookies at breakfast", span: "" },
];

const gallery = [
  photo("choco-almond-cookies", 6),
  photo("gheeva-cookies", 4),
  photo("cashew-and-pistachio-cookie", 5),
  photo("oats-coconut-biscuits-classic", 4),
  photo("coconut-and-jaggery-cookie", 4),
  photo("almond-karachi-biscuits-gourmet", 5),
];

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute -right-40 -top-40 size-[38rem] rounded-full bg-peach/70 blur-3xl" />
        <div className="shell relative grid items-center gap-12 py-14 lg:grid-cols-[1fr_1.05fr] lg:gap-8 lg:py-24">
          <div className="max-w-xl animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
            <p className="eyebrow mb-3 text-[2.25rem]">Crafted with Tradition. Baked for Today.</p>
            <h1 className="text-[2.75rem] sm:text-6xl lg:text-[4.5rem]">
              Little Moments. <span className="text-primary">Extraordinary Crunch.</span>
            </h1>
            <p className="mt-6 max-w-lg text-xl text-muted-foreground">
              Discover the joy of thoughtfully crafted cookies, delicious flavours, and the perfect
              crunch in every bite.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button asChild size="xl">
                <Link to="/shop">Shop Now</Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <a href="#collections">Explore Our Collection</a>
              </Button>
            </div>
            <p className="mt-9 text-sm font-bold uppercase tracking-[0.16em] text-pistachio">
              Honest Ingredients · Classic Flavours · Perfect Crunch
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="grid grid-cols-[1.35fr_1fr] gap-4 sm:gap-5">
              <img
                src={photo("cashew-and-pistachio-cookie", 1)}
                alt="Crunchbury Cashew and Pistachio Cookies pack"
                width={1200}
                height={1200}
                fetchPriority="high"
                className="row-span-2 aspect-[4/5] size-full rounded-[2rem] object-cover shadow-lift"
              />
              <img
                src={photo("coconut-and-jaggery-cookie", 1)}
                alt="Crunchbury Coconut and Jaggery Cookie pack"
                width={1200}
                height={1200}
                className="drift aspect-square w-full rounded-[1.75rem] object-cover shadow-soft [--drift:-28px]"
              />
              <img
                src={photo("choco-almond-cookies", 1)}
                alt="Crunchbury Chocolate and Almond Cookies pack"
                width={1200}
                height={1200}
                className="drift aspect-square w-full rounded-[1.75rem] object-cover shadow-soft [--drift:-56px]"
              />
            </div>
            <div className="absolute -bottom-5 left-4 rounded-2xl bg-card px-5 py-3 shadow-lift sm:left-8">
              <p className="font-script text-2xl leading-none text-primary">Our best sellers</p>
              <p className="text-sm font-bold uppercase tracking-wider">Loved with a cup of chai</p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by category */}
      <section className="shell py-16 sm:py-24">
        <SectionHeading eyebrow="Find your favourite" title="Shop by Category">
          Three families of cookies and a shelf of sharing boxes, each baked with its own character.
        </SectionHeading>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {categories.map((c) => {
            const body = (
              <>
                <div className="overflow-hidden bg-cream-deep">
                  <img
                    src={c.image}
                    alt=""
                    width={600}
                    height={600}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-6">
                  <h3 className="text-lg sm:text-2xl">{c.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground sm:text-base">{c.blurb}</p>
                  <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-bold uppercase tracking-wider text-primary">
                    Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </>
            );
            const cls =
              "reveal group flex flex-col overflow-hidden rounded-2xl bg-card shadow-soft transition-shadow duration-300 hover:shadow-lift focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60";
            return c.id === "bundles" ? (
              <Link key={c.id} to="/bundles" className={cls}>{body}</Link>
            ) : (
              <Link key={c.id} to="/shop" search={{ category: c.id }} className={cls}>{body}</Link>
            );
          })}
        </div>
      </section>

      {/* Best sellers */}
      <section className="bg-cream-deep/70 py-16 sm:py-24">
        <div className="shell">
          <SectionHeading eyebrow="Most loved" title="Best Sellers">
            The cookies our customers come back for, again and again.
          </SectionHeading>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {bestSellers.map((p) => (
              <div key={p.id} className="reveal flex">
                <ProductCard product={p} />
              </div>
            ))}
            <Link
              to="/shop"
              className="reveal group flex min-h-64 flex-col justify-between rounded-2xl bg-cocoa p-6 text-cocoa-foreground shadow-soft transition-shadow hover:shadow-lift focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60 sm:p-8"
            >
              <Wheat className="size-10 text-gold" />
              <div>
                <p className="font-script text-3xl text-gold">and many more</p>
                <p className="mt-1 font-display text-2xl sm:text-3xl">See all {products.length} cookies &amp; boxes</p>
                <span className="mt-5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                  Shop All <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Story / ingredients */}
      <section className="shell grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div className="reveal relative">
          <img
            src={photo("ajwain-cookie", 3)}
            alt="Ajwain cookies served on a plate with a cup of tea"
            width={1200}
            height={1200}
            loading="lazy"
            className="aspect-square w-[82%] rounded-[2rem] object-cover shadow-lift"
          />
          <img
            src={photo("choco-almond-cookies", 6)}
            alt="Chocolate and almond cookies with cocoa and almonds"
            width={1200}
            height={1200}
            loading="lazy"
            className="absolute -bottom-8 right-0 aspect-square w-[46%] rounded-[1.5rem] border-8 border-cream object-cover shadow-lift"
          />
        </div>
        <div className="reveal">
          <p className="eyebrow mb-2">From our kitchen</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem]">
            Tradition in Every Bite. Quality in Every Crunch.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            At Crunchbury, we believe good food should feel familiar, be made responsibly, and
            support everyday wellness one mindful bite at a time. Family recipes meet modern
            techniques to create snacks that are both wholesome and delicious.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ["Traditional-inspired recipes", "Karachi, nankhatai-style and ajwain classics."],
              ["Real desi ghee", "Our traditional cookies are baked with it."],
              ["Sprouted jowar flour", "The base of our sprouted cookie range."],
              ["Jaggery & premium nuts", "Almonds, cashews and pistachios in selected recipes."],
            ].map(([title, text]) => (
              <li key={title} className="rounded-2xl border border-border bg-card p-5">
                <p className="font-bold text-pistachio">{title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
          <Button asChild variant="cocoa" size="lg" className="mt-9">
            <Link to="/our-story">Read Our Story</Link>
          </Button>
        </div>
      </section>

      {/* Featured collections */}
      <section id="collections" className="scroll-mt-24 bg-peach/45 py-16 sm:py-24">
        <div className="shell">
          <SectionHeading eyebrow="The collection" title="Featured Collections" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {categories
              .filter((c) => c.id !== "bundles")
              .map((c) => (
                <Link
                  key={c.id}
                  to="/shop"
                  search={{ category: c.id }}
                  className="reveal group relative isolate flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-3xl p-7 text-cocoa-foreground shadow-soft focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60 sm:p-9"
                >
                  <img
                    src={c.lifestyle}
                    alt=""
                    width={1200}
                    height={1200}
                    loading="lazy"
                    className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 -z-10 bg-linear-to-t from-cocoa via-cocoa/55 to-transparent" />
                  <h3 className="text-3xl">{c.name}</h3>
                  <p className="mt-3 max-w-sm text-cocoa-foreground/90">{c.description}</p>
                  <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 pb-2 pt-2.5 text-sm font-bold uppercase tracking-wider text-cocoa">
                    Shop Collection <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Why Crunchbury */}
      <section className="shell py-16 sm:py-24">
        <SectionHeading eyebrow="The difference" title="Why Crunchbury?" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {why.map(({ icon: Icon, title, text }) => (
            <li key={title} className="reveal rounded-2xl border border-border bg-card p-6 text-center shadow-soft">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-peach text-primary">
                <Icon className="size-7" strokeWidth={1.6} />
              </span>
              <h3 className="mt-5 font-sans text-lg font-bold leading-tight">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Bundle savers */}
      <section className="bg-cream-deep/70 py-16 sm:py-24">
        <div className="shell">
          <SectionHeading eyebrow="Made for sharing" title="Bundle Savers">
            Five signature flavours in one box — for gifting, family gatherings and tea-time tables.
          </SectionHeading>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {boxes.map((b) => (
              <BundleCard key={b.id} bundle={b} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/bundles">See All Bundles</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Lifestyle */}
      <section className="shell py-16 sm:py-24">
        <SectionHeading eyebrow="Every day, every table" title="A Crunch for Every Moment">
          Chai breaks, office desks, lunch boxes and late-night cravings.
        </SectionHeading>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
          {moments.map((m) => (
            <img
              key={m.src}
              src={m.src}
              alt={m.alt}
              width={1200}
              height={1200}
              loading="lazy"
              className={`reveal aspect-square size-full rounded-2xl object-cover shadow-soft first:col-span-2 ${m.span}`}
            />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-peach/45 py-16 sm:py-24">
        <div className="shell">
          <SectionHeading eyebrow="Kind words" title="Stories of Delight, Straight from Our Fans" className="mb-10" />
          <Testimonials />
        </div>
      </section>

      {/* Story preview */}
      <section className="shell grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div className="reveal order-2 lg:order-1">
          <p className="eyebrow mb-2">Our story</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem]">
            Every Great Story Begins With Something Special.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Crunchbury was born from a vision shaped years ago in family kitchens, where two women,
            Satwant and Harminder, believed in simple, wholesome food made with care. Today their
            children carry that vision forward.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link to="/our-story">Explore Our Story</Link>
          </Button>
        </div>
        <img
          src={familyStory.url}
          alt="A smiling child at the family table"
          width={1600}
          height={899}
          loading="lazy"
          className="reveal order-1 aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift lg:order-2"
        />
      </section>

      {/* Social gallery */}
      <section className="bg-cream-deep/70 py-16 sm:py-24">
        <div className="shell">
          <SectionHeading eyebrow="@crunchbury" title="Follow the Crunch" />
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {gallery.map((src) => (
              <img
                key={src}
                src={src}
                alt="Crunchbury cookies"
                width={600}
                height={600}
                loading="lazy"
                className="reveal aspect-square w-full rounded-xl object-cover shadow-soft"
              />
            ))}
          </div>
          {instagram ? (
            <div className="mt-10 text-center">
              <Button asChild variant="cocoa" size="lg">
                <a href={instagram.href} target="_blank" rel="noreferrer">
                  Follow Us on Instagram
                </a>
              </Button>
            </div>
          ) : null}
        </div>
      </section>

      {/* Newsletter */}
      <section className="shell py-16 sm:py-24">
        <div className="reveal mx-auto max-w-3xl rounded-[2rem] bg-card px-6 py-12 text-center shadow-soft sm:px-14">
          <p className="eyebrow mb-2">Stay in touch</p>
          <h2 className="text-3xl sm:text-4xl">A Little Crunch in Your Inbox.</h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground">
            Be the first to discover new flavours, special offers, and exciting updates.
          </p>
          <div className="mx-auto mt-8 max-w-lg">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
