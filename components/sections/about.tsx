"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * About section presenting the professional summary and career metrics without profile imagery.
 */
export function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <SectionHeading number="01" title="About" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-6"
      >
        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
          {profile.summary.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Highlight Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {profile.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-border bg-card/70 backdrop-blur-md p-4 transition-colors hover:border-[var(--accent-blue)]/40"
            >
              <div className="font-heading text-base sm:text-xl font-bold text-foreground leading-tight">
                {item.value}
              </div>
              <div className="font-mono text-[11px] text-muted-foreground mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
