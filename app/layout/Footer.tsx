import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Membership Plans", href: "/membership" },
    { label: "Success Stories", href: "/success-stories" },
  ];

  const usefulLinks = [
    { label: "FAQs", href: "/#faq" },
    { label: "Terms & Conditions", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Refund Policy", href: "#" },
  ];

  const socialLinks = [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
  ];

  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#4D131B] pt-14 pb-8 text-[#DFCCD2] sm:pt-16"
    >
      {/* Decorative Mandap Illustration anchored to bottom-right */}
      <div className="pointer-events-none absolute right-2 bottom-0 z-20 hidden h-[330px] w-[300px] lg:block xl:right-8 xl:h-[360px] xl:w-[330px]">
        <Image
          src="/images/mandap1.png"
          alt="Traditional wedding mandap with a couple"
          fill
          sizes="(min-width: 1280px) 330px, 300px"
          className="object-contain object-bottom opacity-85"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Main Columns */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[2.2fr_1fr_1fr_0.9fr] lg:pr-[225px]">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-block w-full max-w-[280px] sm:max-w-[350px]">
              <Image
                src="/images/footerlogo.png"
                alt="The Match Mantra Logo"
                width={350}
                height={100}
                className="h-auto w-full object-contain"
              />
            </Link>
            <p className="mt-5 max-w-[330px] text-[14px] md:text-[16px] leading-[1.6] text-[#DFCCD2]/90">
              The Match Mantra is a matrimonial platform designed to bring individuals and families
              together through verified profiles, meaningful matchmaking and compatibility-based
              discovery.
            </p>
          </div>

          {/* Quick Links + Contact Us */}
          <div className="lg:pt-2">
            <h4 className="mb-4 text-[14px] md:text-[16px] font-semibold tracking-wide text-[#F2A8C2]">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[14px] md:text-[16px] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <h4 className="mb-3.5 text-[14px] md:text-[16px] font-semibold tracking-wide text-[#F2A8C2]">
                Contact Us
              </h4>
              <div className="space-y-2.5 text-[14px] md:text-[16px] leading-relaxed text-[#DFCCD2]/95">
                <p className="lg:whitespace-nowrap">
                  Email:{" "}
                  <a
                    href="mailto:support@thematchmantra.com"
                    className="transition-colors hover:text-white"
                  >
                    support@thematchmantra.com
                  </a>
                </p>
                <p className="lg:whitespace-nowrap">
                  Phone:{" "}
                  <a
                    href="tel:+919598654700"
                    className="transition-colors hover:text-white"
                  >
                    +91-9598654700
                  </a>
                </p>
                <p className="lg:whitespace-nowrap">
                  Address: Registered Business Address, New Delhi, India
                </p>
              </div>
            </div>
          </div>

          {/* Useful Links */}
          <div className="lg:pt-2">
            <h4 className="mb-4 text-[14px] md:text-[16px] font-semibold tracking-wide text-[#F2A8C2]">
              Useful Links
            </h4>
            <ul className="space-y-3">
              {usefulLinks.map((link) => (
                <li key={link.label}>
                  {link.href === "#" ? (
                    <a
                      href="#"
                      className="text-[14px] md:text-[16px] transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-[14px] md:text-[16px] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div className="lg:pt-2">
            <h4 className="mb-4 text-[14px] md:text-[16px] font-semibold tracking-wide text-[#F2A8C2]">
              Follow Us
            </h4>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[14px] md:text-[16px] transition-colors hover:text-white"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs opacity-80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 lg:pr-[310px] xl:pr-[350px]">
          <div className="flex flex-col items-start gap-3 border-t border-white/15 pt-5 text-[12px] text-[#DFCCD2]/80 sm:flex-row sm:items-center sm:gap-7">
            <p>© 2026 The Match Mantra. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="transition-colors hover:text-white">
                Privacy policy
              </a>
              <a href="#" className="transition-colors hover:text-white">
                Terms &amp; conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
