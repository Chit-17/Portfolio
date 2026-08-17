"use client";

import React from "react";
import { bigProjects } from "@/config/portfolio";
import { SectionWrapper } from "@/components/common/SectionWrapper";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FadeIn } from "@/components/common/MotionWrapper";
import { ProjectCard } from "./ProjectCard";

export const Projects: React.FC = () => {
  if (!bigProjects.display || !bigProjects.projects.length) return null;

  return (
    <SectionWrapper id="projects">
      <FadeIn direction="down">
        <SectionHeader title={bigProjects.title} subtitle={bigProjects.subtitle} />
      </FadeIn>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {bigProjects.projects.map((project, index) => (
          <FadeIn key={index} direction="up" delay={index * 0.15}>
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>
  );
};
