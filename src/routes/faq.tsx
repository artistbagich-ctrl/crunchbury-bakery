import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero } from "@/components/page-hero";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faqs } from "@/data/site";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Crunchbury" },
      { name: "description", content: "Answers about Crunchbury products, orders, payments, shipping, returns and storage." },
      { property: "og:title", content: "Frequently Asked Questions — Crunchbury" },
      { property: "og:description", content: "Products, orders, payments, shipping, returns and storage." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.flatMap((g) =>
            g.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
          ),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHero crumb="FAQ" eyebrow="Good to know" title="Do You Have Questions?">
        Everything about our cookies, your order and how it reaches you.
      </PageHero>
      <div className="shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col">
            {faqs.map((g) => (
              <li key={g.group}>
                <a href={`#${g.group.toLowerCase()}`} className="block rounded-full border border-border bg-card px-5 pb-2 pt-2.5 font-bold hover:bg-peach">
                  {g.group}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-12">
          {faqs.map((g) => (
            <section key={g.group} id={g.group.toLowerCase()} className="scroll-mt-28">
              <h2 className="text-3xl">{g.group}</h2>
              <Accordion type="single" collapsible className="mt-4 rounded-2xl bg-card px-6 shadow-soft">
                {g.items.map((item) => (
                  <AccordionItem key={item.q} value={item.q} className="last:border-b-0">
                    <AccordionTrigger className="py-5 text-left text-lg font-bold">{item.q}</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground">{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}
          <div className="rounded-3xl bg-peach/60 p-8 text-center">
            <h2 className="text-2xl">Still have a question?</h2>
            <Button asChild className="mt-5"><Link to="/contact">Contact Us</Link></Button>
          </div>
        </div>
      </div>
    </>
  );
}
