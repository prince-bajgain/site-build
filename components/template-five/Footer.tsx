"use client";

import Link from "next/link";
import { FiFacebook } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { PiTiktokLogo } from "react-icons/pi";
import { RiInstagramLine } from "react-icons/ri";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

const socialLinks = [
  { href: "#facebook", icon: FiFacebook, label: "Facebook" },
  { href: "#tiktok", icon: PiTiktokLogo, label: "TikTok" },
  { href: "#instagram", icon: RiInstagramLine, label: "Instagram" },
  { href: "#whatsapp", icon: FaWhatsapp, label: "WhatsApp" },
];

const exploreLinks = [
  { href: "/aboutus", label: "About Us" },
  { href: "/hotelrooms", label: "Rooms & Suites" },
  { href: "/menu", label: "Restaurant & Menu" },
  { href: "/facilities", label: "Facilities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

const contactDetails = [
  {
    icon: MapPin,
    content: (
      <p className="text-sm text-white leading-relaxed">
        450 Lexicon Avenue, Financial District
        <br />
        New York, NY 10004
      </p>
    ),
  },
  {
    icon: Phone,
    content: (
      <a
        href="tel:+12128888272"
        className="text-sm text-white hover:text-gray-300 transition-colors duration-200"
      >
        +1 (212) 888-ARCH
      </a>
    ),
  },
  {
    icon: Mail,
    content: (
      <a
        href="mailto:concierge@arch-ledger.com"
        className="text-sm text-white hover:text-gray-300 transition-colors duration-200 break-all sm:break-normal"
      >
        concierge@arch-ledger.com
      </a>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white">
      {/* Top accent line */}
      <div className="h-px bg-linear-to-r from-transparent via-gray-600 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16 lg:py-20">
        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 lg:gap-16 mb-12 sm:mb-16">
          {/* Brand column */}
          <div className="flex flex-col gap-6 sm:col-span-2 lg:col-span-1">
            <div>
              <h2
                className="text-2xl sm:text-3xl italic font-light tracking-wide text-white"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                Maison Sereno
              </h2>
              <div className="w-8 h-px bg-white/40 mt-3" />
            </div>

            <p className="text-sm leading-7 text-white max-w-xs">
              Defining excellence in luxury hospitality since 1995. A sanctuary
              for the refined traveler.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="group w-9 h-9 border border-white/30 flex items-center justify-center hover:border-white hover:bg-white/5 transition-all duration-200"
                >
                  <Icon className="w-5 h-5 text-white transition-colors duration-200" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore column */}
          <div className="flex flex-col gap-5">
            <h3 className="text-[10px] tracking-[0.2em] uppercase text-white font-medium">
              Explore
            </h3>
            <nav className="flex flex-col gap-0">
              {exploreLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-center justify-between py-1 text-sm text-white hover:text-gray-300 transition-colors duration-200"
                >
                  <span>{label}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-white"
                    strokeWidth={1.5}
                  />
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact column */}
          <div className="flex flex-col gap-5">
            <h3 className="text-[10px] tracking-[0.2em] uppercase text-white font-medium">
              Contact
            </h3>
            <div className="flex flex-col gap-5">
              {contactDetails.map(({ icon: Icon, content }, i) => (
                <div key={i} className="flex gap-3.5 items-start">
                  <div className="mt-0.5 w-8 h-8 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-white" strokeWidth={1.5} />
                  </div>
                  <div className="pt-1">{content}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 text-xs text-white">
            <p className="tracking-wide">
              © 2024 Maison Sereno. All Rights Reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy-policy"
                className="hover:text-gray-300 transition-colors duration-200 tracking-wide"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-conditions"
                className="hover:text-gray-300 transition-colors duration-200 tracking-wide"
              >
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
