"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First question open by default

  const faqs = [
    {
      question: "How do I register on The Match Mantra?",
      answer:
        "You can register for free by providing your basic details, WhatsApp number, religion and community information. Once registered, you can proceed with profile creation and verification.",
    },
    {
      question: "Is registration free?",
      answer:
        "Yes, basic registration on The Match Mantra is completely free. You can create your profile, browse verified matches, and explore compatibility features without any initial cost.",
    },
    {
      question: "How are profiles verified?",
      answer:
        "Profiles undergo multi-step verification including OTP verification of registered WhatsApp numbers, Aadhaar identity validation, and optional selfie-based face verification for highest trust.",
    },
    {
      question: "Can parents create a profile for their children?",
      answer:
        "Yes, parents and guardians can easily register and manage profiles on behalf of their son or daughter, with clear indicators showing who manages the profile for family transparency.",
    },
    {
      question: "Is Kundali matching available?",
      answer:
        "Yes, we offer comprehensive traditional Guna Milan and Vedic horoscope matching based on date, time, and location of birth to assist families in finding astrologically compatible matches.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-20 lg:py-28 px-6 sm:px-12 lg:px-[92px] bg-[#F9EAE8] scroll-mt-20">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading */}
          <div className="lg:col-span-5 space-y-4">
            <p className="font-rancho text-[18.33px] text-[#f27490] uppercase tracking-wider mb-2">
              Here To Help
            </p>
            <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-medium text-[#2C2121] leading-tight max-w-md">
              Everything you need to know before you begin
            </h2>
            <p className="font-sans text-[#505050] text-[16px] sm:text-[18px] leading-relaxed pt-2">
              Have questions about getting started, verification, or how matchmaking works on The
              Match Mantra? Find quick answers right here.
            </p>
          </div>

          {/* Right Column: Accordion list */}
          <div className="lg:col-span-7 space-y-4 divide-y divide-rose-200/50">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={index} className={index > 0 ? "pt-5" : ""}>
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-center justify-between text-left py-2 group focus:outline-hidden"
                    aria-expanded={isOpen}
                  >
                    <span className="font-cormorant text-[22px] sm:text-[24px] font-semibold text-[#2C2121] group-hover:text-[#540822] transition-colors pr-4">
                      {faq.question}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-transparent cursor-pointer text-stone-700 group-hover:bg-[#540822] group-hover:text-white flex items-center justify-center shrink-0 shadow-xs transition-colors">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100 mt-3" : "max-h-0 opacity-0"
                      }`}
                  >
                    <p className="font-sans text-[#505050] text-[15px] sm:text-[16px] leading-relaxed pb-4 pr-8">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
