"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import VideoModal from "../components/VideoModal";

const moreStories = [
  {
    id: 1,
    name: "Surbhi & Mohit",
    image: "/images/stories-1.png",
    quote:
      '"Being based in Dubai, we wanted a bureau that understood both families across cities. 24 Carat made the process seamless and truly personal."',
  },
  {
    id: 2,
    name: "Radhika & Anmol",
    image: "/images/stories-2.png",
    quote:
      '"Finding someone with shared cultural roots and personal ambition felt effortless. The Match Mantra brought transparency and trust to every step."',
  },
  {
    id: 3,
    name: "Tanvi & Siddharth",
    image: "/images/stories-3.png",
    quote:
      '"From verified identity checks to seamless family communication, everything gave us complete peace of mind right from day one."',
  },
];

export default function DetailedSuccessStoriesPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F3F0] flex flex-col overflow-x-hidden">
      <Header />

      <main className="flex-1 py-10 sm:py-16 lg:py-24 px-4 sm:px-8 md:px-12 lg:px-[92px]">
        <div className="max-w-[1440px] mx-auto">
          {/* Top Banner Header */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 lg:mb-16 px-2">
            <h1 className="font-cormorant text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-medium text-[#2C2121] leading-tight mb-3 sm:mb-4">
              Welcome to The Match Mantra.
            </h1>
            <p className="font-sans text-[#505050] text-base sm:text-[18px] leading-relaxed max-w-2xl mx-auto">
              This is where we celebrate The Match Mantra Success Stories.
            </p>
          </div>

          {/* Detailed Story Container Card */}
          <article className="bg-transparent rounded-2xl sm:rounded-3xl border border-[#5B515152] p-3.5 sm:p-5 lg:p-6 mb-14 sm:mb-20">
            {/* Photo Collage Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 mb-6 sm:mb-10">
              {/* Main Left Image with Play Button */}
              <div className="lg:col-span-8 relative h-[240px] xs:h-[300px] sm:h-[420px] md:h-[480px] lg:h-[520px] rounded-xl sm:rounded-2xl overflow-hidden group bg-stone-900">
                <Image
                  src="/images/wed1.png"
                  alt="Surbhi & Mohit Matrimonial Journey"
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Centered Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    aria-label="Play Surbhi and Mohit's video story"
                    className="w-14 h-14 sm:w-18 sm:h-18 lg:w-20 lg:h-20 rounded-full bg-white/95 hover:bg-white text-[#E87286] flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
                  >
                    <Play className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 fill-[#E87286] ml-1 text-[#E87286]" />
                  </button>
                </div>
              </div>

              {/* Right Stacked Photos */}
              <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3.5 sm:gap-6">
                <div className="relative h-[160px] sm:h-[220px] lg:h-full lg:min-h-[245px] rounded-xl sm:rounded-2xl overflow-hidden bg-rose-50 border border-rose-100/50">
                  <Image
                    src="/images/stories-2.png"
                    alt="Celebration moment"
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative h-[160px] sm:h-[220px] lg:h-full lg:min-h-[245px] rounded-xl sm:rounded-2xl overflow-hidden bg-rose-50 border border-rose-100/50">
                  <Image
                    src="/images/stories-3.png"
                    alt="Wedding ceremony"
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Story Details and Text */}
            <div className="max-w-full px-1 sm:px-0">
              <p className="font-sans text-sm sm:text-base lg:text-[18px] text-stone-500 font-medium mb-1.5 sm:mb-2">
                13th November, 2026
              </p>

              <h2 className="font-cormorant text-2xl sm:text-3xl md:text-4xl lg:text-[38px] font-medium text-[#2C2121] mb-4 sm:mb-6">
                Surbhi & Mohit
              </h2>

              <div className="font-sans text-[#505050] text-[15px] sm:text-base lg:text-[18px] leading-relaxed space-y-3.5 sm:space-y-4 mb-6 sm:mb-8">
                <p>
                  Every meaningful relationship begins with trust, understanding and compatibility.
                  The Match Mantra brings essential matchmaking features together to help
                  individuals and families make informed decisions.
                </p>
                <p>
                  Being based in Dubai and navigating family traditions across two different cities,
                  finding a partner with shared cultural roots, personal ambitions, and mutual
                  respect seemed challenging. The Match Mantra made the entire process transparent,
                  personalized, and comfortable from day one.
                </p>
                <p>
                  From verified profile checks to seamless family introductions, every step was
                  handled with genuine care and dedication. Today, Surbhi and Mohit celebrate a
                  union built on mutual understanding, shared dreams, and lifelong love.
                </p>
              </div>

              <div>
                <Link
                  href="/membership"
                  className="inline-flex items-center gap-2 text-[#E87286] hover:text-[#540822] font-bold text-xs sm:text-[14px] uppercase tracking-wider transition-colors group py-1"
                >
                  <span>Find your match</span>
                  <span className="text-base sm:text-lg transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </article>

          {/* More Stories Section */}
          <div className="mt-12 sm:mt-16">
            <h2 className="font-sans text-2xl sm:text-[28px] lg:text-[32px] font-semibold text-[#2C2121] mb-8 sm:mb-12 text-center md:text-left">
              More stories
            </h2>

            {/* 3-Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-8 lg:gap-10">
              {moreStories.map((story) => (
                <div
                  key={story.id}
                  className="bg-transparent rounded-2xl px-2 sm:p-6 lg:p-8 flex flex-col items-center text-center group transition-all duration-300"
                >
                  {/* Oval Framed Image */}
                  <div className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[385px] aspect-[1.28/1] mb-6 sm:mb-8 group-hover:scale-[1.02] transition-transform duration-300">
                    <div className="relative w-full h-full rounded-full border border-[#E872866B] overflow-hidden bg-[#F3EAE5]">
                      <Image
                        src={story.image}
                        alt={`${story.name} wedding story`}
                        fill
                        sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 30vw"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>

                  {/* Couple Name */}
                  <h3 className="font-sans text-2xl sm:text-[26px] lg:text-[28px] font-semibold text-[#2C2121] mb-2.5 sm:mb-3">
                    {story.name}
                  </h3>

                  {/* Testimonial Quote */}
                  <p className="font-sans text-[#505050] text-[15px] sm:text-base lg:text-[18px] leading-relaxed mb-6 italic max-w-sm">
                    {story.quote}
                  </p>

                  {/* Learn More Button */}
                  <div className="mt-auto pt-1 sm:pt-2 w-full max-w-xs sm:max-w-none">
                    <Link
                      href="/detailed-success-stories"
                      className="w-full py-3 px-6 rounded-full border border-[#E87286] bg-[#E8728629] hover:bg-[#fae2e7] active:scale-[0.99] text-[#E87286] text-xs sm:text-[14px] font-bold uppercase tracking-wider transition-all duration-200 block text-center cursor-pointer shadow-2xs hover:shadow-xs"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Video Modal Player */}
      <VideoModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Surbhi & Mohit"
        subtitle="Wedding Highlights & Story — The Match Mantra"
      />

      <Footer />
    </div>
  );
}