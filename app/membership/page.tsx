"use client";

import { useState } from "react";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import JourneyStepsSection from "../components/JourneyStepsSection";
import { Check, X, ArrowLeft, ArrowRight } from "lucide-react";

export default function MembershipPage() {
  const [activeIndex, setActiveIndex] = useState(1);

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
      description: "Thorough matchmaking with priority reach",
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

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : plans.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < plans.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="min-h-screen flex flex-col text-[#2C2121] selection:bg-rose-100 selection:text-[#540822]">
      <Header />

      <main className="flex-1">
        <section
          style={{
            background: "linear-gradient(180deg, #FDF5F3 0%, #FBEAE7 55%, #F9E5E2 100%)",
          }}
          className="relative w-full pt-16 lg:pt-24 px-4 sm:px-8 lg:px-14 overflow-hidden"
        >
          <div className="relative z-10 max-w-[1360px] mx-auto">
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
              <p className="font-rancho text-[18px] text-[#e66b8b] uppercase tracking-wider mb-2">
                Your Journey, Made Simple
              </p>
              <h1 className="font-cormorant text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-medium text-[#2C2121] leading-[1.15] mb-4">
                More Than Just Finding a Match. Finding the Right Connection.
              </h1>
              <p className="font-sans text-[#57534e] text-[16px] sm:text-[17px] leading-relaxed max-w-2xl mx-auto">
                Every meaningful relationship begins with trust, understanding and compatibility. The
                Match Mantra brings essential matchmaking features together to help individuals and
                families make informed decisions.
              </p>
            </div>

            {/* 4 Membership Cards Grid — Aligned cleanly without vertical jumping */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6 items-center pt-4">
              {plans.map((plan, index) => {
                const isSelected = activeIndex === index;

                return (
                  <div
                    key={plan.id}
                    onClick={() => setActiveIndex(index)}
                    style={{
                      background: isSelected
                        ? "#FFFFFF"
                        : "#FFC2C633",
                      backdropFilter: isSelected
                        ? "blur(42.63087844848633px)"
                        : "blur(36.34318923950195px)",
                      WebkitBackdropFilter: isSelected
                        ? "blur(42.63087844848633px)"
                        : "blur(36.34318923950195px)",
                      boxShadow: isSelected
                        ? "0px 5.33px 9.59px 0px #FFFFFF1A, 0px -4.26px 4.26px 0px #E87286 inset, -3.93px 0px 3.93px 0px #E87286 inset, 0px 3.93px 3.93px 0px #E87286 inset, 3.93px 0px 3.93px 0px #E87286 inset, 0 0 0 2px #e97390"
                        : "0px 4.54px 8.18px 0px #FFFFFF1A, 0px -3.63px 3.63px 0px #E87286 inset",
                    }}
                    className={`relative rounded-[43.7px] flex flex-col justify-between transition-all duration-300 ease-out cursor-pointer ${isSelected
                      ? "px-7 py-10 xl:scale-[1.04] hover:xl:scale-[1.06] z-20"
                      : "px-6 py-7 hover:scale-[1.02] hover:z-30 opacity-95 hover:opacity-100"
                      }`}
                  >
                    {/* Top Pill Badge */}
                    {plan.badge && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                        <span
                          style={{
                            background: "linear-gradient(180deg, #f58ca6 0%, #e46282 100%)",
                          }}
                          className={`inline-block text-white font-medium rounded-full shadow-[0_4px_10px_rgba(228,98,130,0.35)] tracking-wide transition-all duration-300 ${isSelected ? "text-[13px] px-4.5 py-1.5" : "text-[12px] px-4 py-1 "
                            }`}
                        >
                          {plan.badge}
                        </span>
                      </div>
                    )}

                    <div>
                      {/* Plan Title & Pricing */}
                      <div className={plan.badge ? "pt-2" : ""}>
                        <h2
                          className={`font-semibold tracking-tight mb-2 transition-all duration-300 ${isSelected
                            ? "text-[23px] text-[#e46282]"
                            : "text-[19px] text-[#292524]"
                            }`}
                        >
                          {plan.name}
                        </h2>

                        <div className="flex items-baseline gap-1.5 mb-2.5">
                          <span
                            className={`font-bold tracking-tight text-[#2C2121] leading-none transition-all duration-300 ${isSelected ? "text-[46px] sm:text-[48px]" : "text-[36px] sm:text-[38px]"
                              }`}
                          >
                            {plan.price}
                          </span>
                          <span
                            className={`font-normal text-[#57534e] transition-all duration-300 ${isSelected ? "text-[15px]" : "text-[13.5px]"
                              }`}
                          >
                            {plan.period}
                          </span>
                        </div>

                        <p
                          className={`leading-[1.45] text-[#57534e] min-h-[40px] transition-all duration-300 ${isSelected ? "text-[14.5px]" : "text-[13px]"
                            }`}
                        >
                          {plan.description}
                        </p>
                      </div>

                      {/* Subtle Divider */}
                      <div className="my-5 h-px w-full bg-[#e5e2e0]" />

                      {/* Features List */}
                      <ul className={isSelected ? "space-y-4" : "space-y-3"}>
                        {plan.features.map((feat, fIndex) => (
                          <li
                            key={fIndex}
                            className={`flex items-start gap-3 leading-[1.4] transition-all duration-300 ${isSelected ? "text-[16px] text-[#5B5151]" : "text-[15px] text-[#2C2121]"
                              }`}
                          >
                            {feat.included ? (
                              <span
                                style={{
                                  background:
                                    "linear-gradient(180deg, #f388a2 0%, #df5d7e 100%)",
                                }}
                                className={`rounded-full text-white flex items-center justify-center shrink-0 mt-0.5 shadow-[0_2px_6px_rgba(223,93,126,0.3)] transition-all duration-300 ${isSelected ? "w-[20px] h-[20px]" : "w-[17px] h-[17px]"
                                  }`}
                              >
                                <Check
                                  className={
                                    isSelected
                                      ? "w-3.5 h-3.5 stroke-[2.75]"
                                      : "w-2.5 h-2.5 stroke-[2.75]"
                                  }
                                />
                              </span>
                            ) : (
                              <span
                                className={`flex items-center justify-center shrink-0 mt-0.5 text-[#78716c] transition-all duration-300 ${isSelected ? "w-[20px] h-[20px]" : "w-[17px] h-[17px]"
                                  }`}
                              >
                                <X
                                  className={
                                    isSelected ? "w-4 h-4 stroke-[2]" : "w-3.5 h-3.5 stroke-[2]"
                                  }
                                />
                              </span>
                            )}

                            <span
                              className={
                                feat.included ? "text-[#292524]" : "text-[#78716c]"
                              }
                            >
                              {feat.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action CTA Button */}
                    <div className="mt-8 pt-2">
                      {isSelected ? (
                        <button
                          type="button"
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            background:
                              "linear-gradient(180deg, #9e2a4b 0%, #6b142d 100%)",
                            borderBottom: "2.13px solid #E67C84",
                            boxShadow:
                              "0px 8px 18px rgba(107, 20, 45, 0.28), 0px 0px 4.26px 0px #995A1B inset",
                          }}
                          className="w-full py-3.5 px-5 rounded-full text-[14.5px] font-medium text-white hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
                        >
                          {plan.buttonText}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            background:
                              "linear-gradient(180deg, #f69cb2 0%, #e77591 100%)",
                            borderBottom: "1.82px solid transparent",
                            boxShadow:
                              "0px 6px 14px rgba(231, 117, 145, 0.25), 0px 0px 3.63px 0px #991B1B inset",
                          }}
                          className="w-full py-2.5 px-5 rounded-full text-[13px] font-medium text-white hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
                        >
                          {plan.buttonText}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Carousel Controls & Pagination Dots */}
            <div className="flex items-center justify-between max-w-6xl mx-auto mt-10 pb-4 px-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous plan"
                className="w-11 h-11 rounded-full bg-white/85 hover:bg-white border border-[#ecc4cd] text-[#4a2c35] flex items-center justify-center shadow-xs transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 stroke-[2]" />
              </button>

              <div className="flex items-center gap-2">
                {plans.map((plan, dotIdx) => {
                  const isCurrent = dotIdx === activeIndex;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setActiveIndex(dotIdx)}
                      aria-label={`Select ${plan.name}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${isCurrent
                        ? "w-6 bg-[#6b142d]"
                        : "w-2 bg-[#d8b4bc] hover:bg-[#c596a1]"
                        }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next plan"
                className="w-11 h-11 rounded-full bg-white/85 hover:bg-white border border-[#ecc4cd] text-[#4a2c35] flex items-center justify-center shadow-xs transition-all cursor-pointer"
              >
                <ArrowRight className="w-4 h-4 stroke-[2]" />
              </button>
            </div>
          </div>

          {/* Journey Steps Section */}
          <JourneyStepsSection />
        </section>
      </main>

      <Footer />
    </div>
  );
}