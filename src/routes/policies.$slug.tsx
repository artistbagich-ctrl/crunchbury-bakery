import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { policies } from "@/data/policies";

export const Route = createFileRoute("/policies/$slug")({
  loader: ({ params }) => {
    const policy = policies[params.slug];
    if (!policy) throw notFound();
    return { policy };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.policy.title;
    if (!title) return { meta: [{ title: "Page not found — Crunchbury" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${title} — Crunchbury` },
        { name: "description", content: `Crunchbury’s ${title}.` },
        { property: "og:title", content: `${title} — Crunchbury` },
        { property: "og:description", content: `Crunchbury’s ${title}.` },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="shell py-24 text-center">
      <h1 className="text-4xl">We couldn’t find that page</h1>
      <Button asChild className="mt-8"><Link to="/">Go home</Link></Button>
    </div>
  ),
  errorComponent: () => (
    <div className="shell py-24 text-center">
      <h1 className="text-4xl">This page didn’t load</h1>
      <Button asChild className="mt-8"><Link to="/">Go home</Link></Button>
    </div>
  ),
  component: PolicyPage,
});

function PolicyPage() {
  const { policy } = Route.useLoaderData();
  return (
    <>
      <PageHero crumb={policy.title} title={policy.title} />
      <article className="shell max-w-3xl py-14 sm:py-20">
        {policy.sections.map((s, i) => (
          <section key={`${s.heading}-${i}`} className="mb-9">
            {s.heading && i > 0 ? <h2 className="mb-3 font-sans text-2xl font-bold">{s.heading}</h2> : null}
            {s.body.map((p) => (
              <p key={p} className="mb-3 text-lg text-muted-foreground">{p}</p>
            ))}
          </section>
        ))}
      </article>
    </>
  );
}
