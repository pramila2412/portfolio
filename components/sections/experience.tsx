"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Briefcase, ChevronRight } from "lucide-react";
import { experience } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/section-heading";

type TabKey = "responsibilities" | "achievements";

/**
 * Experience section with interactive toggle between responsibilities and key achievements.
 */
export function Experience() {
  const [activeTab, setActiveTab] = useState<TabKey>("responsibilities");

  const items =
    activeTab === "responsibilities"
      ? experience.responsibilities
      : experience.achievements;

  return (
    <section id="experience" className="scroll-mt-24">
      <SectionHeading
        number="02"
        title="Experience"
        subtitle="Enterprise full-stack delivery & technical progression"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-border bg-card/75 backdrop-blur-xl p-6 sm:p-8 shadow-sm transition-colors hover:border-[var(--accent-blue)]/35"
      >
        {/* Role Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-5 border-b border-border/70">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-blue)]">
              <Briefcase className="w-3.5 h-3.5" />
              <span>{experience.period}</span>
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
              {experience.role}
            </h3>
            <p className="text-sm font-medium text-muted-foreground">
              {experience.company} &bull; {experience.location}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full border border-[var(--accent-blue)]/30 bg-[var(--accent-soft)] text-[11px] font-mono text-[var(--accent-blue)]">
            <Award className="w-3.5 h-3.5 shrink-0" />
            <span>{experience.badge}</span>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex flex-wrap gap-2 pt-5 pb-6">
          {(
            [
              { key: "responsibilities", label: "Responsibilities" },
              { key: "achievements", label: "Key Achievements" },
            ] as const
          ).map((tab) => {
            const selected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                  selected
                    ? "bg-[var(--accent-soft)] text-[var(--accent-blue)] border border-[var(--accent-blue)]/40 font-medium"
                    : "bg-muted/50 text-muted-foreground border border-transparent hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Bullet List */}
        <ul className="space-y-3.5">
          {items.map((point, index) => (
            <li
              key={`${activeTab}-${index}`}
              className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-muted-foreground"
            >
              <ChevronRight className="w-4 h-4 text-[var(--accent-blue)] shrink-0 mt-1" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
