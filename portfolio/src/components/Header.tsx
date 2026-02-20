import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 dark:bg-background/90 backdrop-blur-md border-b border-transparent dark:border-neutral-800">
      <nav className="flex items-center justify-between h-16 px-6 sm:px-12 lg:px-24">
        <Link
          href="#"
          className="text-sm uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 hover:text-foreground transition-colors"
        >
          showcase
        </Link>
        <div className="flex items-center gap-4 sm:gap-8">
          <Link
            href="#work"
            className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-foreground transition-colors hidden sm:block"
          >
            Work
          </Link>
          <Link
            href="#experience"
            className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-foreground transition-colors hidden sm:block"
          >
            Experience
          </Link>
          <Link
            href="#about"
            className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-foreground transition-colors hidden sm:block"
          >
            About
          </Link>
          <Link
            href="#contact"
            className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-foreground transition-colors"
          >
            Contact
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
