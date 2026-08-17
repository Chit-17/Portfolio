"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { splashScreen, greeting } from "@/config/portfolio";
import { DisplayLottie } from "@/components/ui/DisplayLottie";
import splashAnimation from "@/assets/lottie/splashAnimation.json";

export const SplashScreen: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(() => splashScreen.enabled);

  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      setLoading(false);
    }, splashScreen.duration || 2000);

    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="splash-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030717] text-white"
          >
            <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
              <DisplayLottie
                animationData={splashAnimation}
                fallbackAlt="Splash animation"
                className="h-full w-full"
              />
            </div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-agustina mt-4 text-3xl text-[#3ABEF9] sm:text-4xl"
            >
              {greeting.username}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </>
  );
};
