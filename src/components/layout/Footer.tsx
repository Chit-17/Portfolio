import React from "react";
import { greeting, socialMediaLinks } from "@/config/portfolio";
import { SocialMedia } from "@/components/ui/SocialMedia";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-[var(--card-border)] bg-[var(--background)] py-12 transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
        <div>
          <span className="font-agustina text-2xl text-[#3572EF] dark:text-[#3ABEF9]">
            {greeting.username}
          </span>
          <p className="mt-1 font-sans text-sm text-[var(--foreground)] opacity-70">
            Crafted with Next.js, TypeScript & Tailwind CSS • Inspired by developerFolio
          </p>
        </div>

        <SocialMedia links={socialMediaLinks} size="sm" />

        <div className="text-xs text-[var(--foreground)] opacity-60">
          {`© ${new Date().getFullYear()} ${greeting.username}. All rights reserved.`}
        </div>
      </div>
    </footer>
  );
};
