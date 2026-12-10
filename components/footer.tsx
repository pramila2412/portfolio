"use client";

import { ArrowUp } from "lucide-react";
import { profile } from "@/lib/portfolio-data";

/**
 * Minimal footer inside the main content column.
 */
export function Footer() {
  return (
    <footer className="pt-8 pb-6 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
      <p suppressHydrationWarning>
        &copy; {new Date().getFullYear()} {profile.name} &bull; Built with
        Next.js &amp; Tailwind CSS
      </p>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="inline-flex items-center gap-1.5 text-[var(--accent-blue)] hover:opacity-80 transition-opacity cursor-pointer"
      >
        <span>Back to top</span>
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
    </footer>
  );
}
