import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center px-6 sm:px-12 lg:px-24 pt-24 pb-16">
      <p className="text-sm uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-4">
        showcase
      </p>
      <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-2">
        Hello, I am <span className="text-foreground font-medium">Pascal Digny</span>,
      </p>
      <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-normal text-foreground tracking-tight mb-4">
        A Product Designer
      </h1>
      <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-xl mb-10">
        Crafting digital experiences with magic and precision.
      </p>
      <div className="flex flex-wrap gap-4">
        <Link
          href="#work"
          className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-foreground text-background text-sm font-medium transition-opacity hover:opacity-90"
        >
          View Work
        </Link>
        <span className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-neutral-300 dark:border-neutral-600 text-neutral-500 dark:text-neutral-400 text-sm">
          Resume — Coming Soon
        </span>
      </div>
    </section>
  );
}
