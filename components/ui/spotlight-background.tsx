"use client";

import { useEffect, useState } from "react";

/**
 * Ambient mouse-tracking spotlight and subtle architectural grid background.
 */
export function SpotlightBackground() {
  const [pointer, setPointer] = useState({ x: 50, y: 20 });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 100;
      const y = (event.clientY / window.innerHeight) * 100;
      setPointer({ x, y });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-background transition-colors duration-300">
      {/* Subtle Architectural Dot/Line Grid */}
      <div
        className="absolute inset-0 opacity-[0.25] dark:opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.25) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Mouse-Following Spotlight Glow */}
      <div
        className="hidden md:block absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(620px circle at ${pointer.x}% ${pointer.y}%, rgba(45, 212, 191, 0.09), rgba(129, 140, 248, 0.04) 38%, transparent 72%)`,
        }}
      />

      {/* Ambient Corner Accent Glow */}
      <div
        className="absolute -top-40 -right-40 w-[34rem] h-[34rem] rounded-full blur-[120px] opacity-20 dark:opacity-15"
        style={{
          background:
            "radial-gradient(circle, var(--accent-purple) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -bottom-48 -left-40 w-[32rem] h-[32rem] rounded-full blur-[120px] opacity-20 dark:opacity-15"
        style={{
          background:
            "radial-gradient(circle, var(--accent-blue) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
