import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import { useEffect, useState } from "react";

import { testimonials } from "@/data/site";
import { cn } from "@/lib/utils";

const ctl =
  "grid size-11 place-items-center rounded-full border-2 border-cocoa text-cocoa transition-colors hover:bg-cocoa hover:text-cocoa-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const total = testimonials.length;

  // Decided after the page loads: only then do we know the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), 7000);
    return () => clearInterval(id);
  }, [playing, total]);

  const go = (step: number) => {
    setPlaying(false);
    setIndex((i) => (i + step + total) % total);
  };
  const current = testimonials[index];

  return (
    <section aria-label="Customer testimonials" className="reveal mx-auto max-w-3xl text-center">
      <Quote className="mx-auto size-12 fill-caramel text-caramel" aria-hidden />
      <div aria-live={playing ? "off" : "polite"} className="mt-6 min-h-56 sm:min-h-44">
        {current ? (
          <figure key={index} className="animate-in fade-in-0 slide-in-from-bottom-2 duration-500">
            <blockquote className="text-xl leading-relaxed sm:text-2xl">“{current.quote}”</blockquote>
            <figcaption className="mt-6 text-sm font-bold uppercase tracking-[0.16em] text-primary">
              {current.name}
            </figcaption>
          </figure>
        ) : null}
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        <button type="button" className={ctl} aria-label="Previous testimonial" onClick={() => go(-1)}>
          <ChevronLeft className="size-5" />
        </button>
        <button type="button" className={ctl} onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          <span className="sr-only">{playing ? "Pause testimonials" : "Play testimonials"}</span>
        </button>
        <button type="button" className={ctl} aria-label="Next testimonial" onClick={() => go(1)}>
          <ChevronRight className="size-5" />
        </button>
      </div>
      <div className="mt-5 flex justify-center gap-2" aria-hidden>
        {testimonials.map((t, i) => (
          <span key={t.name} className={cn("h-1.5 rounded-full transition-all", i === index ? "w-8 bg-primary" : "w-1.5 bg-input")} />
        ))}
      </div>
    </section>
  );
}
