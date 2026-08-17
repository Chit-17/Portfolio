import React from "react";
import { workExperiences } from "@/config/portfolio";
import { SectionWrapper } from "@/components/common/SectionWrapper";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ExperienceCard } from "./ExperienceCard";

export const WorkExperience: React.FC = () => {
  if (!workExperiences.display || !workExperiences.experience.length) return null;

  return (
    <SectionWrapper id="experience">
      <SectionHeader title="Work Experience" subtitle="CAREER TIMELINE & ROLES" />

      <div className="mx-auto max-w-4xl space-y-6">
        {workExperiences.experience.map((item, index) => (
          <ExperienceCard key={index} experience={item} />
        ))}
      </div>
    </SectionWrapper>
  );
};
