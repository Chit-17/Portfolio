import React from "react";
import Image from "next/image";
import { Award, Maximize2 } from "lucide-react";
import { AchievementCard as AchievementCardType } from "@/types/portfolio";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

interface AchievementCardProps {
  card: AchievementCardType;
  onOpenModal: () => void;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({ card, onOpenModal }) => {
  return (
    <Card className="group flex h-full flex-col justify-between space-y-4">
      <div className="space-y-4">
        {/* Certificate Image Thumbnail with Interactive Zoom Trigger */}
        <div
          onClick={onOpenModal}
          className="relative h-44 w-full cursor-pointer overflow-hidden rounded-xl border border-slate-700/40 bg-slate-900 group/img"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenModal();
            }
          }}
          aria-label={`View enlarged certificate for ${card.title}`}
        >
          <Image
            src={card.image}
            alt={card.imageAlt || card.title}
            fill
            unoptimized={card.image.endsWith(".svg")}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover/img:scale-105"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/40 opacity-0 transition-opacity duration-300 group-hover/img:opacity-100 backdrop-blur-[2px]">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-[#3ABEF9] border border-[#3ABEF9]/40 shadow-lg">
              <Maximize2 className="h-3.5 w-3.5" />
              View Certificate
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#3572EF] uppercase dark:text-[#3ABEF9]">
            <Award className="h-4 w-4 shrink-0" />
            <span>Certification</span>
          </div>
          <h3 className="line-clamp-2 text-lg font-bold text-[var(--foreground)]">{card.title}</h3>
          <p className="text-xs text-[var(--foreground)] opacity-75">{card.subtitle}</p>
        </div>
      </div>

      {/* Certificate Action Trigger */}
      <div className="border-t border-slate-200 pt-3 dark:border-slate-800/60">
        <Button
          onClick={onOpenModal}
          variant="outline"
          size="sm"
          className="w-full"
          icon={<Maximize2 className="h-3.5 w-3.5" />}
        >
          Certification Details
        </Button>
      </div>
    </Card>
  );
};

