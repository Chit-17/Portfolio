"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll back to top of page"
      className={cn(
        "glass-card fixed right-8 bottom-8 z-50 rounded-full border border-[#3ABEF9]/40 p-3 text-[#3572EF] shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#3572EF] hover:text-white focus:ring-2 focus:ring-[#3ABEF9] focus:outline-none dark:text-[#3ABEF9] dark:hover:bg-[#3ABEF9] dark:hover:text-[#030717]"
      )}
    >
      <ArrowUp className="h-6 w-6" />
    </button>
  );
};
