"use client";

import { motion } from "framer-motion";
import { Wrench } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

/**
 * Full-screen maintenance view shown when `MAINTENANCE_MODE` is enabled.
 */
export function MaintenanceView() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-6 py-12 overflow-hidden">
      <div className="absolute top-8 right-6 md:right-12 z-20">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-xl rounded-2xl border border-black/15 dark:border-white/10 bg-white/70 dark:bg-zinc-900/40 backdrop-blur-3xl p-8 sm:p-12 text-center shadow-2xl"
      >
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-border bg-foreground/5 mb-6">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-blue)] animate-pulse" />
          <span className="text-[10px] font-bold tracking-[0.35em] uppercase text-foreground/60">
            Scheduled Update
          </span>
        </div>

        <div className="mx-auto mb-6 w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--accent-blue)]/15 to-[var(--accent-purple)]/15 border border-border flex items-center justify-center">
          <Wrench className="w-6 h-6 text-[var(--accent-blue)]" />
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold tracking-tight text-foreground mb-4">
          Under Maintenance
        </h1>

        <p className="text-base sm:text-lg text-foreground/60 leading-relaxed mb-8">
          I&apos;m currently making some major updates to{" "}
          <span className="text-foreground font-medium">pramilak.in</span>.
          Please check back soon.
        </p>

        <div className="pt-6 border-t border-border/60 text-xs tracking-[0.2em] uppercase text-foreground/40">
          Pramila K &bull; Portfolio
        </div>
      </motion.div>
    </main>
  );
}
