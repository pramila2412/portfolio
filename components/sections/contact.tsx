"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Contact section with direct communication channels and one-click email copy.
 */
export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="scroll-mt-24">
      <SectionHeading
        number="06"
        title="Get In Touch"
        subtitle="Available for Senior Full Stack & MERN Stack opportunities"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-border bg-card/75 backdrop-blur-xl p-6 sm:p-8 space-y-6"
      >
        <div className="space-y-2">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
            Let&apos;s build something scalable together.
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
            Whether you&apos;re hiring for a Senior Full Stack / MERN role or
            discussing enterprise web architecture, feel free to reach out
            directly.
          </p>
        </div>

        {/* Primary Email Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-purple)] text-white font-medium text-sm shadow-lg shadow-[var(--accent-blue)]/15 hover:opacity-95 transition-opacity"
          >
            <Mail className="w-4 h-4" />
            <span>Say Hello</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-background/70 hover:border-[var(--accent-blue)]/40 font-mono text-xs text-foreground transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--accent-blue)]" />
                <span>Copied {profile.email}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                <span>{profile.email}</span>
              </>
            )}
          </button>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-border/70">
          <a
            href={`tel:${profile.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-3 p-3.5 rounded-xl border border-border/70 bg-background/50 hover:border-[var(--accent-blue)]/40 transition-colors"
          >
            <Phone className="w-4 h-4 text-[var(--accent-blue)] shrink-0" />
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Phone
              </span>
              <span className="text-sm font-medium text-foreground truncate block">
                {profile.phone}
              </span>
            </div>
          </a>

          <div className="flex items-center gap-3 p-3.5 rounded-xl border border-border/70 bg-background/50">
            <MapPin className="w-4 h-4 text-[var(--accent-blue)] shrink-0" />
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Location
              </span>
              <span className="text-sm font-medium text-foreground truncate block">
                {profile.location}
              </span>
            </div>
          </div>

          <a
            href={profile.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3.5 rounded-xl border border-border/70 bg-background/50 hover:border-[var(--accent-blue)]/40 transition-colors"
          >
            <Linkedin className="w-4 h-4 text-[var(--accent-blue)] shrink-0" />
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                LinkedIn
              </span>
              <span className="text-sm font-medium text-foreground truncate block">
                {profile.linkedin.label}
              </span>
            </div>
          </a>

          <a
            href={profile.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3.5 rounded-xl border border-border/70 bg-background/50 hover:border-[var(--accent-blue)]/40 transition-colors"
          >
            <Github className="w-4 h-4 text-[var(--accent-blue)] shrink-0" />
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                GitHub
              </span>
              <span className="text-sm font-medium text-foreground truncate block">
                {profile.github.label}
              </span>
            </div>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
