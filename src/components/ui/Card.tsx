import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  glass?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ hoverEffect = true, glass = true, padding = "md", className, children, ...props }, ref) => {
    const paddings = {
      none: "p-0",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden rounded-2xl transition-all duration-300",
          glass
            ? "glass-card"
            : "border border-slate-200 bg-white shadow-md dark:border-slate-800 dark:bg-[#0b1536]",
          hoverEffect &&
            "hover:-translate-y-1.5 hover:border-[#3ABEF9]/40 hover:shadow-xl hover:shadow-[#3572EF]/15",
          paddings[padding],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";
