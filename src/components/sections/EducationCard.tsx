import React from "react";
import Image from "next/image";
import { GraduationCap, Calendar } from "lucide-react";
import { School } from "@/types/portfolio";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export const EducationCard: React.FC<{ school: School }> = ({ school }) => {
  return (
    <Card className="flex flex-col items-start gap-6 md:flex-row">
      {/* School Logo */}
      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white/80 p-3 shadow-md dark:border-slate-800 dark:bg-slate-900/80">
        <Image
          src={school.logo}
          alt={`${school.schoolName} logo`}
          width={64}
          height={64}
          className="max-h-14 w-auto object-contain"
        />
      </div>

      {/* Details */}
      <div className="flex-1 space-y-3">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
            {school.schoolName}
          </h3>
          <Badge variant="sky" className="self-start sm:self-auto">
            <Calendar className="mr-1 inline h-3.5 w-3.5" />
            {school.duration}
          </Badge>
        </div>

        <div className="flex items-center gap-2 text-sm font-medium text-[#3572EF] sm:text-base dark:text-[#3ABEF9]">
          <GraduationCap className="h-4 w-4 shrink-0" />
          <span>{school.subHeader}</span>
        </div>

        <p className="text-sm leading-relaxed text-[var(--foreground)] opacity-85 sm:text-base">
          {school.desc}
        </p>

        {school.descBullets && school.descBullets.length > 0 && (
          <ul className="list-inside list-disc space-y-1.5 pt-2 text-xs text-[var(--foreground)] opacity-80 sm:text-sm">
            {school.descBullets.map((bullet, idx) => (
              <li key={idx} className="leading-normal">
                {bullet}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
};
