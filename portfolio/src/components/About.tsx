"use client";

import { useState } from "react";

const slides = [
  {
    title: "Night Owl & Problem Solver",
    body: "While most people are winding down, I'm just hitting my stride. There's something uniquely productive about the hours between 10 PM and 2 AM—the world is quiet, distractions fade away, and my mind enters this incredible state of flow. That's when I tackle the problems that seemed impossible during the day. I don't shy away from challenges; in fact, I actively seek them out. Whether it's debugging intricate code, redesigning a user flow, or architecting a new system, I thrive in that space where logic meets creativity.",
    image: "/about/night-owl.jpg",
  },
  {
    title: "10+ Years as a Problem Solver",
    body: "I have 10+ years as a problem solver, now transitioning into the digital world—almost there. Every challenge has a solution when you look from the right angle. This shift is the latest evolution of my core skill: breaking down problems and building enduring solutions.",
    image: "/about/problem-solver.jpg",
  },
  {
    title: "Tech Stack Preferences",
    body: "I love working with modern, cutting-edge technologies that push the boundaries of what's possible. Figma, Adobe Illustrator, Canva. Also, Antigravity IDE, Cursor.ai and lovable.dev. React and TypeScript are my go-to choices for building scalable, maintainable applications—there's something deeply satisfying about type-safe code that just works. I'm fascinated by AI and machine learning, constantly exploring how to integrate intelligent features into everyday applications.",
    image: "/about/tech-stack.jpg",
  },
  {
    title: "Music Powers My Creativity",
    body: "I cannot design without music. My creative process is deeply intertwined with sound. Different tasks require different vibes—lo-fi beats for focus on complex problems, energetic electronic music when I need a creative boost and ideas flowing. Building something new? Progressive house. Debugging? Ambient soundscapes. My Spotify playlists are carefully curated tools, each designed to unlock a different mental state.",
    image: "/about/music.png",
  },
  {
    title: "A Good Student & Observer",
    body: "I am a good student, I learn mostly by observation—when I see someone doing something I tell myself I can do it too. This improved ability to observe and adapt has been my superpower, allowing me to master new tools, languages, and frameworks at a rapid pace. I don't just watch; I analyze, deconstruct, and internalize strategies for success.",
    image: "/about/observer.png",
  },
  {
    title: "Future Vision",
    body: "I believe we're on the cusp of a creative revolution powered by AI and human collaboration. The future I'm excited about isn't one where AI replaces designers—it's one where AI amplifies our creativity, handling the tedious stuff so we can focus on the meaningful work. I envision interfaces that adapt to individual users, experiences that feel genuinely personal, and technology that enhances human connection rather than replacing it. My goal is to be at the forefront of this transformation, building products that make people's lives better in tangible ways.",
    image: "/about/future-vision.png",
  },
  {
    title: "Beyond the Screen",
    body: "When I'm not designing, you'll find me exploring typography, sketching ideas in a notebook, or chasing the next inspiring exhibition or talk.",
    image: "/about/beyond-screen.jpg",
  },
  {
    title: "Easily Attached to My Projects",
    body: "I easily get attached to my projects. So many times I work on things and fall in love with the ideas and just build—or want to be part of their progress henceforward.",
    image: "/about/attached-projects.jpg",
  },
  {
    title: "Integrity",
    body: "I have integrity. I respect my words and hold myself to 100% honesty. My best clients are those who were very honest with me. I respect, value, cherish and appreciate integrity.",
    image: "/about/integrity.png",
  },
];

export default function About() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  return (
    <section id="about" className="px-6 sm:px-12 lg:px-24 py-20 lg:py-28 border-t border-neutral-200 dark:border-neutral-800">
      <h2 className="text-sm uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-8">
        A bit about me...
      </h2>
      <div className="overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm flex flex-col lg:flex-row min-h-[320px]">
        <div className="flex-1 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
          <h3 className="font-display text-3xl sm:text-4xl text-foreground mb-6">
            {slide.title}
          </h3>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
            {slide.body}
          </p>
        </div>
        {slide.image && (
          <div className="relative w-full lg:w-[45%] min-h-[240px] lg:min-h-0 lg:min-w-[380px] bg-neutral-100 dark:bg-neutral-800">
            <img
              src={slide.image}
              alt={`Visual for ${slide.title}`}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        )}
      </div>
      <div className="flex items-center gap-6 mt-10">
        <button
          type="button"
          onClick={() => setIndex((i) => (i === 0 ? slides.length - 1 : i - 1))}
          className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-foreground transition-colors"
          aria-label="Previous"
        >
          Previous
        </button>
        <span className="text-sm text-neutral-500 dark:text-neutral-400 tabular-nums">
          {index + 1}/{slides.length}
        </span>
        <button
          type="button"
          onClick={() => setIndex((i) => (i === slides.length - 1 ? 0 : i + 1))}
          className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-foreground transition-colors"
          aria-label="Next"
        >
          Next
        </button>
      </div>
    </section>
  );
}
