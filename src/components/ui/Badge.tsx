import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "secondary" | "sky" | "cyan" | "outline";
  size?: "sm" | "md";
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = "sky",
  size = "md",
  className,
  children,
  ...props
}) => {
  const variants = {
    primary: "bg-[#050C9C]/15 text-[#3572EF] dark:text-[#3ABEF9] border border-[#050C9C]/20",
    secondary: "bg-[#3572EF]/15 text-[#3572EF] dark:text-[#3ABEF9] border border-[#3572EF]/20",
    sky: "bg-[#3ABEF9]/15 text-[#050C9C] dark:text-[#3ABEF9] border border-[#3ABEF9]/30",
    cyan: "bg-[#A7E6FF]/20 text-[#050C9C] dark:text-[#A7E6FF] border border-[#A7E6FF]/30",
    outline: "border border-slate-300 dark:border-slate-700 text-[var(--foreground)] opacity-80",
  };

  const sizes = {
    sm: "text-xs px-2.5 py-0.5 rounded-md font-medium",
    md: "text-xs px-3 py-1 rounded-full font-semibold",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 transition-colors",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
