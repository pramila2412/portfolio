"use client";

import { useCallback, useEffect, useState } from "react";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Education } from "@/components/sections/education";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";
import { PortfolioSidebar } from "@/components/portfolio-sidebar";
import { MobileNav } from "@/components/mobile-nav";
import { MaintenanceView } from "@/components/maintenance-view";
import { MAINTENANCE_MODE } from "@/lib/site-config";
import { navSections, profile } from "@/lib/portfolio-data";

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("about");

  useEffect(() => {
    if (MAINTENANCE_MODE) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    navSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  if (MAINTENANCE_MODE) {
    return <MaintenanceView />;
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            url: profile.portfolioUrl,
            jobTitle: profile.title,
            email: profile.email,
            sameAs: [profile.linkedin.url],
          }),
        }}
      />

      <MobileNav activeSection={activeSection} onNavigate={scrollToSection} />

      <div className="max-w-3xl lg:max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <PortfolioSidebar
            activeSection={activeSection}
            onNavigate={scrollToSection}
          />

          <main className="py-12 sm:py-16 lg:py-20 lg:col-span-7 space-y-16 sm:space-y-20 lg:space-y-28">
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Education />
            <Contact />
            <Footer />
          </main>
        </div>
      </div>
    </>
  );
}
