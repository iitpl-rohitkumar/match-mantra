"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Check, X, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export default function PlansSection() {
  const [activeIndex, setActiveIndex] = useState(1); // Default to Most Popular
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const plans = [
    {
      id: "free",
      name: "Free",
      badge: null,
      price: "₹0",
      period: "/month",
      description: "Explore verified profiles & check compatibility",
      features: [
        { text: "Browse verified profiles (1–3 photos & short bio)", included: true },
        { text: "Unlimited Kundali / Guna matching", included: true },
        { text: "Save profiles to Favourites", included: true },
        { text: "View phone numbers & full addresses", included: false },
        { text: "Download & share profile PDFs on WhatsApp", included: false },
        { text: "Sunday curated profile recommendations", included: false },
      ],
      buttonText: "Get Register for free",
    },
    {
      id: "popular",
      name: "Most Popular",
      badge: "3 Months",
      price: "₹490",
      period: "/month",
      description: "Ideal for starting your serious partner search",
      features: [
        { text: "View complete profiles & all photos", included: true },
        { text: "Unlock up to 30 contact details & addresses", included: true },
        { text: "Instant Kundali score with every contact unlock", included: true },
        { text: "Download & share watermarked profile PDFs on WhatsApp", included: true },
        { text: "Weekly Sunday profile recommendations on WhatsApp", included: true },
        { text: "Instant new-profile alerts & top-up credit access", included: true },
      ],
      buttonText: "Get Started",
    },
    {
      id: "value",
      name: "Best Value",
      badge: "6 Months",
      price: "₹490",
      period: "/month",
      description: "Extended time to connect with the right family",
      features: [
        { text: "View complete profiles & all photos", included: true },
        { text: "Unlock up to 75 contact details & addresses", included: true },
        { text: "Instant Kundali score with every contact unlock", included: true },
        { text: "Download & share watermarked profile PDFs on WhatsApp", included: true },
        { text: "Weekly Sunday profile recommendations on WhatsApp", included: true },
        { text: "Instant new-profile alerts & top-up credit access", included: true },
      ],
      buttonText: "Get Started",
    },
    {
      id: "extended",
      name: "9 Months",
      badge: "9 Months",
      price: "₹490",
      period: "/month",
      description: "Thorough matchmaking with extended reach",
      features: [
        { text: "View complete profiles & all photos", included: true },
        { text: "Unlock up to 120 contact details & addresses", included: true },
        { text: "Instant Kundali score with every contact unlock", included: true },
        { text: "Download & share watermarked profile PDFs on WhatsApp", included: true },
        { text: "Weekly Sunday profile recommendations on WhatsApp", included: true },
        { text: "Instant new-profile alerts & top-up credit access", included: true },
      ],
      buttonText: "Get Started",
    },
  ];

  const scrollToCard = (index: number) => {
    setActiveIndex(index);
    const container = scrollContainerRef.current;
    if (!container) return;
    const card = container.children[index] as HTMLElement | undefined;
    if (card) {
      const containerCenter = container.offsetWidth / 2;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      container.scrollTo({
        left: cardCenter - containerCenter,
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => {
    const nextIdx = activeIndex > 0 ? activeIndex - 1 : plans.length - 1;
    scrollToCard(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = activeIndex < plans.length - 1 ? activeIndex + 1 : 0;
    scrollToCard(nextIdx);
  };

  return (
    <section
      id="plans"
      className="relative w-full bg-[#4A0D1D] py-16 sm:py-20 lg:py-[88px] text-white overflow-hidden scroll-mt-20"
    >
      {/* Decorative Floral Rose Elements */}
      <div className="absolute left-0 top-0 w-28 sm:w-44 md:w-56 lg:w-[250px] pointer-events-none select-none z-0">
        <Image
          src="/images/leftflower1.webp"
          alt="Pink rose bouquet decoration left"
          width={309}
          height={463}
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="absolute right-0 top-0 w-28 sm:w-44 md:w-56 lg:w-[250px] pointer-events-none select-none z-0">
        <Image
          src="/images/rightflower.webp"
          alt="Pink rose bouquet decoration right"
          width={309}
          height={463}
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-[740px] mx-auto px-5 sm:px-8 mb-12 lg:mb-14">
          <h2 className="font-cormorant text-[32px] sm:text-[42px] lg:text-[52px] font-medium text-white leading-[1.15] tracking-[-0.01em] mb-4">
            More Than Just Finding a Match.
            <br className="hidden sm:block" /> Finding the Right Connection.
          </h2>
          <p className="text-[#E8CFD6] text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.6] max-w-[650px] mx-auto">
            Every meaningful relationship begins with trust, understanding and compatibility. The
            Match Mantra brings essential matchmaking features together to help individuals and
            families make informed decisions.
          </p>
          <div className="mt-7">
            <a
              href="#plans-grid"
              className="bg-[#F6C8D2] hover:bg-[#f2b5c3] text-[#4A0D1D] px-6 py-2.5 rounded-full text-[14px] sm:text-[15px] font-medium inline-flex items-center gap-1.5 transition-all duration-200 shadow-sm hover:shadow-md group"
            >
              <span>Explore Membership Plans</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Pricing Cards Carousel */}
        <div
          id="plans-grid"
          ref={scrollContainerRef}
          className="flex items-center gap-5 sm:gap-6 lg:gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth px-6 sm:px-12 lg:pl-[92px] lg:pr-12 pt-6 pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {plans.map((plan, index) => {
            const isSelected = index === activeIndex;

            return (
              <div
                key={plan.id}
                onClick={() => scrollToCard(index)}
                className={`relative shrink-0 snap-center flex flex-col justify-between transition-all duration-300 hover:scale-[1.03] cursor-pointer ${isSelected
                    ? "w-[300px] sm:w-[340px] lg:w-[368px] min-h-[580px] sm:min-h-[610px] rounded-[28px] bg-white text-[#231F20] border-[3px] border-[#F29CB0] shadow-[0_0_28px_rgba(242,156,176,0.32)] p-6 sm:p-7 lg:px-8 lg:py-8 z-20"
                    : "w-[285px] sm:w-[310px] lg:w-[325px] min-h-[520px] sm:min-h-[545px] rounded-[24px] bg-gradient-to-b from-[#783446]/80 to-[#591A2B]/85 text-white border border-[#B97285]/60 shadow-[inset_0_-12px_24px_rgba(242,156,176,0.08)] backdrop-blur-xs p-6 sm:p-7 hover:border-[#E293A7]/80 z-10"
                  }`}
              >
                {/* Top Pill Badge */}
                {plan.badge && (
                  <div className="absolute -top-[15px] left-1/2 -translate-x-1/2">
                    <span className="inline-block whitespace-nowrap bg-gradient-to-b from-[#F4A3B6] to-[#DE708B] text-white text-[12px] sm:text-[13px] font-medium px-5 py-1 rounded-full shadow-md">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Plan Name & Price */}
                  <div className="pb-5">
                    <h3
                      className={`font-semibold mb-2 ${isSelected
                          ? "text-[22px] sm:text-[24px] text-[#D77389]"
                          : "text-[18px] sm:text-[20px] text-white"
                        }`}
                    >
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`font-bold tracking-tight font-sans ${isSelected
                            ? "text-[42px] sm:text-[48px] text-[#1A1A1A] leading-none"
                            : "text-[34px] sm:text-[38px] text-white leading-none"
                          }`}
                      >
                        {plan.price}
                      </span>
                      <span
                        className={`text-[14px] sm:text-[15px] font-medium ${isSelected ? "text-[#333333]" : "text-white/85"
                          }`}
                      >
                        {plan.period}
                      </span>
                    </div>
                    <p
                      className={`text-[13px] sm:text-[14px] mt-3 leading-[1.45] ${isSelected ? "text-[#4D4D4D]" : "text-white/85"
                        }`}
                    >
                      {plan.description}
                    </p>
                  </div>

                  {/* Feature Checklist */}
                  <ul
                    className={`space-y-3.5 pt-5 border-t ${isSelected ? "border-[#E6D6DA]" : "border-white/25"
                      }`}
                  >
                    {plan.features.map((feat, fIndex) => (
                      <li
                        key={fIndex}
                        className="flex items-start gap-3 text-[13px] sm:text-[14px] leading-[1.4]"
                      >
                        {feat.included ? (
                          <span
                            className={`w-[20px] h-[20px] rounded-full flex items-center justify-center shrink-0 mt-0.5 ${isSelected
                                ? "bg-[#E68299] text-white"
                                : "bg-[#D97D92] text-white"
                              }`}
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        ) : (
                          <span className="w-[20px] h-[20px] rounded-full bg-[#A25669] text-white/90 flex items-center justify-center shrink-0 mt-0.5">
                            <X className="w-3 h-3 stroke-[2.5]" />
                          </span>
                        )}
                        <span
                          className={
                            isSelected ? "text-[#3A3A3A]" : "text-white/90"
                          }
                        >
                          {feat.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card CTA Button */}
                <div className="mt-7 pt-2 flex justify-center">
                  <button
                    type="button"
                    className={`w-[82%] py-2.5 sm:py-3 rounded-full text-[14px] sm:text-[15px] font-medium text-white transition-all duration-200 cursor-pointer ${isSelected
                        ? "bg-gradient-to-b from-[#EEA2B4] via-[#B93A5B] to-[#871633] shadow-[0_6px_16px_rgba(135,22,51,0.35)] hover:brightness-110"
                        : "bg-gradient-to-b from-[#F4B0C0] to-[#CE6882] shadow-[0_4px_12px_rgba(0,0,0,0.2)] hover:brightness-105"
                      }`}
                  >
                    {plan.buttonText}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Bottom Controls */}
        <div className="flex items-center justify-between max-w-[1256px] mx-auto px-6 sm:px-12 lg:px-[92px] mt-4">
          <button
            type="button"
            onClick={handlePrev}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/50 bg-transparent hover:bg-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
            aria-label="Previous plan"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <div className="flex items-center gap-2">
            {plans.map((plan, dotIdx) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => scrollToCard(dotIdx)}
                aria-label={`Select ${plan.name} plan`}
                className={`h-[5px] rounded-full transition-all duration-300 cursor-pointer ${dotIdx === activeIndex
                    ? "w-6 bg-white"
                    : "w-4 bg-[#7B3B4C] hover:bg-[#9C5266]"
                  }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/50 bg-transparent hover:bg-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
            aria-label="Next plan"
          >
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}