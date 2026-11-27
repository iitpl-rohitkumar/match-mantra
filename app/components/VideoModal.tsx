"use client";

import { useEffect, useCallback } from "react";
import { X, Play } from "lucide-react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
}

export default function VideoModal({ isOpen, onClose, title, subtitle }: VideoModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Content */}
      <div className="relative z-10 w-full max-w-4xl bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-stone-950/60 text-white">
          <div>
            <h3 className="font-cormorant text-2xl font-semibold text-white">{title}</h3>
            {subtitle && <p className="text-sm text-stone-400 mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-stone-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#540822]"
            aria-label="Close video player"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Video Player Canvas */}
        <div className="relative aspect-[16/9] w-full bg-black flex items-center justify-center">
          <div className="text-center p-8">
            <div className="w-20 h-20 rounded-full bg-white/15 border-2 border-white/30 flex items-center justify-center mx-auto mb-4 text-white shadow-xl animate-pulse">
              <Play className="w-9 h-9 fill-white ml-1 text-white" />
            </div>
            <p className="font-cormorant text-2xl text-white font-medium mb-1">{title}</p>
            <p className="text-sm text-stone-300 max-w-md mx-auto">
              Real Matrimonial Journey recorded exclusively on The Match Mantra.
            </p>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="px-6 py-3 bg-stone-950 flex items-center justify-between text-xs text-stone-400">
          <span>The Match Mantra Verified Couple Story</span>
          <button
            type="button"
            onClick={onClose}
            className="text-stone-300 hover:text-white px-3 py-1 rounded-md bg-white/10 hover:bg-white/20 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
