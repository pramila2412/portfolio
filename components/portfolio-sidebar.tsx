"use client";

import { FileText, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { navSections, profile } from "@/lib/portfolio-data";
import { ThemeToggle } from "@/components/theme-toggle";

interface PortfolioSidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

/**
 * Sticky desktop sidebar featuring personal branding, scroll-spy navigation, and social links.
 */
export function PortfolioSidebar({
  activeSection,
  onNavigate,
}: PortfolioSidebarProps) {
  return (
    <aside className="pt-10 sm:pt-12 lg:col-span-5 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:py-20 lg:overflow-y-auto no-scrollbar">
      <div className="space-y-6 sm:space-y-8">
        {/* Personal Brand Mark */}
        <div className="hidden lg:flex items-center justify-between gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent-blue)] to-[var(--accent-purple)] flex items-center justify-center font-heading font-bold text-sm text-white shadow-lg shadow-[var(--accent-blue)]/20">
            {profile.initials}
          </div>

          <ThemeToggle />
        </div>

        {/* Identity */}
        <div className="space-y-3">
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
            {profile.name}
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-purple)]">
            {profile.title}
          </h2>
          <p className="font-mono text-xs text-muted-foreground tracking-wide leading-relaxed">
            {profile.subtitle}
          </p>
          <p className="max-w-xl lg:max-w-md text-sm sm:text-base leading-relaxed text-muted-foreground pt-1">
            {profile.tagline}
          </p>
        </div>

        {/* Location */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[var(--accent-blue)]" />
            {profile.location}
          </span>
          <a
            href={`tel:${profile.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[var(--accent-blue)]" />
            {profile.phone}
          </a>
        </div>

        {/* Scroll-Spy Navigation (Desktop) */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:block pt-4"
        >
          <ul className="space-y-2">
            {navSections.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="group flex items-center gap-3 py-1.5 text-left cursor-pointer"
                  >
                    <span
                      className={`h-px transition-all duration-300 ${
                        isActive
                          ? "w-14 bg-[var(--accent-blue)]"
                          : "w-7 bg-muted-foreground/40 group-hover:w-11 group-hover:bg-foreground/70"
                      }`}
                    />
                    <span
                      className={`font-mono text-[11px] transition-colors ${
                        isActive
                          ? "text-[var(--accent-blue)]"
                          : "text-muted-foreground/60 group-hover:text-muted-foreground"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Social Links */}
      <div className="mt-8 lg:mt-0 pt-6 border-t border-border/60 lg:border-none flex flex-wrap items-center gap-3">
        <a
          href={profile.linkedin.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border bg-card/60 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-[var(--accent-blue)]/50 transition-all"
        >
          <Linkedin className="w-4 h-4 text-[var(--accent-blue)]" />
          LinkedIn
        </a>
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Resume"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border bg-card/60 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-[var(--accent-blue)]/50 transition-all"
        >
          <FileText className="w-4 h-4 text-[var(--accent-blue)]" />
          Resume
        </a>
        <a
          href={`mailto:${profile.email}`}
          aria-label="Email"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border bg-card/60 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-[var(--accent-blue)]/50 transition-all"
        >
          <Mail className="w-4 h-4 text-[var(--accent-blue)]" />
          Email
        </a>
      </div>
    </aside>
  );
}
