 "use client";

 import { useSyncExternalStore } from "react";
import Image from "next/image";
import { Autoplay, EffectFade, Pagination, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function HeroSection() {
  const isMounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  return (
    <section id="hero" className="relative w-full h-[700px] sm:h-[760px] lg:h-[820px] flex items-center overflow-hidden px-6 sm:px-12 lg:px-[92px]">
      <div className="absolute inset-0 z-0">
        {isMounted ? (
          <Swiper
            modules={[Autoplay, EffectFade, Pagination, A11y]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={900}
            loop
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              el: ".hero-pagination",
              bulletClass: "hero-bullet",
              bulletActiveClass: "hero-bullet-active",
            }}
            a11y={{ prevSlideMessage: "Previous hero slide", nextSlideMessage: "Next hero slide" }}
            className="h-full w-full"
          >
            <SwiperSlide>
              <div className="relative h-full w-full">
                <Image
                  src="/media/hero-wedding.jpg"
                  alt="Happy Indian wedding couple celebrating together"
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="relative h-full w-full">
                <video
                  className="h-full w-full object-cover"
                  src="/media/wedding.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Wedding celebration video"
                />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="relative h-full w-full">
                <Image
                  src="/images/turbanmen.webp"
                  alt="Wedding couple in traditional attire"
                  fill
                  sizes="100vw"
                  className="object-cover object-center lg:object-[center_top]"
                />
              </div>
            </SwiperSlide>
          </Swiper>
        ) : (
          <Image
            src="/media/hero-wedding.jpg"
            alt="Happy Indian wedding couple celebrating together"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        )}

        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(92.05deg, rgba(91, 18, 31, 0.7) -2.45%, rgba(102, 102, 102, 0) 97.34%)",
          }}
        />
        <div className="hero-pagination absolute bottom-7 left-1/2 z-30 flex -translate-x-1/2 gap-2" />
      </div>

      {/* Content Container */}
      <div className="relative z-20 max-w-[1440px] mx-auto  w-full">
        <div className="max-w-[585px] flex flex-col items-start gap-[29px] text-left">
          {/* Established in India */}
          <div>
            <span className="font-rancho text-[20.5px] text-[#ffc2c7] tracking-[2.24px] uppercase leading-[30.76px] block">
              Established in India
            </span>
          </div>

          {/* Headline in Cormorant Infant */}
          <h1 className="font-cormorant text-4xl sm:text-5xl lg:text-[60.4px] font-medium text-white leading-[1.1] tracking-tight drop-shadow-md">
            Be Part of Find Someone Who Completes Your Story.
          </h1>

          {/* Subtitle text in IBM Plex Sans */}
          <p className="font-sans text-white/90 text-[18px] sm:text-[20.13px] font-normal leading-[1.5] max-w-[585px]">
            Discover genuine matrimonial profiles, explore meaningful connections and find a life
            partner who shares your values, traditions and aspirations.
          </p>

          {/* CTA Button matching Figma 223.7px x 55.9px */}
          <div className="pt-2">
            <a
              href="#plans"
              className="w-[224px] h-[56px] rounded-[26.85px] bg-[#55021a] hover:bg-[#3f0113] text-white text-[18px] font-normal inline-flex items-center justify-center gap-2.5 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-102 cursor-pointer group"
            >
              <span>Find your match</span>
              <span className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
