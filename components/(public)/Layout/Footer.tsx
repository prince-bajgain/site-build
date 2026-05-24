"use client"

import Link from "next/link"
import { FaFacebookF, FaTiktok, FaInstagram, FaWhatsapp } from "react-icons/fa"
import { MapPin, Phone, Mail } from "lucide-react"
import Image from "next/image"
import Container from "@/components/ui/container"
import { useGetContactInfo } from "@/hooks/public/contact"
import { useHeroHeader } from "@/hooks/public/hero_header"

const Footer = () => {
  const { data: contactInfoData } = useGetContactInfo();

  const { data: headerData } = useHeroHeader();
  const header = headerData;
  const contactInfo = contactInfoData?.data;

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
    <footer className="bg-primary-12">

      {/* MAIN FOOTER */}
      <Container extraClasses="py-14 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* BRAND */}
        <div className="flex flex-col gap-5">

          <Image
            src={header?.logo || "/public/HotelLogo.png"}
            alt="Hotel Logo"
            width={120}
            height={80}
            className="w-24 md:w-28 object-contain"
            priority
          />

          <p className="text-[#FDFDFD] text-[14px] md:text-[15px] leading-relaxed">
            {contactInfo?.short_info || "Defining excellence in luxury hospitality since 1995. A sanctuary for the refined traveler."}
          </p>

          {/* SOCIAL */}
          <div className="flex items-center gap-4 mt-1">
            {socialLinks.length > 0 ? (
              socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  target="_blank"
                  className="text-[#FDFDFD] hover:text-[#C9960C] transition-colors duration-200 border border-[#FDFDFD]/10 hover:border-[#C9960C] p-2 text-[14px] md:text-[15px] leading-relaxed"
                >
                  {social.icon}
                </Link>
              ))
            ) : (
              <span className="text-xs text-gray-400">No social links</span>
            )}
          </div>
        </div>

        {/* EXPLORE */}
        <div className="flex flex-col gap-5">
          <h5 className="text-[#C9960C] text-sm font-semibold tracking-widest uppercase">
            Explore
          </h5>
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-[#FDFDFD] text-[14px] md:text-[15px] font-medium hover:text-[#C9960C] transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div className="flex flex-col gap-5">
          <h5 className="text-[#C9960C] text-sm font-semibold tracking-widest uppercase">
            Contact
          </h5>

          <ul className="flex flex-col gap-5">
            {contactDetails.length > 0 ? (
              contactDetails.map((item: any, index) => (
                <li
                  key={index}
                  className="flex items-start gap-4 text-[14px] md:text-[16px]"
                >
                  <span className="mt-1 [&_svg]:w-5 [&_svg]:h-5 md:[&_svg]:w-6 md:[&_svg]:h-6 text-[#C9960C]">
                    {item.icon}
                  </span>

                  <span className="text-[#FDFDFD] text-[14px] md:text-[15px] leading-relaxed">
                    {item.text}
                  </span>
                </li>
              ))
            ) : (
              <span className="text-sm text-gray-400">
                No contact info
              </span>
            )}
          </ul>
        </div>

      </Container>

      {/* BOTTOM BAR */}
      <div className="border-t border-[#C9960C]/20 font-bold">
        <Container extraClasses="py-4 flex flex-col md:flex-row items-center justify-between gap-3">

          <p className="text-[#FDFDFD] text-xs tracking-wide">
            © {new Date().getFullYear()} {header?.title || "CLASSICO THEME"}. ALL RIGHT RESERVED
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-[#FDFDFD] text-xs hover:text-[#C9960C] transition-colors duration-200"
            >
              PRIVACY POLICY
            </Link>

            <Link
              href="/terms-conditions"
              className="text-[#FDFDFD] text-xs hover:text-[#C9960C] transition-colors duration-200"
            >
              TERMS & CONDITIONS
            </Link>
          </div>

        </Container>
      </div>

    </footer>
  )
}

export default Footer