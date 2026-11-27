import Image from "next/image";
import { MessageCircle, FileCheck, CheckCircle2, Shield } from "lucide-react";

export default function TrustSection() {
  const trustItems = [
    {
      title: "WhatsApp Verified",
      description:
        "Confirms that the registered WhatsApp number has been verified through OTP authentication.",
      icon: MessageCircle,
    },
    {
      title: "Aadhaar Verified",
      description:
        "A mandatory identity verification step that helps establish the authenticity of member profiles.",
      icon: FileCheck,
    },
    {
      title: "Blue Tick – Face Verified",
      description:
        "An optional selfie-based face verification that provides an additional layer of confidence.",
      icon: CheckCircle2,
    },
    {
      title: "Your Privacy Matters",
      description:
        "Personal contact numbers and addresses are protected. Access to sensitive profile information is controlled according to membership permissions.",
      icon: Shield,
    },
  ];

  return (
    <section id="trust" className="py-20 lg:py-28 px-6 sm:px-12 lg:px-[92px] relative overflow-hidden scroll-mt-20" style={{ background: "linear-gradient(172.74deg, #F8F3F0 5.59%, #F9EAE8 94.41%)" }}>
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          {/* Left Column: Content & Trust points */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-rancho text-[18.33px] text-[#f27490] uppercase tracking-wider mb-2">
                Your Trust Is Our Priority
              </p>
              <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-medium text-[#2C2121] leading-tight mb-4">
                Because Every Genuine Connection Begins With Trust.
              </h2>
              <p className="font-sans text-[#505050] text-[18px] leading-relaxed max-w-6xl">
                We believe that finding a life partner starts with feeling safe and confident.
                That&apos;s why The Match Mantra encourages identity verification and provides clear
                verification indicators.
              </p>

              <div className="pt-4">
                <a
                  href="#plans"
                  className="bg-[#FFC2C6] hover:bg-[#fad3dd] text-[#5B121F] text-[16px] px-7 py-3 rounded-full font-medium inline-flex items-center gap-2 transition-all duration-200 shadow-xs hover:shadow-sm group"
                >
                  <span>Explore Membership Plans</span>
                  <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            {/* Verification Items List */}
            <div className="pt-8 space-y-3 divide-y divide-rose-200/60">
              {trustItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className={`flex items-start gap-4 sm:gap-5 ${index > 0 ? "pt-1" : ""}`}
                  >
                    <div className="w-12 h-12 rounded-full bg-[#540822] text-white flex items-center justify-center shrink-0 shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-cormorant text-[26px] sm:text-[28px] font-semibold text-[#2C2121]">
                        {item.title}
                      </h3>
                      <p className="font-sans text-[#505050] text-[16px] sm:text-[18px] leading-relaxed pb-4 lg:max-w-2xl">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Framed Arched Couple Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px] aspect-[3/4.2] rounded-t-[220px] rounded-b-[180px] p-3 sm:p-7  overflow-hidden group">
              <div className="relative w-full h-full rounded-t-[300px] rounded-b-[300px] overflow-hidden bg-rose-100" style={{ boxShadow: "-22px -10px 0px #4b0d1d" }}  >
                <Image
                  src="/images/trust-couple.png"
                  alt="Couple verified and confident on The Match Mantra"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
