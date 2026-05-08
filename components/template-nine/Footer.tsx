import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

const navLinks = [
  { label: "About Us", href: "/about" },
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Restaurant & Menu", href: "/restaurant" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "TikTok", href: "https://tiktok.com" },
  { label: "Whatsapp", href: "https://whatsapp.com" },
];

export default function FooterDarbar() {
  return (
    <footer className="bg-red-700">

      {/* ─── Brand Name ─── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-6 text-center">
        <h2
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-white text-3xl md:text-4xl font-light tracking-wide"
        >
          Hotel Darbar
        </h2>
      </div>

      {/* Divider */}
      <div className="border-t border-white/25" />

      {/* ─── Main Grid ─── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Tagline */}
          <div className="lg:col-span-1">
            <p className="text-white/80 text-sm leading-relaxed max-w-[260px]">
              Defining excellence in luxury hospitality since 1995. A sanctuary for the refined traveler.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-[0.2em] uppercase mb-6">
              Explore
            </h4>
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/75 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-[0.2em] uppercase mb-6">
              Contact
            </h4>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white/70 shrink-0 mt-0.5" />
                <span className="text-white/75 text-sm leading-relaxed">
                  Kathmandu, Nepal
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-white/70 shrink-0" />
                <a
                  href="tel:+97712345678"
                  className="text-white/75 text-sm hover:text-white transition-colors"
                >
                  +977 1 234 5678
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-white/70 shrink-0" />
                <a
                  href="mailto:himalaya@company.com"
                  className="text-white/75 text-sm hover:text-white transition-colors"
                >
                  himalaya@company.com
                </a>
              </div>
            </div>
          </div>

          {/* Follow Us On */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-[0.2em] uppercase mb-6">
              Follow Us On
            </h4>
            <ul className="flex flex-col gap-4">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/75 text-sm hover:text-white transition-colors duration-200"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/25" />

      {/* ─── Bottom Bar ─── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-center">
        <p className="text-white/60 text-xs">
          © {new Date().getFullYear()}.All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="/privacy"
            className="text-white/60 text-xs hover:text-white transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="text-white/60 text-xs hover:text-white transition-colors"
          >
            Terms & Conditions
          </Link>
        </div>
      </div>

    </footer>
  );
}