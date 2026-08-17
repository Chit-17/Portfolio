import React from "react";
import Image from "next/image";
import { Briefcase, Calendar } from "lucide-react";
import { WorkExperienceItem } from "@/types/portfolio";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export const ExperienceCard: React.FC<{ experience: WorkExperienceItem }> = ({ experience }) => {
  return (
    <Card className="flex flex-col items-start gap-6 sm:flex-row">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white/80 p-3 shadow-md dark:border-slate-800 dark:bg-slate-900/80">
        {experience.companylogo ? (
          <Image
            src={experience.companylogo}
            alt={`${experience.company} logo`}
            width={48}
            height={48}
            className="max-h-12 w-auto object-contain"
          />
        ) : (
          <Briefcase className="h-8 w-8 text-[#3572EF] dark:text-[#3ABEF9]" />
        )}
      </div>

      <div className="flex-1 space-y-3">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <h3 className="text-xl font-bold text-[var(--foreground)]">{experience.role}</h3>
          <Badge variant="primary" className="self-start sm:self-auto">
            <Calendar className="mr-1 inline h-3.5 w-3.5" />
            {experience.date}
          </Badge>
        </div>

        <div className="flex items-center gap-2 text-sm font-medium text-[#3572EF] dark:text-[#3ABEF9]">
          <Briefcase className="h-4 w-4" />
          <span>{experience.company}</span>
        </div>

        <p className="text-sm leading-relaxed text-[var(--foreground)] opacity-85">
          {experience.desc}
        </p>

        {experience.descBullets && (
          <ul className="list-inside list-disc space-y-1.5 pt-2 text-xs text-[var(--foreground)] opacity-80 sm:text-sm">
            {experience.descBullets.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
};
