"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

function useHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function getInitialTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "dark";
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export const ThemeToggle: React.FC<{ className?: string }> = ({ className }) => {
  const isHydrated = useHydrated();
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  if (!isHydrated) {
    return (
      <div
        className={cn(
          "h-10 w-10 animate-pulse rounded-full border border-slate-700/50 bg-slate-800/40",
          className
        )}
      />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className={cn(
        "glass-panel relative rounded-full p-2.5 transition-all duration-300 hover:border-[#3ABEF9] hover:bg-[#3572EF]/15 focus:ring-2 focus:ring-[#3ABEF9] focus:outline-none",
        className
      )}
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5 text-[#3ABEF9] transition-transform duration-300 hover:rotate-45" />
      ) : (
        <Moon className="h-5 w-5 text-[#050C9C] transition-transform duration-300 hover:-rotate-12" />
      )}
    </button>
  );
};
