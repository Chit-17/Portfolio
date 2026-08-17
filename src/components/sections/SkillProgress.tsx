"use client";

import React from "react";
import { motion } from "motion/react";
import { techStack } from "@/config/portfolio";
import { SectionWrapper } from "@/components/common/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/common/MotionWrapper";

export const SkillProgress: React.FC = () => {
  if (!techStack.viewSkillBars || !techStack.experience.length) return null;

  return (
    <SectionWrapper id="proficiency" className="py-12">
      <div className="mx-auto max-w-4xl">
        <FadeIn direction="down">
          <h3 className="mb-8 text-center text-2xl font-bold tracking-tight sm:text-3xl">
            <span className="text-gradient">Proficiency Stacks</span>
          </h3>
        </FadeIn>

        <FadeIn direction="up" delay={0.2}>
          <Card className="space-y-6">
            {techStack.experience.map((item, idx) => (
              <div key={item.Stack} className="space-y-2">
                <div className="flex items-center justify-between text-sm font-semibold text-[var(--foreground)]">
                  <span>{item.Stack}</span>
                  <span className="text-[#3572EF] dark:text-[#3ABEF9]">
                    {item.progressPercentage}
                  </span>
                </div>
                <div
                  className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                  role="progressbar"
                  aria-valuenow={parseInt(item.progressPercentage)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${item.Stack} proficiency`}
                >
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: item.progressPercentage }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.2,
                      delay: 0.2 + idx * 0.15,
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-[#050C9C] via-[#3572EF] to-[#3ABEF9]"
                  />
                </div>
              </div>
            ))}
          </Card>
        </FadeIn>
      </div>
    </SectionWrapper>
  );
};
