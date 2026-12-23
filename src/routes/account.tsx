import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Info, Package, User } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Your Account — Crunchbury" },
      { name: "description", content: "Sign in to see your Crunchbury orders and saved details." },
      { property: "og:title", content: "Your Account — Crunchbury" },
      { property: "og:description", content: "Sign in to see your Crunchbury orders and saved details." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AccountPage,
});

const field = "h-12 w-full rounded-full border border-input bg-muted px-5 pt-0.5 disabled:cursor-not-allowed disabled:opacity-70";

function AccountPage() {
  return (
    <>
      <PageHero crumb="Account" title="Your Account" />
      <div className="shell grid gap-8 py-14 sm:py-20 lg:grid-cols-2 lg:gap-14">
        <form onSubmit={(e) => e.preventDefault()} className="rounded-3xl bg-card p-7 shadow-soft sm:p-10">
          <p className="flex gap-3 rounded-2xl border-2 border-gold bg-gold/20 p-4">
            <Info className="mt-0.5 size-5 shrink-0" />
            <span><strong>Demo — sign-in isn’t connected yet.</strong> Customer accounts will work once they are set up. You can shop without one.</span>
          </p>
          <h2 className="mt-6 text-2xl">Sign in</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="account-email" className="mb-1.5 block font-bold">Email</label>
              <input id="account-email" type="email" disabled className={field} />
            </div>
            <div>
              <label htmlFor="account-password" className="mb-1.5 block font-bold">Password</label>
              <input id="account-password" type="password" disabled className={field} />
            </div>
          </div>
          <Button type="button" size="lg" disabled className="mt-6 w-full">Sign in — not available yet</Button>
        </form>

        <div className="space-y-4">
          {[
            { icon: Package, title: "Order history", text: "Track past and current orders in one place." },
            { icon: User, title: "Saved details", text: "Keep your delivery address ready for faster checkout." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-5 rounded-2xl border border-dashed border-input p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-peach text-primary"><Icon className="size-5" /></span>
              <div><p className="font-bold">{title} <span className="ml-1 text-sm font-normal text-muted-foreground">(coming with accounts)</span></p><p className="text-muted-foreground">{text}</p></div>
            </div>
          ))}
          <Link to="/wishlist" className="flex gap-5 rounded-2xl bg-card p-6 shadow-soft transition-shadow hover:shadow-lift">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-peach text-primary"><Heart className="size-5" /></span>
            <div><p className="font-bold">Your wishlist</p><p className="text-muted-foreground">Works today — saved on this device.</p></div>
          </Link>
        </div>
      </div>
    </>
  );
}
