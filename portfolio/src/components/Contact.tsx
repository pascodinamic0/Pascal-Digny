"use client";

import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // Replace with your form backend (e.g. Resend, Formspree)
    await new Promise((r) => setTimeout(r, 800));
    setStatus("sent");
  }

  return (
    <section id="contact" className="px-6 sm:px-12 lg:px-24 py-20 lg:py-28 border-t border-neutral-200 dark:border-neutral-800">
      <h2 className="text-sm uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-12">
        Let&apos;s work together
      </h2>
      <form
        onSubmit={handleSubmit}
        className="max-w-xl space-y-6"
      >
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
            Your name <span className="text-neutral-400 dark:text-neutral-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full h-12 px-4 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-foreground placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-500 focus:border-transparent"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            E‑mail <span className="text-neutral-400 dark:text-neutral-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full h-12 px-4 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-foreground placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-500 focus:border-transparent"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
            Phone
          </label>
          <div className="flex rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 overflow-hidden focus-within:ring-2 focus-within:ring-neutral-400 dark:focus-within:ring-neutral-500">
            <span className="flex items-center px-4 text-neutral-500 dark:text-neutral-400 text-sm border-r border-neutral-200 dark:border-neutral-700">
              🇺🇸 +1
            </span>
            <input
              id="phone"
              name="phone"
              type="tel"
              className="flex-1 h-12 px-4 text-foreground placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none"
              placeholder=""
            />
          </div>
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-foreground placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-500 focus:border-transparent resize-y min-h-[120px]"
            placeholder="Tell me about your project..."
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <button
            type="submit"
            disabled={status === "sending"}
            className="h-12 px-8 rounded-full bg-foreground text-background text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending"
              ? "Sending..."
              : status === "sent"
                ? "Message sent"
                : "Send message"}
          </button>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            By submitting, you agree to our Terms and Privacy Policy.
          </p>
        </div>
      </form>
    </section>
  );
}
