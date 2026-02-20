"use client";

import { CLIENT_LOGO_FILES, isLightLogo } from "@/lib/client-logos";

export default function ClientLogos() {
  const logos = [...CLIENT_LOGO_FILES, ...CLIENT_LOGO_FILES];

  return (
    <section
      className="relative py-16 lg:py-20 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 overflow-hidden"
      aria-label="Client logos"
    >
      <h2 className="sr-only">Clients and brands I have worked with</h2>
      <div className="flex w-max animate-scroll-logos">
        {logos.map((file, i) => (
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
    </section>
  );
}
