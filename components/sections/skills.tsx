"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  FlaskConical,
  GitBranch,
  Server,
  ShieldCheck,
} from "lucide-react";
import { skillGroups } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/section-heading";

const categoryIcons: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  database: Database,
  security: ShieldCheck,
  testing: FlaskConical,
  devops: GitBranch,
};

/**
 * Technical skills grid grouped by architecture layer.
 */
export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <SectionHeading
        number="03"
        title="Technical Skills"
        subtitle="Full-stack technologies, architecture patterns, and engineering workflow"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skillGroups.map((group, idx) => {
          const Icon = categoryIcons[group.id] || Code2;
          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group rounded-2xl border border-border bg-card/75 backdrop-blur-xl p-5 sm:p-6 transition-all duration-300 hover:border-[var(--accent-blue)]/40 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="block font-mono text-[11px] text-[var(--accent-blue)]">
                    {group.comment}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-foreground mt-0.5">
                    {group.label}
                  </h3>
                </div>
                <div className="w-9 h-9 rounded-lg border border-border bg-muted/60 flex items-center justify-center text-muted-foreground group-hover:text-[var(--accent-blue)] group-hover:border-[var(--accent-blue)]/40 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md border border-border/80 bg-background/60 font-mono text-[11px] text-muted-foreground group-hover:text-foreground/90 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
