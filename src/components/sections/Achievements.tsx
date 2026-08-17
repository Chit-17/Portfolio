"use client";

import React, { useState } from "react";
import { achievementSection } from "@/config/portfolio";
import { AchievementCard as AchievementCardType } from "@/types/portfolio";
import { SectionWrapper } from "@/components/common/SectionWrapper";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FadeIn } from "@/components/common/MotionWrapper";
import { AchievementCard } from "./AchievementCard";
import { CertificateModal } from "./CertificateModal";

export const Achievements: React.FC = () => {
  const [selectedCertificate, setSelectedCertificate] = useState<AchievementCardType | null>(null);

  if (!achievementSection.display || !achievementSection.achievementsCards.length) return null;

  return (
    <SectionWrapper id="achievements">
      <FadeIn direction="down">
        <SectionHeader title={achievementSection.title} subtitle={achievementSection.subtitle} />
      </FadeIn>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {achievementSection.achievementsCards.map((card, index) => (
          <FadeIn key={index} direction="up" delay={index * 0.15}>
            <AchievementCard card={card} onOpenModal={() => setSelectedCertificate(card)} />
          </FadeIn>
        ))}
      </div>

      <CertificateModal
        isOpen={!!selectedCertificate}
        card={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </SectionWrapper>
  );
};

