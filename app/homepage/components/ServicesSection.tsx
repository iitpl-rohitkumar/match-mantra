import {
  UserCheck,
  FileText,
  Search,
  Sparkles,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      title: "Verified Matrimonial Profiles",
      description:
        "Connect with greater confidence through WhatsApp and Aadhaar verification. Look for verified profile badges when exploring potential matches.",
      icon: UserCheck,
    },
    {
      title: "Kundali Matching",
      description:
        "Explore horoscope compatibility with traditional Guna Milan matching based on birth details, helping families consider an important aspect of matrimonial compatibility.",
      icon: FileText,
    },
    {
      title: "Community-Based Search",
      description:
        "Find matches aligned with your traditions and beliefs. Filter profiles based on community, religion, mother tongue and family values effortlessly.",
      icon: Search,
    },
    {
      title: "Personalised Match Discovery",
      description:
        "Explore Bride and Groom profiles with filters for age, education, profession, location and other preferences.",
      icon: Sparkles,
    },
    {
      title: "WhatsApp Updates",
      description:
        "Stay informed through WhatsApp notifications, new-profile alerts and weekly recommendations.",
      icon: MessageCircle,
    },
    {
      title: "Privacy & Secure Contact Access",
      description:
        "Your personal information matters. Contact numbers and addresses remain protected and are revealed according to membership access.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 px-6 sm:px-12 lg:px-[92px] bg-[#F8F3F0] scroll-mt-20">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-rancho text-[18.33px] text-[#f27490] uppercase tracking-wider mb-2">
            Your Journey, Made Simple
          </p>
          <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-medium text-[#2C2121] leading-tight mb-4">
            More Than Just Finding a Match. Finding the Right Connection.
          </h2>
          <p className="font-sans text-[#505050] text-[18px] leading-relaxed mt-4">
            Every meaningful relationship begins with trust, understanding and compatibility. The
            Match Mantra brings essential matchmaking features together to help individuals and
            families make informed decisions.
          </p>
        </div>

        {/* 6 Cards Grid (3 cols on desktop, 2 on tablet, 1 on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="service-card group relative border-[1.5px] border-dashed border-[#5B121F] hover:border-[#540822] rounded-[0px] p-8 sm:p-9 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  {/* Circular Icon Badge */}
                  <div className="w-14 h-14 rounded-full border-[1.5px] border border-[#E872866B] group-hover:bg-[#540822] text-[#540822] group-hover:text-white flex items-center justify-center transition-colors duration-300 mb-6 shadow-xs">
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Card Title in Cormorant 28px */}
                  <h3 className="font-cormorant text-[26px] sm:text-[28px] font-semibold text-[#2C2121] mb-3 leading-snug">
                    {item.title}
                  </h3>

                  {/* Card Description in IBM Plex Sans 18px */}
                  <p className="font-sans text-[#505050] text-[16px] sm:text-[18px] leading-[26px]">
                    {item.description}
                  </p>
                </div>

                {/* <div className="pt-6 mt-6 border-t border-rose-50 flex items-center text-xs font-semibold uppercase tracking-wider text-[#e46282] group-hover:text-[#540822] transition-colors">
                  <span>Learn more</span>
                  <span className="ml-1.5 transition-transform group-hover:translate-x-1">→</span>
                </div> */}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
