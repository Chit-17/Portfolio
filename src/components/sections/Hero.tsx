"use client";

import React from "react";
import { Mail, FileText } from "lucide-react";
import { motion } from "motion/react";
import { greeting, socialMediaLinks } from "@/config/portfolio";
import { SectionWrapper } from "@/components/common/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { SocialMedia } from "@/components/ui/SocialMedia";
import { DisplayLottie } from "@/components/ui/DisplayLottie";
import { FadeIn } from "@/components/common/MotionWrapper";

import landingPersonAnimation from "@/assets/lottie/landingPerson.json";

export const Hero: React.FC = () => {
  if (!greeting.displayGreeting) return null;

  return (
    <SectionWrapper id="greeting" className="pt-28 pb-16 sm:pt-36">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Greeting Text & CTAs */}
        <div className="flex flex-col items-start space-y-6 text-left lg:col-span-7">
          <FadeIn direction="down" delay={0.1}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3572EF]/30 bg-[#3572EF]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#3572EF] uppercase dark:text-[#3ABEF9]">
              <span>👋 Welcome to my portfolio</span>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.2}>
            <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-[var(--foreground)] sm:text-6xl lg:text-7xl">
              {greeting.title}
            </h1>
          </FadeIn>

          <FadeIn direction="right" delay={0.3}>
            <p className="max-w-2xl font-sans text-lg leading-relaxed text-[var(--foreground)] opacity-85 sm:text-xl">
              {greeting.subTitle}
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.4}>
            <SocialMedia links={socialMediaLinks} size="lg" className="pt-2" />
          </FadeIn>

          {/* Action Buttons */}
          <FadeIn direction="up" delay={0.5}>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button
                href="#contact"
                variant="primary"
                size="lg"
                icon={<Mail className="h-5 w-5" />}
              >
                Contact Me
              </Button>
              {greeting.resumeLink && (
                <Button
                  href={greeting.resumeLink}
                  external
                  variant="outline"
                  size="lg"
                  icon={<FileText className="h-5 w-5" />}
                >
                  See My Resume
                </Button>
              )}
            </div>
          </FadeIn>
        </div>

        {/* Right Column: Lottie Illustration with Motion Floating */}
        <div className="flex items-center justify-center lg:col-span-5">
          <FadeIn direction="left" delay={0.3} className="relative w-full max-w-lg">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-auto w-full"
            >
              <div className="absolute -inset-4 -z-10 rounded-full bg-gradient-to-r from-[#3572EF]/20 via-[#3ABEF9]/20 to-[#A7E6FF]/20 opacity-70 blur-2xl" />
              <DisplayLottie
                animationData={landingPersonAnimation}
                fallbackImage="/assets/images/manOnTable.svg"
                fallbackAlt="Developer Illustration"
                className="h-auto w-full drop-shadow-xl"
              />
            </motion.div>
          </FadeIn>
        </div>
      </div>
    </SectionWrapper>
  );
};
