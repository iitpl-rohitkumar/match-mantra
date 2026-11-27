import Image from "next/image";

export default function StoriesSection() {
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
  ];

  return (
    <section id="stories" className="py-20 lg:py-28 px-6 sm:px-12 lg:px-[92px] bg-[#F8F3F0] scroll-mt-20">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-rancho text-[18.33px] text-[#f27490] uppercase tracking-wider mb-2">
            Stories That Inspire Togetherness
          </p>
          <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-medium text-[#2C2121] leading-tight mb-4">
            Every Successful Match Begins a Beautiful Story.
          </h2>
          <p className="font-sans text-[#505050] text-[18px] leading-relaxed max-w-2xl mx-auto">
            Behind every profile is a person, a family and a dream of finding the right life
            partner. Celebrate the beautiful journeys of couples who found their connection
            through The Match Mantra.
          </p>
          <div className="mt-8">
            <a
              href="#stories"
              className="bg-[#fce5eb] hover:bg-[#fad3dd] text-[#540822] text-[16px] px-7 py-3 rounded-full font-medium inline-flex items-center gap-2 transition-all duration-200 shadow-xs hover:shadow-sm group"
            >
              <span>Explore Success stories</span>
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </div>
        </div>

        {/* Couple Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {stories.map((story) => (
            <div
              key={story.id}
              className=" rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center group  transition-all duration-300 border border-rose-50"
            >
              {/* Oval framed image */}
              <div className="relative w-full max-w-[385px] h-[293px]  aspect-[1.28/1] mb-8 group-hover:scale-[1.02] transition-transform duration-300">
                <div className="relative w-full h-full rounded-[177px] border border-[#E872866B] overflow-hidden bg-[#F3EAE5]">
                  <Image
                    src={story.image}
                    alt={`${story.name} wedding story`}
                    fill
                    className="object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Couple Name in 28px */}
              <h3 className="font-sans text-[26px] sm:text-[28px] font-semibold text-[#2C2121] mb-3">
                {story.name}
              </h3>

              {/* Quote in 18px */}
              <p className="font-sans text-[#505050] text-[16px] sm:text-[18px] leading-relaxed mb-6 italic max-w-sm">
                {story.quote}
              </p>

              {/* Button */}
              <div className="mt-auto pt-2 w-full">
                <button
                  type="button"
                  className="w-full py-3 px-6 rounded-full border border-[#E87286] bg-[#E8728629] hover:bg-[#fae2e7] text-[#E87286] text-[14px] font-bold uppercase tracking-wider transition-all duration-200 block text-center cursor-pointer shadow-2xs hover:shadow-xs"
                >
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
