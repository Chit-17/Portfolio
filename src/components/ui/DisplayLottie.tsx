"use client";

import React, { useState, useSyncExternalStore } from "react";
import Lottie from "lottie-react";

const emptySubscribe = () => () => {};
function useHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export interface DisplayLottieProps {
  animationData: object;
  fallbackImage?: string;
  fallbackAlt?: string;
  className?: string;
  width?: number | string;
  height?: number | string;
}

export const DisplayLottie: React.FC<DisplayLottieProps> = ({
  animationData,
  fallbackImage,
  fallbackAlt = "Animation illustration",
  className,
}) => {
  const isHydrated = useHydrated();
  const [hasError, setHasError] = useState(false);

  if (!isHydrated || hasError || !animationData) {
    if (fallbackImage) {
      return (
        <div className={className}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={fallbackImage}
            alt={fallbackAlt}
            className="h-auto max-h-[400px] w-full object-contain"
          />
        </div>
      );
    }

    return (
      <div className={`flex items-center justify-center p-8 ${className}`}>
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-[#3572EF] border-t-transparent" />
      </div>
    );
  }

  return (
    <div className={className}>
      <Lottie
        animationData={animationData}
        loop={true}
        autoplay={true}
        onError={() => setHasError(true)}
      />
    </div>
  );
};
