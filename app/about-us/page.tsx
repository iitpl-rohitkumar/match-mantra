import type { Metadata } from "next";
import Image from "next/image";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import JourneyStepsSection from "../components/JourneyStepsSection";
import { HeartHandshake, SearchCheck, KeyRound, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - The Match Mantra | Our Mission & Values",
  description:
    "Learn about The Match Mantra matrimonial platform, our inspiration from Dashrath Manjhi, our core values, and our commitment to genuine, verified matchmaking.",
};

export default function AboutUsPage() {
  const beliefs = [
    {
      title: "Trust Comes First",
      description:
        "We believe meaningful connections begin with confidence. Our platform includes WhatsApp OTP and Aadhaar OTP verification.",
      icon: HeartHandshake,
      align: "left",
    },
    {
      title: "Compatibility Beyond Profiles",
      description:
        "A suitable life partner is about more than basic profile details. With Kundali matching and community-based discovery.",
      icon: SearchCheck,
      align: "right",
    },
    {
      title: "Privacy and Personal Choice",
      description:
        "Your personal information deserves respect. We provide controlled access to profile and contact information.",
      icon: KeyRound,
      align: "left",
    },
    {
      title: "Traditions with a Modern Approach",
      description:
        "We recognise the importance of family, culture and community in matrimonial decisions.",
      icon: Sparkles,
      align: "right",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3F0] text-stone-900 selection:bg-rose-100 selection:text-[#540822] overflow-x-clip">
      <Header />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative w-full min-h-[420px] sm:h-[500px] lg:h-[650px] flex items-center overflow-hidden py-14 sm:py-0 px-4 sm:px-8 md:px-12 lg:px-[92px]">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/aboutbanner.png"
              alt="Happy bride and groom smiling together"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[70%_center] sm:object-center lg:object-[center_right]"
            />
            {/* Mobile-first darker gradient for readability, desktop left-to-right gradient */}
            <div
              className="absolute inset-0 z-10 pointer-events-none lg:hidden"
              style={{
                background:
                  "linear-gradient(180deg, rgba(91, 18, 31, 0.82) 0%, rgba(91, 18, 31, 0.72) 60%, rgba(91, 18, 31, 0.55) 100%)",
              }}
            />
            <div
              className="hidden lg:block absolute inset-0 z-10 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(91, 18, 31, 0.85) 0%, rgba(91, 18, 31, 0.6) 45%, rgba(91, 18, 31, 0) 100%)",
              }}
            />
          </div>

          <div className="relative z-20 max-w-[1440px] mx-auto w-full">
            <div className="max-w-2xl text-left">
              <span className="font-rancho text-base sm:text-[20px] text-[#ffc2c7] tracking-wider uppercase mb-2 block">
                About The Match Mantra
              </span>
              <h1 className="font-cormorant text-[30px] sm:text-4xl md:text-5xl lg:text-[54px] font-medium text-white leading-[1.15] tracking-tight drop-shadow-md">
                Every Meaningful Relationship Begins With The Right Connection.
              </h1>
              <p className="font-sans text-stone-100/95 text-[15px] sm:text-base lg:text-[19px] leading-relaxed mt-3.5 sm:mt-4 max-w-xl">
                At The Match Mantra, we believe that finding the right life partner should be a
                thoughtful, comfortable and trustworthy experience.
              </p>
            </div>
          </div>
        </section>

        {/* Sticky Sub-Nav Anchor Strip */}
        <nav
          aria-label="About Us Sections"
          className="w-full bg-[#fae4e5]/95 py-2.5 sm:py-3.5 px-4 sm:px-8 md:px-12 border-b border-rose-200/50 sticky top-[64px] sm:top-[74px] lg:top-[82px] z-30 backdrop-blur-md shadow-xs"
        >
          <div className="max-w-[1440px] mx-auto flex items-center justify-start md:justify-center gap-4 sm:gap-6 lg:gap-8 overflow-x-auto whitespace-nowrap text-xs sm:text-sm lg:text-[17px] font-medium text-[#991B1B] pb-0.5 md:pb-0">
            <a
              href="#desk-note"
              className="hover:text-[#380414] hover:underline transition-colors py-1 shrink-0"
            >
              A Note From The Match Mantra Team
            </a>
            <span className="text-rose-300 shrink-0">|</span>
            <a
              href="#beliefs"
              className="hover:text-[#380414] hover:underline transition-colors py-1 shrink-0"
            >
              What We Believe In
            </a>
            <span className="text-rose-300 shrink-0">|</span>
            <a
              href="#journey"
              className="hover:text-[#380414] hover:underline transition-colors py-1 shrink-0"
            >
              Making Your Matchmaking Journey Simpler
            </a>
          </div>
        </nav>

        {/* Section: A Note from The Match Mantra Team */}
        <section
          id="desk-note"
          className="py-12 sm:py-16 lg:py-28 px-4 sm:px-8 md:px-12 lg:px-[92px] scroll-mt-28 sm:scroll-mt-32"
        >
          <div className="max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
              {/* Left Column: Note Story */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                <div>
                  <h2 className="font-cormorant text-[28px] sm:text-4xl lg:text-[46px] font-semibold text-[#2C2121] leading-tight mb-3 sm:mb-4 inline-block">
                    A Note from The{" "}
                    <span className="relative inline-block text-[#8B1D2C]">
                      Match Mantra Team
                      <span className="absolute -bottom-2.5 sm:-bottom-5 lg:-bottom-8 left-0 w-full flex justify-center pointer-events-none">
                        <Image
                          src="/images/bottomline.svg"
                          alt=""
                          width={287}
                          height={38}
                          className="w-full h-auto max-w-[190px] sm:max-w-[240px] lg:max-w-[287px]"
                        />
                      </span>
                    </span>
                  </h2>
                </div>

                <div className="space-y-3.5 sm:space-y-4 font-sans text-stone-700 text-[15px] sm:text-base lg:text-[17px] leading-relaxed pt-1 sm:pt-2">
                  <p className="font-cormorant text-lg sm:text-xl font-bold text-[#540822] italic">
                    From the Desk
                  </p>
                  <p className="font-cormorant text-xl sm:text-2xl font-bold text-[#2C2121]">
                    Inspired by Dashrath Manjhi – The Mountain Man
                  </p>
                  <p>
                    Inspired by the extraordinary determination, courage, and perseverance of
                    Dashrath Manjhi, famously known as The Mountain Man, we firmly believe that no
                    obstacle is too great to overcome when the intention is genuine and the
                    commitment is unwavering.
                  </p>
                  <p>
                    Finding the perfect life partner is never an easy journey. It requires trust,
                    understanding, patience, and the right guidance. With the same spirit of
                    dedication and determination demonstrated by Dashrath Manjhi, we aspire to make
                    this journey simpler, more accessible, and affordable for everyone.
                  </p>
                  <p>
                    Our vision is to build a truly genuine, transparent, trustworthy, and highly
                    competitive matrimonial platform that helps individuals and families find
                    suitable life partners with confidence, dignity, and peace of mind.
                  </p>
                  <p>
                    Our mission goes beyond simply connecting matrimonial profiles. We strive to
                    bring together individuals and families who share genuine intentions, mutual
                    respect, common values, and the desire to build meaningful, happy, and lifelong
                    relationships.
                  </p>
                  <p>
                    We believe that finding the right life partner is not merely about matching
                    profiles; it is about understanding emotions, connecting hearts, building trust,
                    and creating bonds that last a lifetime.
                  </p>
                  <div className="pt-2 sm:pt-4 text-[#2C2121]">
                    <p className="font-semibold">Warm regards,</p>
                    <p className="font-bold text-[#540822]">Team The Match Mantra</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Portal Couple Photo */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end mt-2 lg:mt-0">
                <div className="relative w-full max-w-[290px] sm:max-w-[340px] lg:max-w-[380px] aspect-[3/4.2] rounded-t-[170px] sm:rounded-t-[200px] lg:rounded-t-[220px] rounded-b-[140px] sm:rounded-b-[165px] lg:rounded-b-[180px] p-2.5 sm:p-3.5 lg:p-4 bg-[#4b0d1d] shadow-2xl overflow-hidden group">
                  <div className="relative w-full h-full rounded-t-[155px] sm:rounded-t-[185px] lg:rounded-t-[200px] rounded-b-[125px] sm:rounded-b-[150px] lg:rounded-b-[160px] overflow-hidden bg-rose-50">
                    <Image
                      src="/images/about-manjhi-couple.png"
                      alt="Couple representing dedication and commitment on The Match Mantra"
                      fill
                      sizes="(max-width: 640px) 290px, (max-width: 1024px) 340px, 380px"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div style={{ background: "linear-gradient(172.74deg, #F8F3F0 5.59%, #F9EAE8 94.41%)" }}>
          <section
            id="beliefs"
            className="relative py-14 sm:py-20 lg:py-28 px-4 sm:px-8 md:px-12 lg:px-[92px] overflow-hidden scroll-mt-28 sm:scroll-mt-32"
          >
            {/* Watermark Rings on top-right */}
            <div className="absolute -right-6 sm:right-0 top-4 sm:top-6 w-32 sm:w-56 lg:w-80 opacity-50 sm:opacity-90 pointer-events-none">
              <Image
                src="/images/rings-belief1.png"
                alt="Decorative rings watermark"
                width={337}
                height={338}
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Watermark Doves on bottom-left */}
            <div className="absolute -left-6 sm:left-0 bottom-2 sm:bottom-4 w-36 sm:w-64 lg:w-80 opacity-50 sm:opacity-90 pointer-events-none">
              <Image
                src="/images/doves-belief1.png"
                alt="Decorative doves watermark"
                width={434}
                height={326}
                className="w-full h-auto object-contain"
              />
            </div>

            <div className="relative z-10 max-w-[1440px] mx-auto">
              <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 lg:mb-20">
                <h2 className="font-cormorant text-[28px] sm:text-4xl lg:text-[46px] font-semibold text-[#2C2121] leading-tight inline-block">
                  What We{" "}
                  <span className="relative inline-block text-[#8B1D2C]">
                    Believe
                    <span className="absolute -bottom-2.5 sm:-bottom-4 left-0 w-full flex justify-center pointer-events-none">
                      <Image
                        src="/images/believe-line.svg"
                        alt=""
                        width={154}
                        height={21}
                        className="w-full h-auto max-w-[110px] sm:max-w-[140px] lg:max-w-[154px]"
                      />
                    </span>
                  </span>{" "}
                  In
                </h2>
              </div>

              {/* Staggered Belief Items */}
              <div className="max-w-5xl mx-auto space-y-10 sm:space-y-14 lg:space-y-16">
                {beliefs.map((item, index) => {
                  const Icon = item.icon;
                  const isRight = item.align === "right";

                  return (
                    <div
                      key={index}
                      className={`flex flex-col sm:flex-row items-center gap-4 sm:gap-7 lg:gap-8 max-w-[856px] text-center ${isRight
                          ? "lg:ml-auto sm:flex-row-reverse sm:text-right"
                          : "lg:mr-auto sm:text-left"
                        }`}
                    >
                      {/* Double Ellipse Dimensional Badge */}
                      <div className="relative w-[96px] sm:w-[115px] lg:w-[125px] h-[80px] sm:h-[95px] lg:h-[105px] shrink-0 flex items-center justify-center">
                        {/* Outer soft pink ellipse */}
                        <div className="absolute inset-0 bg-[#E87286]/40 rounded-[50%] -translate-x-1 -translate-y-1 sm:-translate-y-1.5" />
                        {/* Foreground deep maroon ellipse */}
                        <div className="relative w-[92px] sm:w-[110px] lg:w-[122px] h-[76px] sm:h-[90px] lg:h-[102px] bg-[#6E1B2F] rounded-[50%] flex items-center justify-center shadow-md">
                          <Icon className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-white stroke-[1.75]" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="max-w-xl px-2 sm:px-0">
                        <h3 className="font-sans text-lg sm:text-xl lg:text-[24px] font-semibold text-[#2C2121] mb-1.5 sm:mb-2">
                          {item.title}
                        </h3>
                        <p className="font-sans text-stone-700 text-[15px] sm:text-base lg:text-[18px] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section: Making Your Matchmaking Journey Simpler */}
          <JourneyStepsSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}