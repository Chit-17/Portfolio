"use client";

import React from "react";
import { motion } from "motion/react";
import {
  FaHtml5,
  FaCss3Alt,
  FaSass,
  FaJs,
  FaReact,
  FaNodeJs,
  FaNpm,
  FaDatabase,
  FaPython,
  FaDocker,
  FaPhp,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaBootstrap,
  FaServer,
} from "react-icons/fa";
import {
  SiMongodb,
  SiTailwindcss,
  SiFirebase,
  SiTypescript,
  SiExpress,
  SiFlask,
  SiVite,
  SiMysql,
} from "react-icons/si";
import { skillsSection } from "@/config/portfolio";
import { SectionWrapper } from "@/components/common/SectionWrapper";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Card } from "@/components/ui/Card";
import { DisplayLottie } from "@/components/ui/DisplayLottie";
import { FadeIn } from "@/components/common/MotionWrapper";

import codingPersonAnimation from "@/assets/lottie/codingPerson.json";

export const Skills: React.FC = () => {
  if (!skillsSection.display) return null;

  const getSkillIcon = (skillName: string) => {
    const name = skillName.toLowerCase();
    if (name.includes("typescript")) return <SiTypescript className="text-[#3178c6]" />;
    if (name.includes("javascript") || name.includes("js"))
      return <FaJs className="text-[#f7df1e]" />;
    if (name.includes("python")) return <FaPython className="text-[#3776ab]" />;
    if (name.includes("php")) return <FaPhp className="text-[#777bb4]" />;
    if (name.includes("java") && !name.includes("javascript"))
      return <FaJava className="text-[#5382a1]" />;
    if (name.includes("html")) return <FaHtml5 className="text-[#e34f26]" />;
    if (name.includes("css")) return <FaCss3Alt className="text-[#1572b6]" />;
    if (name.includes("sass")) return <FaSass className="text-[#cc6699]" />;
    if (name.includes("react")) return <FaReact className="text-[#61dafb]" />;
    if (name.includes("vite")) return <SiVite className="text-[#646cff]" />;
    if (name.includes("express")) return <SiExpress className="text-[#000000] dark:text-white" />;
    if (name.includes("node")) return <FaNodeJs className="text-[#339933]" />;
    if (name.includes("flask")) return <SiFlask className="text-[#000000] dark:text-white" />;
    if (name.includes("bootstrap")) return <FaBootstrap className="text-[#7952b3]" />;
    if (name.includes("tailwind")) return <SiTailwindcss className="text-[#06b6d4]" />;
    if (name.includes("mysql")) return <SiMysql className="text-[#4479a1]" />;
    if (name.includes("mongo")) return <SiMongodb className="text-[#47a248]" />;
    if (name.includes("sql") || name.includes("database"))
      return <FaDatabase className="text-[#336791]" />;
    if (name.includes("github")) return <FaGithub className="text-[#181717] dark:text-white" />;
    if (name.includes("git")) return <FaGitAlt className="text-[#f05032]" />;
    if (name.includes("npm")) return <FaNpm className="text-[#cb3837]" />;
    if (name.includes("firebase")) return <SiFirebase className="text-[#ffca28]" />;
    if (name.includes("docker")) return <FaDocker className="text-[#2496ed]" />;
    if (name.includes("apache") || name.includes("nginx"))
      return <FaServer className="text-[#d22128]" />;

    return <FaReact className="text-[#3572EF]" />;
  };

  return (
    <SectionWrapper id="skills">
      <FadeIn direction="down">
        <SectionHeader title={skillsSection.title} subtitle={skillsSection.subTitle} />
      </FadeIn>

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Lottie Illustration */}
        <div className="order-2 flex justify-center lg:order-1 lg:col-span-6">
          <FadeIn direction="right" delay={0.2} className="relative w-full max-w-md">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <DisplayLottie
                animationData={codingPersonAnimation}
                fallbackImage="/assets/images/developerActivity.svg"
                fallbackAlt="Coding Person Illustration"
                className="h-auto w-full drop-shadow-lg"
              />
            </motion.div>
          </FadeIn>
        </div>

        {/* Right Column: Software Skills Grid & Bullet Points */}
        <div className="order-1 flex flex-col space-y-8 lg:order-2 lg:col-span-6">
          {/* Software Tech Icon Grid with Motion Stagger */}
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-5 sm:gap-4 lg:grid-cols-5">
            {skillsSection.softwareSkills.map((skill, index) => (
              <motion.div
                key={skill.skillName}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                whileHover={{ scale: 1.15, y: -4 }}
                title={skill.skillName}
                className="group glass-card relative flex cursor-pointer flex-col items-center justify-center rounded-2xl p-3 transition-all duration-300 hover:border-[#3ABEF9]"
              >
                <span className="text-3xl transition-transform duration-200 sm:text-4xl">
                  {getSkillIcon(skill.skillName)}
                </span>
                <span className="mt-1.5 w-full truncate text-center text-[11px] font-semibold text-[var(--foreground)] opacity-80 group-hover:opacity-100">
                  {skill.skillName}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Bullet Points List */}
          <FadeIn direction="up" delay={0.3}>
            <Card className="space-y-4 border border-[var(--card-border)] bg-[var(--card-bg)]">
              {skillsSection.skills.map((skillBullet, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-base leading-relaxed text-[var(--foreground)] opacity-90 sm:text-lg">
                    {skillBullet}
                  </span>
                </div>
              ))}
            </Card>
          </FadeIn>
        </div>
      </div>
    </SectionWrapper>
  );
};
