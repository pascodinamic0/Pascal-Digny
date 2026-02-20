import Link from "next/link";

const steps = [
  {
    title: "Browse the showcase",
    subtitle: "Getting started",
    description:
      "Discover the range of design capabilities and explore past projects to get inspired.",
  },
  {
    title: "Visit his portfolio",
    subtitle: "You are here!",
    description:
      "Explore the projects, learn about the design philosophy, and see what creative solutions have been built.",
  },
  {
    title: "Reach out",
    subtitle: "Next step",
    description:
      "Use the contact form to share your project ideas, challenges, or collaboration opportunities.",
  },
];

export default function CTA() {
  return (
    <section className="px-6 sm:px-12 lg:px-24 py-20 lg:py-28 border-t border-neutral-200 dark:border-neutral-800">
      <h2 className="text-sm uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-16">
        Have a project in mind?
      </h2>
      <div className="grid sm:grid-cols-3 gap-10 lg:gap-16 mb-20">
        {steps.map((step) => (
          <div key={step.title}>
            <p className="text-xs uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
              {step.subtitle}
            </p>
            <h3 className="font-display text-xl sm:text-2xl text-foreground mb-3">
              {step.title}
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-10 lg:gap-16">
        <div>
          <h3 className="font-display text-2xl sm:text-3xl text-foreground mb-3">
            Let&apos;s build something amazing
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-2">Transform ideas into reality</p>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Collaborate on bringing your vision to life. From initial concept to
            final product, work together to create exceptional digital
            experiences.
          </p>
        </div>
        <div>
          <h3 className="font-display text-2xl sm:text-3xl text-foreground mb-3">
            Long-term partnership
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-2">Ongoing collaboration</p>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Build lasting relationships through continued collaboration and
            support.
          </p>
        </div>
      </div>
    </section>
  );
}
