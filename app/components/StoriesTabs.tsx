import Link from "next/link";

interface StoriesTabsProps {
  activeTab: "featured" | "videos";
}

export default function StoriesTabs({ activeTab }: StoriesTabsProps) {
  return (
    <div className="flex items-center justify-center gap-5 sm:gap-12 mt-6 mb-8 sm:mt-8 sm:mb-12 px-2">
      <Link
        href="/success-stories"
        className={`text-[15px] sm:text-[19px] pb-2 transition-all relative whitespace-nowrap ${activeTab === "featured"
            ? "text-[#AB1F44] font-semibold"
            : "text-stone-600 font-normal hover:text-[#540822]"
          }`}
      >
        Featured success stories
        {activeTab === "featured" && (
          <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#AB1F44] rounded-full" />
        )}
      </Link>

      <Link
        href="/video-stories"
        className={`text-[15px] sm:text-[19px] pb-2 transition-all relative whitespace-nowrap ${activeTab === "videos"
            ? "text-[#AB1F44] font-semibold"
            : "text-stone-600 font-normal hover:text-[#540822]"
          }`}
      >
        Videos Stories
        {activeTab === "videos" && (
          <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#AB1F44] rounded-full" />
        )}
      </Link>
    </div>
  );
}