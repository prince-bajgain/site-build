"use client"
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

import Link from "next/link"
import { FaFacebookF, FaTiktok, FaInstagram, FaWhatsapp } from "react-icons/fa"
import { MapPin, Phone, Mail } from "lucide-react"
import Image from "next/image"
import Container from "@/components/ui/container"
import { getImageUrl } from "@/utils/getImageUrl"
import { useAppSelector } from "@/store/hooks";

const Footer = () => {
  const { contact_info, header_and_hero } = useAppSelector(
    (state) => state.websiteContent,
  );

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
      icon: <MapPin size={16} className="text-accent/80 mt-0.5 shrink-0" />,
      text: contact_info?.address1,
    },
    {
      icon: <Phone size={16} className="text-accent/80 shrink-0" />,
      text: contact_info?.phone_number1,
    },
    {
      icon: <Mail size={16} className="text-accent/80 shrink-0" />,
      text: contact_info?.email1,
    },
  ];

  const socialLinks = [
    { icon: <FaFacebookF size={17} />, href: contact_info?.facebook_link || "#" },
    { icon: <FaInstagram size={17} />, href: contact_info?.insta_link || "#" },
    { icon: <FaTiktok size={17} />, href: contact_info?.tiktok_link || "#" },
    { icon: <FaWhatsapp size={17} />, href: contact_info?.whatsapp_link || "#" },
  ];

  return (
    <footer className="bg-background">
      <div className="border-t border-accent/20">

        {/* MAIN FOOTER */}
        <div className="py-14 max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">


          {/* BRAND */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="w-fit">
              <Image
                src={getImageUrl(header_and_hero?.logo)}
                alt="Hotel Logo"
                width={100}
                height={100}
                className="w-24 max-w-30 object-contain brightness-0 invert"
                priority
              />
            </Link>

            <p className={`${inter.className} text-accent/60 text-sm leading-relaxed`}>
              {contact_info?.short_info || ""}
            </p>

            {/* SOCIAL */}
            <div className="flex items-center gap-4 mt-1">
              {socialLinks.length > 0 ? (
                socialLinks.map((social, index) => (
                  <Link
                    key={index}
                    href={social.href}
                    target="_blank"
                    className="text-accent/80 hover:text-accent transition-colors duration-200 border border-accent/20 hover:border-accent p-2"
                  >
                    {social.icon}
                  </Link>
                ))
              ) : (
                <span className="text-xs text-accent">No social links</span>
              )}
            </div>
          </div>

          {/* EXPLORE */}
          <div className="flex flex-col gap-5">
            <h5 className={` ${inter.className} text-accent text-xs font-semibold tracking-widest uppercase`}>
              Explore
            </h5>

            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`${inter.className} text-accent/80 text-[14px] hover:text-accent transition-colors duration-200`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="flex flex-col gap-5">
            <h5 className={`${inter.className} text-accent text-xs font-semibold tracking-widest uppercase`}>
              Contact
            </h5>

            <ul className="flex flex-col gap-4">
              {contactDetails.length > 0 ? (
                contactDetails.map((item: any, index) => (
                  <li key={index} className="flex text-accent items-start gap-3">
                    {item.icon}
                    <span className={` ${inter.className} text-accent/80 text-[14px] leading-relaxed`}>
                      {item.text}
                    </span>
                  </li>
                ))
              ) : (
                <span className="text-xs text-accent">No contact info</span>
              )}
            </ul>
          </div>

        </div>
      </div>
      {/* BOTTOM BAR */}
      <div className="border-t border-accent/20">
        <Container extraClasses="py-4 flex flex-col md:flex-row items-center justify-between gap-3">

          <p className={`${inter.className} text-accent/60 text-xs tracking-wide`}>
            © {new Date().getFullYear()} {header_and_hero?.title}. ALL RIGHT RESERVED
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="privacy-policy"
              className={` ${inter.className} text-accent/80 text-xs hover:text-accent transition-colors duration-200`}
            >
              PRIVACY POLICY
            </Link>

            <Link
              href="terms-conditions"
              className={` ${inter.className} text-accent/80 text-xs hover:text-accent transition-colors duration-200`}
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