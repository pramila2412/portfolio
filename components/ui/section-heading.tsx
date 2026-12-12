"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  number: string;
  title: string;
  subtitle?: string;
}

/**
 * Numbered section heading combining editorial structure with monospace indexing.
 */
export function SectionHeading({ number, title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 space-y-2"
    >
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs sm:text-sm font-medium text-[var(--accent-blue)]">
          {number}.
        </span>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {title}
        </h2>
        <div className="h-px flex-1 bg-border/70 ml-2" />
      </div>
      {subtitle && (
        <p className="text-sm text-muted-foreground pl-0 sm:pl-8">{subtitle}</p>
      )}
    </motion.div>
  );
}
