"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 120,
    hours: 18,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section style={{ "background": "linear-gradient(1.31deg, rgba(255, 194, 198, 0) 14.61%, rgba(255, 194, 198, 0.110698) 36.53%, rgba(255, 194, 198, 0.21) 98.86%)", backgroundColor: "#F8F3F0" }} className="relative w-full  py-16 sm:py-20 px-6 sm:px-8 lg:px-12 overflow-hidden ">
      {/* Decorative Floral Vine Garlands */}
      <div className="absolute left-0 top-0 w-36 sm:w-56 md:w-80 lg:w-96 pointer-events-none select-none opacity-85">
        <Image
          src="/images/leftleave.webp"
          alt="Decorative floral vine ornament left"
          width={448}
          height={253}
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="absolute right-0 top-0 w-36 sm:w-56 md:w-80 lg:w-96 pointer-events-none select-none opacity-85">
        <Image
          src="/images/rightleave.webp"
          alt="Decorative floral vine ornament right"
          width={448}
          height={253}
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Central Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Rancho Tag */}
        <p className="font-rancho text-[18.33px] text-[#f27490] uppercase tracking-wider mb-2">
          Your Journey Begins Soon
        </p>

        {/* Cormorant Infant Heading */}
        <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-medium text-[#2C2121] leading-tight mb-4">
          Your Journey Begins Soon
        </h2>

        {/* Countdown display */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 text-2xl sm:text-3xl md:text-[36px] font-bold text-[#f27490] font-sans my-4">
          <span>{String(timeLeft.days).padStart(2, "0")}</span>
          <span className="opacity-60">:</span>
          <span>{String(timeLeft.hours).padStart(2, "0")}</span>
          <span className="opacity-60">:</span>
          <span>{String(timeLeft.minutes).padStart(2, "0")}</span>
        </div>

        {/* Descriptive subtitle matching Figma */}
        <p className="text-stone-700 text-sm sm:text-[18px] font-normal">
          Days : Hours : Minutes (illustrative only)
        </p>
      </div>
    </section>
  );
}
