"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import Drawer from "./Drawer";

const NAV_ITEMS = [
  { label: "About us", href: "/about-us", matchPaths: ["/about-us"] },
  {
    label: "Success Stories",
    href: "/success-stories",
    matchPaths: [
      "/success-stories",
      "/video-stories",
      "/detailed-success-stories",
    ],
  },
  {
    label: "Membership Plans",
    href: "/membership",
    matchPaths: ["/membership"],
  },
];

export default function Header() {
  const pathname = usePathname();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isNavItemActive = (matchPaths: string[]) =>
    Boolean(
      pathname &&
        matchPaths.some(
          (path) => pathname === path || pathname.startsWith(`${path}/`)
        )
    );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 px-4 sm:px-8 lg:px-12 xl:px-[92px] ${isScrolled
          ? "bg-[#F8F3F0] backdrop-blur-md shadow-xs py-1 "
          : "bg-[#F8F3F0] py-2"
          }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4 h-[64px] sm:h-[74px] lg:h-[82px]">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/images/logo1.png"
              alt="The Match Mantra Logo"
              width={240}
              height={100}
              className="h-[52px] sm:h-[64px] lg:h-[82px] w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-10"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item.matchPaths);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-[16px] xl:text-[18px] transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#AB1F44] font-semibold"
                      : "text-[#171717] hover:text-[#540822] font-normal"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions & Mobile/Tablet Menu */}
          <div className="flex items-center gap-3 sm:gap-5 xl:gap-6 shrink-0">
            {/* Tablet & Desktop Action Buttons */}
            <div className="hidden sm:flex items-center gap-4 xl:gap-6">
              <Link
                href="/membership"
                className="text-[#750e30] hover:text-[#540822] text-[14px] lg:text-[15px] xl:text-[16px] font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                Register for FREE
              </Link>
              <Link
                href="/#hero"
                className="bg-[#540822] hover:bg-[#3f0519] text-white text-[14px] lg:text-[16px] xl:text-[18px] font-medium px-5 lg:px-6 xl:px-8 py-2 lg:py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer inline-block whitespace-nowrap"
              >
                Log In
              </Link>
            </div>

            {/* Mobile-only Register Button */}
            <Link
              href="/membership"
              className="sm:hidden text-xs font-medium text-[#540822] border border-[#540822] px-3 py-1.5 rounded-full whitespace-nowrap"
            >
              Register
            </Link>

            {/* Mobile & Tablet Menu Button */}
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="lg:hidden p-2 -mr-1 rounded-lg text-stone-700 hover:text-[#540822] hover:bg-rose-50 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#540822]"
              aria-label="Open mobile navigation menu"
              aria-expanded={isDrawerOpen}
            >
              <Menu className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Drawer */}
      <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
}
