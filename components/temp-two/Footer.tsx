"use client"
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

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
      icon: <MapPin size={16} className="text-background/80 mt-0.5 shrink-0" />,
      text:
        contactInfo?.address1 ||
        "450 New York, Financial District, New York, NY 10004",
    },
    {
      icon: <Phone size={16} className="text-background/80 shrink-0" />,
      text: contactInfo?.phone_number1 || "+1 (212) 888-ARCH",
    },
    {
      icon: <Mail size={16} className="text-background/80 shrink-0" />,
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
    <footer className="bg-foreground">
      <div className="border-t border-foreground/20">

        {/* MAIN FOOTER */}
        <Container extraClasses="py-14 grid grid-cols-1 md:grid-cols-3 gap-12">


          {/* BRAND */}
          <div className="flex flex-col gap-5">

            <Image
              src={header?.logo || "/public/Logo.png"}
              alt="Hotel Logo"
              width={100}
              height={100}
              className="w-24 max-w-30 object-contain"
              priority
            />

            <p className={`${inter.className} text-background/50 text-sm leading-relaxed`}>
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
                    className="text-background hover:text-background/50 transition-colors duration-200 border border-background/50 hover:border-background/40 p-2"
                  >
                    {social.icon}
                  </Link>
                ))
              ) : (
                <span className="text-xs text-background">No social links</span>
              )}
            </div>
          </div>

          {/* EXPLORE */}
          <div className="flex flex-col gap-5">
            <h5 className={` ${inter.className} text-background/80 text-xs font-semibold tracking-widest uppercase`}>
              Explore
            </h5>

            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`${inter.className} text-background/80 text-[14px] hover:text-background transition-colors duration-200`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="flex flex-col gap-5">
            <h5 className={`${inter.className} text-background/80 text-xs font-semibold tracking-widest uppercase`}>
              Contact
            </h5>

            <ul className="flex flex-col gap-4">
              {contactDetails.length > 0 ? (
                contactDetails.map((item: any, index) => (
                  <li key={index} className="flex text-background items-start gap-3">
                    {item.icon}
                    <span className={` ${inter.className} text-background/80 text-[14px] leading-relaxed`}>
                      {item.text}
                    </span>
                  </li>
                ))
              ) : (
                <span className="text-xs text-background">No contact info</span>
              )}
            </ul>
          </div>

        </Container>
      </div>
      {/* BOTTOM BAR */}
      <div className="border-t border-foreground/20 ">
        <Container extraClasses="py-4 flex flex-col md:flex-row items-center justify-between gap-3">

          <p className={`${inter.className} text-background/80 text-xs tracking-wide`}>
            © {new Date().getFullYear()} {header?.title || "CLASSICO THEME"}. ALL RIGHT RESERVED
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="privacy-policy"
              className={` ${inter.className} text-background/80 text-xs hover:text-himalyan-3 transition-colors duration-200`}
            >
              PRIVACY POLICY
            </Link>

            <Link
              href="terms-conditions"
              className={` ${inter.className} text-background/80 text-xs hover:text-himalyan-3 transition-colors duration-200`}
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