"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { X, Award, Eye } from "lucide-react";
import { AchievementCard as AchievementCardType } from "@/types/portfolio";

interface CertificateModalProps {
  isOpen: boolean;
  card: AchievementCardType | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  card,
  onClose,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!card) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col rounded-2xl border border-slate-700/60 bg-[#090d16] p-4 sm:p-6 shadow-2xl backdrop-blur-xl text-[var(--foreground)]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#3572EF] uppercase dark:text-[#3ABEF9]">
                  <Award className="h-4 w-4 shrink-0" />
                  <span>Certification Details</span>
                </div>
                <h2
                  id="certificate-modal-title"
                  className="text-lg sm:text-xl font-bold text-[var(--foreground)]"
                >
                  {card.title}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--foreground)] opacity-75">
                  Issued by: <span className="font-medium text-slate-200">{card.subtitle}</span>
                </p>
              </div>

              {/* Close Button */}
              <button
                ref={closeButtonRef}
                onClick={onClose}
                aria-label="Close certificate details modal"
                className="group shrink-0 rounded-full p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#3ABEF9]"
              >
                <X className="h-5 w-5 transition-transform duration-200 group-hover:rotate-90" />
              </button>
            </div>

            {/* Modal Image Body */}
            <div className="relative my-4 flex h-[55vh] min-h-[280px] sm:min-h-[420px] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950/70 p-2">
              <Image
                src={card.image}
                alt={card.imageAlt || card.title}
                fill
                unoptimized={card.image.endsWith(".svg")}
                sizes="(max-width: 768px) 100vw, 85vw"
                className="object-contain p-2"
                priority
              />
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <Eye className="h-3.5 w-3.5 text-[#3ABEF9]" />
                <span>Enlarged Certificate View</span>
              </div>
              <button
                onClick={onClose}
                className="rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#3ABEF9]"
              >
                Close View
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
