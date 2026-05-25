"use client";

import { Inter } from "next/font/google";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

  const navLinks = [
    { label: "About Us", href: "/aboutus" },
    { label: "Rooms & Suites", href: "/hotelrooms" },
    { label: "Restaurant & Menu", href: "/menu" },
    { label: "Facilities", href: "/facilities" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ]

  const contactDetails = [
    {
      icon: <MapPin size={16} className="text-[#C9960C] mt-0.5 shrink-0" />,
      text:
        contactInfo?.address1 ||
        "450 Lexicon Avenue, Financial District, New York, NY 10004",
    },
    {
      icon: <Phone size={16} className="text-[#C9960C] shrink-0" />,
      text: contactInfo?.phone_number1 || "+1 (212) 888-ARCH",
    },
    {
      icon: <Mail size={16} className="text-[#C9960C] shrink-0" />,
      text: contactInfo?.email1 || "concierge@arch-ledger.com",
    },
  ];

  const socialLinks = [
    { icon: <FaFacebookF size={17} />, href: contactInfo?.facebook_link || "#" },
    { icon: <FaInstagram size={17} />, href: contactInfo?.insta_link || "#" },
    { icon: <FaTiktok size={17} />, href: contactInfo?.tiktok_link || "#" },
    { icon: <FaWhatsapp size={17} />, href: contactInfo?.whatsapp_link || "#" },
  ];

  return (
    <footer className="bg-[#3D3028]">
      {/* ─── Main Content ─── */}
      <div className="max-w-7xl mx-auto py-16 ">

        {/* Changed Grid → Flex */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-between items-start gap-12 lg:gap-8">

          {/* ─── Brand Column ─── */}
          <div className="flex flex-col gap-6 flex-1 min-w-65">
            {/* Logo box */}
            <div className="inline-block border border-white/40 px-5 py-2.5 w-fit">
              <span
                className={`${inter.className} text-white text-lg font-light tracking-[0.35em] uppercase`}
              >
                Himalaya
              </span>
            </div>

            {/* Tagline */}
            <p className={`${inter.className} text-white/55 text-[15px] leading-relaxed max-w-85`}>
              Defining excellence in luxury hospitality since 1995. A sanctuary for the refined traveler.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: <FacebookIcon />, label: "Facebook" },
                { icon: <TikTokIcon />, label: "TikTok" },
                { icon: <InstagramIcon />, label: "Instagram" },
                { icon: <WhatsAppIcon />, label: "WhatsApp" },
              ].map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 border border-white/25 flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* ─── Explore Links ─── */}
          <div className="flex flex-col flex-1 min-w-55 items-center text-center">

            <h4 className={`${inter.className} text-[12px] font-semibold tracking-[0.22em] uppercase text-white/50 mb-4`}>
              Explore
            </h4>

            <ul className="flex flex-col gap-4 items-center">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`${inter.className} text-white/75 text-[15px] hover:text-white transition-colors duration-200`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ─── Contact ─── */}
          <div className="flex flex-col flex-1 min-w-65 items-center text-center">

            <h4 className={`${inter.className} text-[12px] font-semibold tracking-[0.22em] uppercase text-white/50 mb-4`}>
              Contact
            </h4>

            <div className="flex flex-col gap-6 items-center">

              <div className="flex items-center gap-4">
                <MapPin className="w-4 h-4 text-white/50 shrink-0" />
                <span className={`${inter.className} text-white/75 text-[15px]`}>
                  Kathmandu, Nepal
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="w-4 h-4 text-white/50 shrink-0" />
                <a
                  href="tel:+97712345678"
                  className={`${inter.className} text-white/75 text-[15px] hover:text-white transition-colors`}
                >
                  +977 1 234 5678
                </a>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="w-4 h-4 text-white/50 shrink-0" />
                <a
                  href="mailto:himalaya@company.com"
                  className={`${inter.className} text-white/75 text-[15px]] hover:text-white transition-colors`}
                >
                  himalaya@company.com
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* ─── Bottom Bar ─── */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto py-5 px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/35 text-xs tracking-wide">
            © 2024 HIMALAYA THEME. ALL RIGHT RESERVED
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-white/35 text-xs tracking-wide hover:text-white/60 transition-colors"
            >
              PRIVACY POLICY
            </Link>

            <Link
              href="/terms"
              className="text-white/35 text-xs tracking-wide hover:text-white/60 transition-colors"
            >
              TERMS & CONDITIONS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}