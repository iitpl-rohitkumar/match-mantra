import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import StoriesTabs from "../components/StoriesTabs";

export const metadata: Metadata = {
  title: "Success Stories | The Match Mantra",
  description:
    "Explore inspiring love and matrimonial success stories of couples who found their life partners through The Match Mantra.",
};

const stories = [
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
  {
    id: 4,
    name: "Surbhi & Mohit",
    image: "/images/stories-1.png",
    quote:
      '"Being based in Dubai, we wanted a bureau that understood both families across cities. 24 Carat made the process seamless and truly personal."',
  },
  {
    id: 5,
    name: "Radhika & Anmol",
    image: "/images/stories-2.png",
    quote:
      '"Finding someone with shared cultural roots and personal ambition felt effortless. The Match Mantra brought transparency and trust to every step."',
  },
  {
    id: 6,
    name: "Tanvi & Siddharth",
    image: "/images/stories-3.png",
    quote:
      '"From verified identity checks to seamless family communication, everything gave us complete peace of mind right from day one."',
  },
];

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen bg-[#F8F3F0] flex flex-col overflow-x-clip">
      <Header />

      <main className="flex-1 py-10 sm:py-16 lg:py-24 px-4 sm:px-8 md:px-12 lg:px-[92px]">
        <div className="max-w-[1440px] mx-auto">
          {/* Top Banner Header */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 lg:mb-6 px-1">
            <h1 className="font-cormorant text-[32px] sm:text-4xl md:text-5xl lg:text-[54px] font-medium text-[#2C2121] leading-[1.15] lg:leading-tight mb-3 sm:mb-4">
              Welcome to The Match Mantra.
            </h1>
            <p className="font-sans text-[#505050] text-[15px] sm:text-[16px] lg:text-[18px] leading-relaxed max-w-2xl mx-auto">
              This is where we celebrate The Match Mantra Success Stories.
            </p>

            {/* Navigation Tabs Switcher */}
            <div className="mt-4 sm:mt-6">
              <StoriesTabs activeTab="featured" />
            </div>
          </div>

          {/* Stories 6-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9 lg:gap-10">
            {stories.map((story, index) => (
              <div
                key={`${story.id}-${index}`}
                className="bg-transparent rounded-2xl p-2 sm:p-5 lg:p-8 flex flex-col items-center text-center group transition-all duration-300"
              >
                {/* Oval Framed Image matching reference */}
                <div className="relative w-full max-w-[330px] sm:max-w-[360px] lg:max-w-[385px] aspect-[385/293] lg:h-[293px] mb-5 sm:mb-6 lg:mb-8 group-hover:scale-[1.02] transition-transform duration-300">
                  <div className="relative w-full h-full rounded-[999px] lg:rounded-[177px] border border-[#E872866B] overflow-hidden bg-[#F3EAE5]">
                    <Image
                      src={story.image}
                      alt={`${story.name} wedding story`}
                      fill
                      sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 385px"
                      className="object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Couple Name */}
                <h2 className="font-sans text-[22px] sm:text-[25px] lg:text-[28px] font-semibold text-[#2C2121] mb-2.5 sm:mb-3">
                  {story.name}
                </h2>

                {/* Testimonial Quote */}
                <p className="font-sans text-[#505050] text-[15px] sm:text-[16px] lg:text-[18px] leading-relaxed mb-5 sm:mb-6 italic max-w-sm">
                  {story.quote}
                </p>

                {/* Learn More Button */}
                <div className="mt-auto pt-1 sm:pt-2 w-full max-w-[340px] sm:max-w-none">
                  <Link
                    href="/detailed-success-stories"
                    className="w-full py-2.5 sm:py-3 px-6 rounded-full border border-[#E87286] bg-[#E8728629] hover:bg-[#fae2e7] text-[#E87286] text-[13px] sm:text-[14px] font-bold uppercase tracking-wider transition-all duration-200 block text-center cursor-pointer shadow-2xs hover:shadow-xs"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}