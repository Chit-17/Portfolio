import React from "react";
import Image from "next/image";
import { ExternalLink, Code2, CheckCircle2 } from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const ProjectCard: React.FC<{ project: ProjectItem }> = ({ project }) => {
  return (
    <Card className="group flex h-full flex-col overflow-hidden border border-[var(--card-border)] bg-[var(--card-bg)] p-0 shadow-lg transition-all duration-300 hover:shadow-xl hover:border-blue-500/30">
      {/* Project Thumbnail Image */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-900 sm:h-56">
        <Image
          src={project.image}
          alt={project.projectName}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030717] via-[#030717]/40 to-transparent opacity-90" />
        <h3 className="absolute right-4 bottom-3 left-4 text-xl font-bold text-white drop-shadow-md">
          {project.projectName}
        </h3>
      </div>

      {/* Content & Description */}
      <div className="flex flex-1 flex-col justify-between space-y-4 p-6">
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-[var(--foreground)] opacity-85">
            {project.projectDesc}
          </p>

          {/* Key Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="space-y-2 pt-1 border-t border-slate-200/60 dark:border-slate-800/60">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key Highlights
              </span>
              <ul className="grid grid-cols-1 gap-1.5 text-xs text-[var(--foreground)] opacity-90 sm:grid-cols-2">
                {project.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#3572EF] dark:text-[#3ABEF9]" />
                    <span className="truncate">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technology Badges */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Tech Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="primary"
                    className="bg-[#3572EF]/10 text-xs font-medium text-[#3572EF] dark:bg-[#3ABEF9]/15 dark:text-[#3ABEF9]"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Link Buttons */}
        {project.footerLink && project.footerLink.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 pt-4 dark:border-slate-800/60">
            {project.footerLink.map((link, idx) => {
              const isCode =
                link.name.toLowerCase().includes("code") ||
                link.name.toLowerCase().includes("github") ||
                link.name.toLowerCase().includes("repo");

              return (
                <Button
                  key={idx}
                  href={link.url}
                  external
                  variant={idx === 0 ? "primary" : "outline"}
                  size="sm"
                  icon={
                    isCode ? (
                      <Code2 className="h-3.5 w-3.5" />
                    ) : (
                      <ExternalLink className="h-3.5 w-3.5" />
                    )
                  }
                >
                  {link.name}
                </Button>
              );
            })}
          </div>
        )}
      </div>
    </Card>
  );
};
