import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Demo only: nothing is saved or sent until a newsletter service is connected.
export function NewsletterForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [tried, setTried] = useState(false);
  const id = tone === "dark" ? "newsletter-email-footer" : "newsletter-email";

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTried(true);
  }

  return (
    <form onSubmit={onSubmit} className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <input
          id={id}
          type="email"
          required
          placeholder="Your email address"
          autoComplete="email"
          className={cn(
            "h-12 min-w-0 flex-1 rounded-full border px-5 pt-0.5 text-base focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60",
            tone === "dark"
              ? "border-cocoa-foreground/30 bg-cocoa-foreground/10 text-cocoa-foreground placeholder:text-cocoa-foreground/60"
              : "border-input bg-card text-foreground placeholder:text-muted-foreground",
          )}
        />
        <Button type="submit" size="lg" variant={tone === "dark" ? "gold" : "default"}>
          Subscribe
        </Button>
      </div>
      <p
        role="status"
        className={cn(
          "mt-3 text-sm",
          tone === "dark" ? "text-cocoa-foreground/75" : "text-muted-foreground",
        )}
      >
        {tried
          ? "Demo: the newsletter isn’t connected yet, so your email was not saved."
          : "Demo: newsletter sign-up isn’t connected yet."}
      </p>
    </form>
  );
}
