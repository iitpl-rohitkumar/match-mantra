"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import StoriesTabs from "../components/StoriesTabs";
import VideoModal from "../components/VideoModal";

const videoStories = [
  {
    id: 1,
    name: "Surbhi & Mohit",
    image: "/images/stories-1.png",
    quote:
      '"Being based in Dubai, we wanted a bureau that understood both families across cities. 24 Carat made the process seamless and truly personal."',
    subtitle: "Dubai & Mumbai — Finding Love Across Borders",
  },
  {
    id: 2,
    name: "Radhika & Anmol",
    image: "/images/stories-2.png",
    quote:
      '"Finding someone with shared cultural roots and personal ambition felt effortless. The Match Mantra brought transparency and trust to every step."',
    subtitle: "Delhi & Bangalore — Two Hearts, Shared Values",
  },
  {
    id: 3,
    name: "Tanvi & Siddharth",
    image: "/images/stories-3.png",
    quote:
      '"From verified identity checks to seamless family communication, everything gave us complete peace of mind right from day one."',
    subtitle: "Jaipur & London — An Authentic Matchmaking Story",
  },
  {
    id: 4,
    name: "Surbhi & Mohit",
    image: "/images/stories-1.png",
    quote:
      '"Being based in Dubai, we wanted a bureau that understood both families across cities. 24 Carat made the process seamless and truly personal."',
    subtitle: "Dubai & Mumbai — A Journey of Trust and Affection",
  },
  {
    id: 5,
    name: "Radhika & Anmol",
    image: "/images/stories-2.png",
    quote:
      '"Finding someone with shared cultural roots and personal ambition felt effortless. The Match Mantra brought transparency and trust to every step."',
    subtitle: "Delhi & Bangalore — Perfect Family Alignment",
  },
  {
    id: 6,
    name: "Tanvi & Siddharth",
    image: "/images/stories-3.png",
    quote:
      '"From verified identity checks to seamless family communication, everything gave us complete peace of mind right from day one."',
    subtitle: "Jaipur & London — Unbreakable Bonds",
  },
];

export default function VideoStoriesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState({
    title: "Surbhi & Mohit",
    subtitle: "Finding Love Across Borders",
  });

  const handleOpenVideo = (title: string, subtitle?: string) => {
    setSelectedVideo({
      title,
      subtitle: subtitle || "The Match Mantra Video Story",
    });
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F3F0] flex flex-col">
      <Header />

      <main className="flex-1 py-16 sm:py-20 lg:py-24 px-6 sm:px-12 lg:px-[92px]">
        <div className="max-w-[1440px] mx-auto">
          {/* Top Banner Header */}
          <div className="text-center max-w-3xl mx-auto mb-6">
            <h1 className="font-cormorant text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-medium text-[#2C2121] leading-tight mb-4">
              Welcome to The Match Mantra.
            </h1>
            <p className="font-sans text-[#505050] text-[18px] leading-relaxed max-w-2xl mx-auto">
              This is where we celebrate The Match Mantra Success Stories.
            </p>

            {/* Navigation Tabs Switcher */}
            <StoriesTabs activeTab="videos" />
          </div>

          {/* Featured Video Card */}
          <div className="overflow-hidden  mb-20">
            {/* Video Banner Thumbnail */}
            <div className="relative w-full h-[300px] sm:h-[420px] md:h-[520px] bg-stone-900 group">
              <div className="overflow-hidden ">
                <Image
                  src="/images/wed1.png"
                  alt="Featured Video Couple — The Match Mantra"
                  fill
                  className="object-cover object-center group-hover:scale-102 transition-transform duration-700"
                  priority
                />
                <div className="absolute group-hover:scale-102 transition-transform duration-700 h-full inset-0 bg-gradient-to-t from-black/60 via-black/10  to-transparent" />
              </div>

              {/* Centered Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() =>
                    handleOpenVideo(
                      "More Than Just Finding a Match",
                      "Finding the Right Connection — The Match Mantra"
                    )
                  }
                  aria-label="Play featured wedding video story"
                  className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-white/95 hover:bg-white text-[#E87286] flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 cursor-pointer"
                >
                  <Play className="w-8 h-8 fill-[#E87286] ml-1 text-[#E87286]" />
                </button>
              </div>
            </div>

            {/* Featured Video Text and Action */}
            <div className="pt-10">
              <div className="max-w-7xl">
                <h2 className="font-cormorant text-2xl sm:text-3xl md:text-[38px] font-medium text-[#2C2121] leading-tight mb-4">
                  More Than Just Finding a Match. Finding the Right Connection.
                </h2>
                <p className="font-sans text-[#505050] text-[16px] sm:text-[18px] leading-relaxed">
                  Every meaningful relationship begins with trust, understanding and compatibility.
                  The Match Mantra brings essential matchmaking features together to help individuals
                  and families make informed decisions.
                </p>
              </div>

              <div className="shrink-0 mt-6">
                <Link
                  href="/detailed-success-stories"
                  className="inline-flex items-center gap-2 whitespace-nowrap text-[#E87286] hover:text-[#540822] font-bold text-[16px] uppercase tracking-wider transition-colors"
                >
                  <span>Learn More</span>
                  <span className="text-xl">→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* More Stories Section */}
          <div className="mt-16">
            <h2 className="font-cormorant text-3xl sm:text-4xl md:text-[38px] font-medium text-[#2C2121] mb-12 text-center md:text-left">
              More stories
            </h2>

            {/* Video Stories 6-Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {videoStories.map((story, index) => (
                <div
                  key={`${story.id}-${index}`}
                  className="bg-transparent rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center group transition-all duration-300"
                >

                  <div className="relative w-full max-w-[385px] h-[293px]  aspect-[1.28/1] mb-8 group-hover:scale-[1.02] transition-transform duration-300">
                    <div className="relative w-full h-full rounded-[177px] border border-[#E872866B] overflow-hidden bg-[#F3EAE5]">
                      <Image
                        src={story.image}
                        alt={`${story.name} video story`}
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />

                      {/* Play Icon Overlay */}
                      <button
                        type="button"
                        onClick={() => handleOpenVideo(story.name, story.subtitle)}
                        aria-label={`Play video story of ${story.name}`}
                        className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-white/90 hover:bg-white text-[#E87286] flex items-center justify-center shadow-md transition-transform duration-300 hover:scale-110 cursor-pointer"
                      >
                        <Play className="w-6 h-6 fill-[#E87286] ml-0.5 text-[#E87286]" />
                      </button>
                    </div>
                  </div>

                  {/* Couple Name */}
                  <h3 className="font-sans text-[26px] sm:text-[28px] font-semibold text-[#2C2121] mb-3">
                    {story.name}
                  </h3>

                  {/* Testimonial Quote */}
                  <p className="font-sans text-[#505050] text-[16px] sm:text-[18px] leading-relaxed mb-6 italic max-w-sm">
                    {story.quote}
                  </p>

                  {/* Learn More Button */}
                  <div className="mt-auto pt-2 w-full">
                    <Link
                      href="/detailed-success-stories"
                      className="w-full py-3 px-6 rounded-full border border-[#E87286] bg-[#E8728629] hover:bg-[#fae2e7] text-[#E87286] text-[14px] font-bold uppercase tracking-wider transition-all duration-200 block text-center cursor-pointer shadow-2xs hover:shadow-xs"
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
        title={selectedVideo.title}
        subtitle={selectedVideo.subtitle}
      />

      <Footer />
    </div>
  );
}
