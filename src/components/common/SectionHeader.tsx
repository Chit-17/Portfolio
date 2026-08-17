import React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  align = "center",
  className,
}) => {
  const alignments = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <div className={cn("mb-12 flex flex-col sm:mb-16", alignments[align], className)}>
      <h2 className="mb-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
        <span className="text-gradient">{title}</span>
      </h2>
      {subtitle && (
        <p className="font-montserrat max-w-2xl text-base text-xs font-semibold tracking-wider text-[#3572EF] text-[var(--foreground)] uppercase opacity-80 sm:text-lg dark:text-[#3ABEF9]">
          {subtitle}
        </p>
      )}
      <div className="mt-4 h-1.5 w-20 rounded-full bg-gradient-to-r from-[#3572EF] via-[#3ABEF9] to-[#A7E6FF]" />
    </div>
  );
};
