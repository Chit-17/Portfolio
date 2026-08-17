import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { SkillProgress } from "@/components/sections/SkillProgress";
import { Education } from "@/components/sections/Education";
import { WorkExperience } from "@/components/sections/WorkExperience";
import { Projects } from "@/components/sections/Projects";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { BackToTop } from "@/components/common/BackToTop";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[var(--background)] text-[var(--foreground)] selection:bg-[#3ABEF9] selection:text-[#030717]">
      {/* Header & Navigation */}
      <Navbar />

      {/* Main Page Content */}
      <main id="main-content" className="relative z-10">
        <Hero />
        <Skills />
        <SkillProgress />
        <Education />
        <WorkExperience />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Back To Top Floating Trigger */}
      <BackToTop />
    </div>
  );
}
