import Image from "next/image";
import Link from "next/link";
import { UserPlus, ShieldCheck, UserCheck, Heart } from "lucide-react";

export default function JourneyStepsSection() {
  const steps = [
    {
      step: "Step 01 – Register",
      description:
        "Create your free account with a few basic details and tell us who you're looking for.",
      icon: UserPlus,
      link: "/membership",
    },
    {
      step: "Step 02 – Verify",
      description:
        "Verify your WhatsApp number and Aadhaar to establish a genuine and trustworthy profile.",
      icon: ShieldCheck,
      link: "/membership",
    },
    {
      step: "Step 03 – Create Your Profile",
      description:
        "Share your personal details, education, profession, family background and preferences to help others understand you better.",
      icon: UserCheck,
      link: "/membership",
    },
    {
      step: "Step 04 – Find Your Match",
      description:
        "Explore recommended matches with high compatibility scores, connect with genuine profiles and take the first step towards a lifelong journey.",
      icon: Heart,
      link: "/membership",
    },
  ];

  return (
    <section
      id="journey"
      className="py-14 sm:py-20 lg:py-24 px-4 sm:px-8 md:px-12 lg:px-[92px] scroll-mt-28 sm:scroll-mt-32"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 lg:mb-20 px-2">
          <h2 className="font-cormorant text-[28px] sm:text-4xl lg:text-[46px] font-semibold text-[#2C2121] leading-tight">
            Making Your{" "}
            <span className="relative inline sm:inline-block text-[#8B1D2C]">
              Matchmaking Journey Simpler
              <span className="absolute -bottom-6 sm:-bottom-8 lg:-bottom-18 left-0 w-full flex justify-center pointer-events-none">
                <Image
                  src="/images/bottomline.svg"
                  alt=""
                  width={476}
                  height={34}
                  className="w-full h-auto max-w-[220px] sm:max-w-[260px] lg:max-w-[380px]"
                />
              </span>
            </span>
          </h2>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-transparent rounded-2xl p-5 sm:p-6 lg:p-7 flex flex-col justify-between items-center text-center sm:items-start sm:text-left hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="flex flex-col items-center sm:items-start">
                  {/* Icon Circle */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[#E872866B] bg-transparent text-[#540822] group-hover:bg-[#540822] group-hover:text-white flex items-center justify-center transition-colors mb-4 sm:mb-5">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>

                  {/* Title in Cormorant */}
                  <h3 className="font-cormorant text-[22px] sm:text-[24px] font-semibold text-[#2C2121] mb-2 leading-snug">
                    {item.step}
                  </h3>

                  {/* Description in IBM Plex Sans */}
                  <p className="font-sans text-stone-600 text-sm sm:text-[15px] leading-relaxed max-w-sm sm:max-w-none">
                    {item.description}
                  </p>
                </div>

                {/* Learn More link */}
                <div className="pt-5 sm:pt-6">
                  <Link
                    href={item.link}
                    className="text-xs font-bold uppercase tracking-wider text-[#e46282] group-hover:text-[#540822] inline-flex items-center gap-1.5 transition-colors py-1"
                  >
                    <span>LEARN MORE</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}