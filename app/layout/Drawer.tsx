"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, ArrowRight } from "lucide-react";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Drawer({ isOpen, onClose }: DrawerProps) {
  const pathname = usePathname();

  // Handle escape key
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

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about-us" },
    { label: "Success Stories", href: "/success-stories" },
    { label: "Video Stories", href: "/video-stories" },
    { label: "Detailed Story", href: "/detailed-success-stories" },
    { label: "Membership Plans", href: "/membership" },
    { label: "FAQs", href: "/#faq" },
    { label: "Contact Us", href: "#footer" },
  ];

  return (
    <div
      className={`fixed inset-0 z-50 transition-visibility duration-300 ${isOpen ? "pointer-events-auto visible" : "pointer-events-none invisible"
        }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300 ease-in-out ${isOpen ? "opacity-100" : "opacity-0"
          }`}
        onClick={onClose}
        aria-label="Close navigation overlay"
      />

      {/* Drawer panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
        tabIndex={-1}
        className={`fixed inset-y-0 right-0 z-10 w-full max-w-sm bg-white shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Header */}
        <div>
          <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
            <Link href="/" onClick={onClose} className="block">
              <Image
                src="/images/logo.png"
                alt="The Match Mantra Logo"
                width={170}
                height={52}
                className="h-10 w-auto object-contain"
                priority
              />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="p-2 -mr-2 rounded-full text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#540822]"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="px-6 py-6 space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={onClose}
                  className={`flex items-center justify-between px-3 py-3 text-lg font-medium rounded-lg transition-colors ${isActive
                    ? "text-[#540822] bg-[#fff0f3] font-semibold"
                    : "text-stone-800 hover:text-[#540822] hover:bg-[#fff5f7]"
                    }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-stone-400" />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-stone-100 bg-stone-50/70 space-y-3">
          <Link
            href="/membership"
            onClick={onClose}
            className="w-full text-center py-3 text-[#540822] font-semibold hover:bg-rose-50 rounded-full border border-[#540822] transition-colors block"
          >
            Register for FREE
          </Link>
          <Link
            href="/#hero"
            onClick={onClose}
            className="w-full text-center py-3 bg-[#540822] text-white font-medium rounded-full hover:bg-[#3f0519] transition-colors shadow-md block"
          >
            Log In
          </Link>
          <p className="text-center text-xs text-stone-400 pt-2 font-cormorant text-sm">
            Hum Rishte Nahi Dil Jodte Hai
          </p>
        </div>
      </div>
    </div>
  );
}
