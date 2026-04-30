"use client"

import Link from "next/link"
import { FaFacebookF, FaTiktok, FaInstagram, FaWhatsapp } from "react-icons/fa"
import { MapPin, Phone, Mail } from "lucide-react"
import Image from "next/image"
import Container from "@/components/ui/container"
import { useHeader } from "@/hooks/public/contact"

const Footer = () => {
  const { data } = useHeader()

  const header = data?.data

  const navLinks = [
    { label: "About Us", href: "/about" },
    { label: "Rooms & Suites", href: "/rooms" },
    { label: "Restaurant & Menu", href: "/menu" },
    { label: "Facilities", href: "/facilities" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ]

  const contactInfo = [
    {
      icon: <MapPin size={16} className="text-[#C9960C] mt-0.5 flex-shrink-0" />,
      text:
        header?.address ||
        "450 Lexicon Avenue, Financial District, New York, NY 10004",
    },
    {
      icon: <Phone size={16} className="text-[#C9960C] flex-shrink-0" />,
      text: header?.phone || "+1 (212) 888-ARCH",
    },
    {
      icon: <Mail size={16} className="text-[#C9960C] flex-shrink-0" />,
      text: header?.email || "concierge@arch-ledger.com",
    },
  ];

  const socialLinks = [
    { icon: <FaFacebookF size={17} />, href: header?.facebook_url || "#" },
    { icon: <FaInstagram size={17} />, href: header?.instagram_url || "#" },
    { icon: <FaTiktok size={17} />, href: header?.twitter_url || "#" },
    { icon: <FaWhatsapp size={17} />, href: "https://wa.me/919876543210" },
  ];

  return (
    <footer className="bg-himalyan-1">

      {/* MAIN FOOTER */}
      <Container extraClasses="py-14 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* BRAND */}
        <div className="flex flex-col gap-5">

          <Image
            src={header?.logo || "/public/HotelLogo.png"}
            alt="Hotel Logo"
            width={100}
            height={100}
            className="w-24 max-w-[120px] object-contain"
            priority
          />

          <p className="text-himalyan-2 text-sm leading-relaxed">
            {header?.tagline || "Defining excellence in luxury hospitality since 1995. A sanctuary for the refined traveler."}
          </p>

          {/* SOCIAL */}
          <div className="flex items-center gap-4 mt-1">
            {socialLinks.length > 0 ? (
              socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  target="_blank"
                  className="text-himalyan-4 hover:text-himalyan-3 transition-colors duration-200 border border-[#FDFDFD]/10 hover:border-himalyan-4 p-2"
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
          <h5 className="text-himalyan-4 text-xs font-semibold tracking-widest uppercase">
            Explore
          </h5>

          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-himalyan-2 text-sm hover:text-himalyan-3 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div className="flex flex-col gap-5">
          <h5 className="text-himalyan-4 text-xs font-semibold tracking-widest uppercase">
            Contact
          </h5>

          <ul className="flex flex-col gap-4">
            {contactInfo.length > 0 ? (
              contactInfo.map((item: any, index) => (
                <li key={index} className="flex text-himalyan-4 items-start gap-3">
                  {item.icon}
                  <span className="text-himalyan-2 text-sm leading-relaxed">
                    {item.text}
                  </span>
                </li>
              ))
            ) : (
              <span className="text-xs text-gray-400">No contact info</span>
            )}
          </ul>
        </div>

      </Container>

      {/* BOTTOM BAR */}
      <div className="border-t border-himalyan-3">
        <Container extraClasses="py-4 flex flex-col md:flex-row items-center justify-between gap-3">

          <p className="text-himalyan-2 text-xs tracking-wide">
            © {new Date().getFullYear()} {header?.site_name || "CLASSICO THEME"}. ALL RIGHT RESERVED
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-himalyan-2 text-xs hover:text-himalyan-3 transition-colors duration-200"
            >
              PRIVACY POLICY
            </Link>

            <Link
              href="#"
              className="text-himalyan-2 text-xs hover:text-himalyan-3 transition-colors duration-200"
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