"use client";

import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { contactInfo, socialMediaLinks } from "@/config/portfolio";
import { SectionWrapper } from "@/components/common/SectionWrapper";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Card } from "@/components/ui/Card";
import { SocialMedia } from "@/components/ui/SocialMedia";
import { DisplayLottie } from "@/components/ui/DisplayLottie";
import { FadeIn } from "@/components/common/MotionWrapper";

import emailAnimation from "@/assets/lottie/email.json";

export const Contact: React.FC = () => {
  return (
    <SectionWrapper id="contact" className="pb-24">
      <FadeIn direction="down">
        <SectionHeader title={contactInfo.title} subtitle={contactInfo.subtitle} />
      </FadeIn>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Contact Animation */}
        <div className="flex justify-center lg:col-span-5">
          <FadeIn direction="right" delay={0.2} className="relative w-full max-w-sm">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <DisplayLottie
                animationData={emailAnimation}
                fallbackImage="/assets/images/contactMail.webp"
                fallbackAlt="Contact Email Illustration"
                className="h-auto w-full drop-shadow-lg"
              />
            </motion.div>
          </FadeIn>
        </div>

        {/* Right Column: Contact Cards & Info */}
        <div className="space-y-6 lg:col-span-7">
          <FadeIn direction="left" delay={0.3}>
            <Card className="space-y-6 border border-[var(--card-border)] bg-[var(--card-bg)]">
              <p className="font-sans text-base leading-relaxed text-[var(--foreground)] opacity-90 sm:text-lg">
                Have a question, a project idea, or a full-stack opportunity? Feel free to reach out
                directly via email or phone.
              </p>

              <div className="space-y-4 pt-2">
                {contactInfo.email_address && (
                  <a
                    href={`mailto:${contactInfo.email_address}`}
                    className="group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-[#3572EF]/10 focus:ring-2 focus:ring-[#3ABEF9] focus:outline-none"
                  >
                    <div className="rounded-full bg-[#3572EF]/15 p-3 text-[#3572EF] transition-transform group-hover:scale-110 dark:text-[#3ABEF9]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold tracking-wider text-[var(--foreground)] uppercase opacity-60">
                        Email Address
                      </span>
                      <span className="text-base font-semibold text-[var(--foreground)] group-hover:text-[#3572EF] dark:group-hover:text-[#3ABEF9]">
                        {contactInfo.email_address}
                      </span>
                    </div>
                  </a>
                )}

                {contactInfo.number && (
                  <a
                    href={`tel:${contactInfo.number}`}
                    className="group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-[#3572EF]/10 focus:ring-2 focus:ring-[#3ABEF9] focus:outline-none"
                  >
                    <div className="rounded-full bg-[#3572EF]/15 p-3 text-[#3572EF] transition-transform group-hover:scale-110 dark:text-[#3ABEF9]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold tracking-wider text-[var(--foreground)] uppercase opacity-60">
                        Phone Number
                      </span>
                      <span className="text-base font-semibold text-[var(--foreground)] group-hover:text-[#3572EF] dark:group-hover:text-[#3ABEF9]">
                        {contactInfo.number}
                      </span>
                    </div>
                  </a>
                )}

                {contactInfo.location && (
                  <div className="flex items-center gap-4 rounded-xl p-3">
                    <div className="rounded-full bg-[#3572EF]/15 p-3 text-[#3572EF] dark:text-[#3ABEF9]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold tracking-wider text-[var(--foreground)] uppercase opacity-60">
                        Location
                      </span>
                      <span className="text-base font-semibold text-[var(--foreground)]">
                        {contactInfo.location}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-200 pt-4 dark:border-slate-800/80">
                <span className="mb-3 block text-xs font-bold tracking-wider text-[var(--foreground)] uppercase opacity-60">
                  Connect on Social Media
                </span>
                <SocialMedia links={socialMediaLinks} size="md" />
              </div>
            </Card>
          </FadeIn>
        </div>
      </div>
    </SectionWrapper>
  );
};
