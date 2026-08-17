"use client";

import React from "react";
import { educationInfo } from "@/config/portfolio";
import { SectionWrapper } from "@/components/common/SectionWrapper";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FadeIn } from "@/components/common/MotionWrapper";
import { EducationCard } from "./EducationCard";

export const Education: React.FC = () => {
  if (!educationInfo.display || !educationInfo.schools.length) return null;

  return (
    <SectionWrapper id="education">
      <FadeIn direction="down">
        <SectionHeader title="Education" subtitle="ACADEMIC BACKGROUND & DEGREES" />
      </FadeIn>

      <div className="mx-auto max-w-4xl space-y-6">
        {educationInfo.schools.map((school, index) => (
          <FadeIn key={index} direction="up" delay={index * 0.15}>
            <EducationCard school={school} />
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>
  );
};
