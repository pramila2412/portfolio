"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navSections, profile } from "@/lib/portfolio-data";
import { ThemeToggle } from "@/components/theme-toggle";

interface MobileNavProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

/**
 * Compact sticky mobile navigation bar shown below the `lg` breakpoint.
 */
export function MobileNav({ activeSection, onNavigate }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  const handleSelect = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header className="lg:hidden sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--accent-blue)] to-[var(--accent-purple)] flex items-center justify-center font-heading font-bold text-xs text-white">
            {profile.initials}
          </span>
          <span className="font-heading font-bold text-base tracking-tight text-foreground">
            {profile.name}
          </span>
        </button>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="p-2 rounded-lg border border-border bg-card/60 text-foreground cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile sections"
          className="border-t border-border/60 bg-background/95 backdrop-blur-xl px-5 sm:px-8 py-4 max-w-3xl mx-auto"
        >
          <ul className="grid grid-cols-2 gap-2">
            {navSections.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-left text-xs font-mono transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[var(--accent-soft)] text-foreground border border-[var(--accent-blue)]/30"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    }`}
                  >
                    <span className="text-[var(--accent-blue)]">
                      {item.number}.
                    </span>
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
