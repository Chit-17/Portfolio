import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "glass" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      href,
      external = false,
      icon,
      iconPosition = "left",
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#3ABEF9] focus:ring-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none rounded-xl cursor-pointer";

    const variants = {
      primary:
        "bg-gradient-to-r from-[#3572EF] to-[#050C9C] text-white shadow-lg shadow-[#3572EF]/25 hover:shadow-xl hover:shadow-[#3572EF]/40 hover:-translate-y-0.5",
      secondary:
        "bg-[#3ABEF9] text-[#030717] font-semibold shadow-md shadow-[#3ABEF9]/20 hover:bg-[#A7E6FF] hover:shadow-lg hover:-translate-y-0.5",
      outline:
        "border-2 border-[#3572EF] text-[#3572EF] dark:text-[#3ABEF9] dark:border-[#3ABEF9] hover:bg-[#3572EF]/10 dark:hover:bg-[#3ABEF9]/10",
      glass:
        "glass-panel text-[var(--foreground)] hover:bg-[#3572EF]/15 hover:border-[#3ABEF9]/50 shadow-md",
      ghost: "text-[var(--foreground)] hover:bg-slate-200/50 dark:hover:bg-slate-800/50",
    };

    const sizes = {
      sm: "text-xs px-3 py-1.5 gap-1.5",
      md: "text-sm px-5 py-2.5 gap-2",
      lg: "text-base px-6 py-3 gap-2.5",
    };

    const combinedClassName = cn(baseStyles, variants[variant], sizes[size], className);

    const content = (
      <>
        {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
      </>
    );

    if (href) {
      if (external) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={combinedClassName}
            ref={ref as React.Ref<HTMLAnchorElement>}
          >
            {content}
          </a>
        );
      }

      return (
        <Link href={href} className={combinedClassName} ref={ref as React.Ref<HTMLAnchorElement>}>
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        disabled={disabled}
        className={combinedClassName}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
