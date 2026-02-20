"use client";

import { useState } from "react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  identifier?: string;
  branding?: string;
  timeline?: string;
  productUrl?: string;
  productLabel?: string;
  deliverables?: string[];
  process?: string[];
  achievements?: string;
};

const projects: Project[] = [
  {
    title: "Online Casino Product Design",
    description:
      "A premium, dark-themed online casino and betting platform offering a seamless user experience with live betting, crash games like Aviator, and slots.",
    tags: ["UI/UX Design", "Front End", "Casino"],
    identifier: "Falconbet",
    branding: "Falcon Bet.",
    timeline: "Ongoing",
    productUrl: "https://falconbet.co.ke",
    productLabel: "Falconbet.co.ke",
    deliverables: [
      "Product Design",
      "Frontend Development",
      "Mobile Optimization",
      "Design System",
    ],
    process: [
      "User Research",
      "Dark Mode UI Design",
      "Component Development",
      "Integration",
    ],
    achievements: "Full product launch, design system adoption, mobile-first metrics.",
  },
  {
    title: "AI Voice Automation Product Design",
    description:
      "An advanced AI tool for smart transcription, voice cloning, and text-to-speech, featuring a clean and professional interface.",
    tags: ["Product Design", "AI", "Voice Tech", "Web App"],
    timeline: "2024",
    deliverables: ["Product Design", "Voice UI", "API Integration"],
    process: ["Discovery", "Voice UX", "Prototyping", "Handoff"],
    achievements: "Shipped core voice features and design system.",
  },
  {
    title: "FitBit Wellness Gamification",
    description:
      "A native wellness gamification app designed to make fitness fun and engaging through interactive challenges and rewards.",
    tags: ["Native App", "Gamification", "Wellness"],
    identifier: "Mobile",
    timeline: "2024",
    deliverables: ["App Design", "Gamification System", "Illustration"],
    process: ["Research", "UX Flows", "Visual Design", "Dev Handoff"],
    achievements: "Engagement uplift and challenge completion rates.",
  },
];

function ProjectDetailModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const displayTags = [...project.tags];
  if (project.identifier) displayTags.push(project.identifier);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
      <div
        className="bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left column: details */}
        <div className="flex-1 overflow-y-auto p-8 lg:p-10">
          {project.branding && (
            <p
              className="text-xl font-semibold mb-4"
              style={{
                background: "linear-gradient(90deg, #eab308, #3b82f6, #fff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {project.branding}
            </p>
          )}
          <h2
            id="project-detail-title"
            className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4"
          >
            {project.title}
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {displayTags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-sm font-medium rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
              >
                {tag}
              </span>
            ))}
          </div>
          {project.timeline && (
            <div className="mb-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1">
                Timeline
              </h3>
              <p className="text-foreground">{project.timeline}</p>
            </div>
          )}
          {project.productUrl && project.productLabel && (
            <div className="mb-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1">
                Product
              </h3>
              <a
                href={project.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline hover:no-underline"
              >
                {project.productLabel} →
              </a>
            </div>
          )}
          {project.deliverables && project.deliverables.length > 0 && (
            <div className="mb-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
                Deliverables
              </h3>
              <ul className="space-y-1.5">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-foreground"
                  >
                    <span className="text-green-600 dark:text-green-400" aria-hidden>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {project.process && project.process.length > 0 && (
            <div className="mb-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
                Process
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.process.map((step, i) => (
                  <span
                    key={step}
                    className="px-3 py-1.5 text-sm rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                  >
                    {i + 1}. {step}
                  </span>
                ))}
              </div>
            </div>
          )}
          {project.achievements && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1">
                Achievements
              </h3>
              <p className="text-foreground text-sm leading-relaxed">
                {project.achievements}
              </p>
            </div>
          )}
        </div>
        {/* Right column: preview + close */}
        <div className="relative lg:w-[420px] shrink-0 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center min-h-[280px] lg:min-h-full">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white dark:bg-neutral-700 flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors shadow"
            aria-label="Close project detail"
          >
            <span className="text-xl leading-none">×</span>
          </button>
          {/* Preview placeholder – replace with project.previewImage when available */}
          <div className="w-full h-full flex items-center justify-center p-8">
            <div className="w-full max-w-[280px] aspect-[9/19] rounded-2xl bg-gradient-to-b from-neutral-700 to-neutral-900 dark:from-neutral-800 dark:to-neutral-950 shadow-xl flex flex-col overflow-hidden border border-neutral-600/50">
              <div className="p-3 flex items-center gap-2 bg-neutral-800/80">
                <div className="w-4 h-4 rounded bg-neutral-600" />
                <span className="text-xs text-neutral-400 flex-1">
                  Search games...
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center text-neutral-500 dark:text-neutral-500 text-xs">
                {project.title}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="px-6 sm:px-12 lg:px-24 py-20 lg:py-28 border-t border-neutral-200 dark:border-neutral-800">
      <h2 className="text-center text-lg sm:text-xl font-semibold text-foreground mb-16 lg:mb-20">
        Recent development
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group relative bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm hover:shadow-md hover:border-rose-300 dark:hover:border-rose-600/50 transition-all duration-200 p-6 flex flex-col"
          >
            <button
              type="button"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
              aria-label="Expand project"
              onClick={() => setSelectedProject(project)}
            >
              <span className="text-lg leading-none font-light">+</span>
            </button>
            <h3 className="font-display text-lg font-bold text-foreground pr-10 mb-3">
              {project.title}
            </h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed mb-4 flex-1">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs font-medium rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                >
                  {tag}
                </span>
              ))}
            </div>
            {project.identifier && (
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-3">
                {project.identifier}
              </p>
            )}
          </article>
        ))}
      </div>
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
