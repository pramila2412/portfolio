"use client";

import { motion } from "framer-motion";
import { GraduationCap, BadgeCheck } from "lucide-react";
import { educationItems } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Education and certification timeline from academic degrees and full-stack training.
 */
export function Education() {
  return (
    <section id="education" className="scroll-mt-24">
      <SectionHeading
        number="05"
        title="Education & Certification"
        subtitle="Academic degrees and specialized web engineering certification"
      />

      <div className="space-y-4">
        {educationItems.map((item, idx) => {
          const Icon = item.kind === "Degree" ? GraduationCap : BadgeCheck;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group rounded-2xl border border-border bg-card/75 backdrop-blur-xl p-5 sm:p-6 transition-all duration-300 hover:border-[var(--accent-blue)]/40"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg border border-border bg-muted/60 flex items-center justify-center text-[var(--accent-blue)] shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-muted-foreground">
                      {item.institution}
                    </p>
                  </div>
                </div>

                <div className="flex sm:flex-col sm:items-end items-center gap-2 sm:gap-1 pt-1 sm:pt-0">
                  <span className="font-mono text-xs text-muted-foreground">
                    {item.period}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full border border-[var(--accent-blue)]/30 bg-[var(--accent-soft)] font-mono text-[11px] font-medium text-[var(--accent-blue)]">
                    {item.metric}
                  </span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed sm:pl-12 pt-1 sm:pt-0">
                {item.details}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
