import React from "react";
import { cn } from "@/lib/utils";

export interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({
  id,
  className,
  containerClassName,
  children,
  ...props
}) => {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden py-16 transition-colors duration-300 sm:py-24",
        className
      )}
      {...props}
    >
      <div
        className={cn("relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", containerClassName)}
      >
        {children}
      </div>
    </section>
  );
};
