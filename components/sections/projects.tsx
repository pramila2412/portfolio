"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { enterpriseProjects } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/section-heading";

type ProjectFilter = "all" | "portals" | "operations";

/**
 * Enterprise project showcase presenting architecture, modules, and stack without images or links.
 */
export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const visibleProjects =
    filter === "all"
      ? enterpriseProjects
      : enterpriseProjects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="scroll-mt-24">
      <SectionHeading
        number="04"
        title="Projects"
        subtitle="5 enterprise MERN stack platforms delivered across core business domains"
      />

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {(
          [
            { key: "all", label: "All Systems (5)" },
            { key: "portals", label: "Role-Based Portals" },
            { key: "operations", label: "CRM & Operations" },
          ] as const
        ).map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                active
                  ? "bg-[var(--accent-soft)] text-[var(--accent-blue)] border border-[var(--accent-blue)]/40 font-medium"
                  : "bg-card/60 text-muted-foreground border border-border hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Project Cards (Text & Architecture Only - No Links, No Images) */}
      <div className="space-y-4">
        {visibleProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: idx * 0.04 }}
            className="group relative rounded-2xl border border-border bg-card/75 backdrop-blur-xl p-5 sm:p-6 transition-all duration-300 hover:border-[var(--accent-blue)]/45 hover:bg-card"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-[var(--accent-blue)]">
                  {project.index}
                </span>
                <span className="text-muted-foreground/40">/</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {project.domain}
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-border bg-muted/50 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <Layers className="w-3 h-3 text-[var(--accent-blue)]" />
                {project.stackLabel}
              </span>
            </div>

            <h3 className="font-heading text-xl font-bold text-foreground group-hover:text-[var(--accent-blue)] transition-colors mb-2">
              {project.title}
            </h3>

            <p className="text-sm leading-relaxed text-muted-foreground mb-4">
              {project.description}
            </p>

            {/* Key Capabilities / Modules */}
            <div className="mb-4 pt-3 border-t border-border/60">
              <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70 mb-2">
                Core Modules
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.modules.map((mod) => (
                  <span
                    key={mod}
                    className="px-2.5 py-0.5 rounded-md bg-muted/70 text-xs text-foreground/80"
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-full border border-[var(--accent-blue)]/25 bg-[var(--accent-soft)] font-mono text-[11px] text-[var(--accent-blue)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
