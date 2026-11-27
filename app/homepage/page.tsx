import type { Metadata } from "next";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import HeroSection from "./components/HeroSection";
import CountdownSection from "./components/CountdownSection";
import ServicesSection from "./components/ServicesSection";
import PlansSection from "./components/PlansSection";
import StoriesSection from "./components/StoriesSection";
import TrustSection from "./components/TrustSection";
import FaqSection from "./components/FaqSection";

export const metadata: Metadata = {
  title: "The Match Mantra - Hum Rishte Nahi Dil Jodte Hai | Matrimony Platform",
  description:
    "Discover genuine matrimonial profiles, explore meaningful connections and find a life partner who shares your values, traditions and aspirations with The Match Mantra.",
};

export default function Homepage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900 selection:bg-rose-100 selection:text-[#540822]">
      {/* Reusable Header */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-1">
        <HeroSection />
        <CountdownSection />
        <ServicesSection />
        <PlansSection />
        <StoriesSection />
        <TrustSection />
        <FaqSection />
      </main>

      {/* Reusable Footer */}
      <Footer />
    </div>
  );
}
