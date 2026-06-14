import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { useAppSelector } from "@/store/hooks";

const navLinks = [
  { label: "About Us", href: "/aboutus" },
  { label: "Rooms & Suites", href: "/hotelrooms" },
  { label: "Restaurant & Menu", href: "/menu" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

export default function FooterDarbar() {

  const { contact_info, header_and_hero } = useAppSelector(
    (state) => state.websiteContent,
  );

  const socialLinks = [
    { label: "Facebook", href: contact_info?.facebook_link ?? "#" },
    { label: "Instagram", href: contact_info?.insta_link ?? "#" },
    { label: "TikTok", href: contact_info?.tiktok_link ?? "#" },
    { label: "Whatsapp", href: contact_info?.whatsapp_link ?? "#" },
  ]

  return (
    <footer className="bg-light-4">

      {/* ─── Brand Name ─── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-6 text-center">
        <h2
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-neutral-1 text-3xl md:text-4xl font-light tracking-wide"
        >
          {header_and_hero?.title}
        </h2>
      </div>

      {/* Divider */}
      <div className="border-t border-neutral-1" />

      {/* ─── Main Grid ─── */}
      <div className="max-w-7xl mx-auto py-8">
        <div className="grid grid-cols-1 [17px]:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-20">

          {/* Tagline */}
          <div className="lg:col-span-1">
            <p className="text-neutral-1/80 text-lg leading-relaxed ml-6]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {header_and_hero?.sub_title}
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-neutral-1 text-xs font-bold tracking-[0.2em] uppercase mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Explore
            </h4>
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-neutral-1/75 text-[17px] hover:text-neutral-1 transition-colors duration-200"
                    style={{ fontFamily: "'Cormorant Garamond'" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-neutral-1 text-xs font-bold tracking-[0.2em] uppercase mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Contact
            </h4>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-neutral-1/70 shrink-0 mt-0.5" />
                <span className="text-neutral-1/75 text-[17px] leading-relaxed"
                  style={{ fontFamily: "'Cormorant Garamond'" }}>
                  {contact_info?.address1}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-neutral-1/70 shrink-0" />
                <a
                  href="tel:+97712345678"
                  className="text-neutral-1/75 text-[17px] hover:text-neutral-1 transition-colors"
                  style={{ fontFamily: "'Cormorant Garamond'" }}>
                  {contact_info?.phone_number1}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-neutral-1/70 shrink-0" />
                <a
                  href={`mailto:${contact_info?.email1}`}
                  className="text-neutral-1/75 text-[17px] hover:text-neutral-1 transition-colors"
                  style={{ fontFamily: "'Cormorant Garamond'" }}>
                  {contact_info?.email1}
                </a>
              </div>
            </div>
          </div>

          {/* Follow Us On */}
          <div>
            <h4 className="text-neutral-1 text-xs font-bold tracking-[0.2em] uppercase mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Follow Us On
            </h4>
            <ul className="flex flex-col gap-4">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-1/75 text-[17px] hover:text-neutral-1 transition-colors duration-200"
                    style={{ fontFamily: "'Cormorant Garamond'" }}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-neutral-1" />

      {/* ─── Bottom Bar ─── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex  [17px]:flex-row items-center justify-center gap-4 [17px]:gap-8 text-center">
        <p className="text-neutral-1/60 text-[14px]"
          style={{ fontFamily: "'Cormorant Garamond'" }}>
          © {new Date().getFullYear()}.All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="/privacy-policy"
            className="text-neutral-1/60 text-[14px] hover:text-neutral-1 transition-colors"
            style={{ fontFamily: "'Cormorant Garamond'" }}>
            Privacy Policy
          </Link>
          <Link
            href="/terms-conditions"
            className="text-neutral-1/60 text-[14px] hover:text-neutral-1 transition-colors"
            style={{ fontFamily: "'Cormorant Garamond'" }}>
            Terms & Conditions
          </Link>
        </div>
      </div>

    </footer>
  );
}