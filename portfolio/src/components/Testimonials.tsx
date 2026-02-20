"use client";

import { useState } from "react";
import { CLIENT_LOGO_FILES, isLightLogo } from "@/lib/client-logos";

const testimonials = [
  {
    quote:
      "Working with Pascal transformed our entire digital presence. The attention to detail and strategic thinking were exceptional.",
    name: "Amara Okafor",
    role: "CEO @ TechFlow",
  },
  {
    quote:
      "A rare talent who combines creative vision with flawless execution. The results exceeded our expectations.",
    name: "Thandiwe Ndlovu",
    role: "Design Lead @ CloudScale",
  },
  {
    quote:
      "The most seamless collaboration I've experienced. Truly understands modern design and user experience.",
    name: "Kofi Mensah",
    role: "Founder @ DataViz",
  },
  {
    quote:
      "Exceptionally hardworking and innovative—delivers smart solutions while maintaining clear professional boundaries.",
    name: "Emmah Wanjiru",
    role: "CEO @ Worksphere Solutions",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <section className="px-6 sm:px-12 lg:px-24 py-20 lg:py-28 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50">
      <h2 className="text-sm uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-12">
        Brands I have been privileged to work with
      </h2>
      <div className="max-w-3xl">
        <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl text-foreground leading-snug mb-8">
          &ldquo;{t.quote}&rdquo;
        </blockquote>
        <footer className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <cite className="not-italic font-medium text-foreground">{t.name}</cite>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">{t.role}</p>
          </div>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() =>
                setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1))
              }
              className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-foreground transition-colors"
              aria-label="Previous testimonial"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() =>
                setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1))
              }
              className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-foreground transition-colors"
              aria-label="Next testimonial"
            >
              Next
            </button>
          </div>
        </footer>
      </div>
      <div className="mt-16 overflow-hidden" aria-hidden="true">
        <div className="flex w-max animate-scroll-logos">
          {[...CLIENT_LOGO_FILES, ...CLIENT_LOGO_FILES].map((file, i) => (
            <div
              key={`${file}-${i}`}
              className="flex-shrink-0 mx-8 flex items-center justify-center w-[200px] h-[120px] grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            >
              <img
                src={`/Client-Logos/${encodeURIComponent(file)}`}
                alt=""
                className={`max-w-full max-h-full object-contain ${isLightLogo(file) ? "invert dark:invert-0" : ""}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
