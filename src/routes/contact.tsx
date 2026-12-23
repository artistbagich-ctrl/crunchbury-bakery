import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { contact, socials } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Crunchbury" },
      { name: "description", content: "Call, email or write to Crunchbury Foods. Head office in Moga, Punjab; manufacturing unit in Jaipur, Rajasthan." },
      { property: "og:title", content: "Contact Crunchbury" },
      { property: "og:description", content: "We’d love to hear from you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

const field =
  "w-full rounded-2xl border border-input bg-background px-5 py-3 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60";

function ContactPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  // Opens the visitor's own email app with the message filled in; nothing is sent from this page.
  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${name.trim()}`);
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <PageHero crumb="Contact" eyebrow="Say hello" title="We’d Love to Hear From You">
        Questions about an order, bulk gifting or our cookies? Reach us any way you like.
      </PageHero>
      <div className="shell grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5">
          <a href={contact.phoneHref} className="flex items-center gap-5 rounded-2xl bg-card p-6 shadow-soft transition-shadow hover:shadow-lift">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-peach text-primary"><Phone className="size-6" /></span>
            <span><span className="block text-sm font-bold uppercase tracking-wider text-muted-foreground">Call us</span><span className="text-xl font-bold">{contact.phone}</span></span>
          </a>
          <a href={`mailto:${contact.email}`} className="flex items-center gap-5 rounded-2xl bg-card p-6 shadow-soft transition-shadow hover:shadow-lift">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-peach text-primary"><Mail className="size-6" /></span>
            <span className="min-w-0"><span className="block text-sm font-bold uppercase tracking-wider text-muted-foreground">Email</span><span className="break-all text-xl font-bold">{contact.email}</span></span>
          </a>
          <div className="flex items-center gap-5 rounded-2xl bg-card p-6 shadow-soft">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-peach text-primary"><Clock className="size-6" /></span>
            <span><span className="block text-sm font-bold uppercase tracking-wider text-muted-foreground">Working hours</span><span className="text-xl font-bold">{contact.hours}</span></span>
          </div>
          <div className="rounded-2xl bg-card p-6 shadow-soft">
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground"><MapPin className="size-4" /> Head office</p>
            <address className="mt-1 not-italic">{contact.headOffice}</address>
            <p className="mt-5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground"><MapPin className="size-4" /> Manufacturing unit</p>
            <address className="mt-1 not-italic">{contact.manufacturing}</address>
          </div>
          <ul className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer" className="block rounded-full border border-border bg-card px-5 pb-2 pt-2.5 font-bold hover:bg-peach">{s.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={onSubmit} className="rounded-3xl bg-card p-7 shadow-soft sm:p-10 lg:self-start">
          <h2 className="text-3xl">Write to us</h2>
          <p className="mt-2 text-muted-foreground">
            This opens your own email app with your message ready to send to {contact.email}.
          </p>
          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block font-bold">Your name</label>
              <input id="contact-name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-1.5 block font-bold">Message</label>
              <textarea id="contact-message" required maxLength={1500} rows={6} value={message} onChange={(e) => setMessage(e.target.value)} className={field} />
            </div>
          </div>
          <Button type="submit" size="lg" className="mt-6 w-full">Open in Email App</Button>
        </form>
      </div>
    </>
  );
}
