import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  crumb: string;
}

export function PageHero({ eyebrow, title, children, crumb }: Props) {
  return (
    <section className="border-b border-border bg-cream-deep/60">
      <div className="shell py-12 text-center sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted-foreground">
          <Link to="/" className="underline-offset-4 hover:underline">
            Home
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <span aria-current="page">{crumb}</span>
        </nav>
        {eyebrow ? <p className="eyebrow mb-2">{eyebrow}</p> : null}
        <h1 className="mx-auto max-w-3xl text-4xl sm:text-5xl">{title}</h1>
        {children ? (
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{children}</p>
        ) : null}
      </div>
    </section>
  );
}
