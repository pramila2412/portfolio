"use client";

import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects-data";
import { useScroll } from "framer-motion";
import { useRef } from "react";

export function Projects() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"]
  });

  return (
    <section id="projects" ref={container} className="relative pb-24">
        {/* Title */}
        <div className="pt-24 pb-8 px-6 md:px-24 lg:px-32">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground">
              Projects
            </h2>
        </div>

        {/* Sticky Deck Stack */}
        <div className="relative mt-12 pb-[10vh]">
          {projects.map((project, index) => {
            const targetScale = 1 - ((projects.length - index) * 0.05);
            return (
              <div key={index} className="h-screen sticky top-0 flex items-center justify-center px-4 sm:px-6 md:px-24 lg:px-32">
                <ProjectCard
                  index={index}
                  total={projects.length}
                  {...project}
                  image={project.images[0]}
                  status={project.status}
                  progress={scrollYProgress}
                  range={[index * (1 / projects.length), 1]}
                  targetScale={targetScale}
                />
              </div>
            );
          })}
        </div>
    </section>
  );
}
