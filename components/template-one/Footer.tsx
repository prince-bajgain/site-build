import Link from "next/link"
import { FaFacebookF, FaTiktok, FaInstagram, FaWhatsapp } from "react-icons/fa"
import { MapPin, Phone, Mail } from "lucide-react"
import Image from "next/image"
import Container from "../ui/container"
import { useAppSelector } from "@/store/hooks"
import { getImageUrl } from "@/utils/getImageUrl"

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
      icon: <MapPin size={16} className="text-secondary mt-0.5 shrink-0" />,
      text: contact_info?.address1,
    },
    {
      icon: <Phone size={16} className="text-secondary shrink-0" />,
      text: contact_info?.phone_number1,
    },
    {
      icon: <Mail size={16} className="text-secondary shrink-0" />,
      text: contact_info?.email1,
    },
  ]

  const socialLinks = [
    { icon: <FaFacebookF size={17} />, href: contact_info?.facebook_link ?? "#" },
    { icon: <FaInstagram size={17} />, href: contact_info?.insta_link ?? "#" },
    { icon: <FaTiktok size={17} />, href: contact_info?.tiktok_link ?? "#" },
    { icon: <FaWhatsapp size={17} />, href: contact_info?.whatsapp_link ?? "#" },
  ]

  return (
    <footer className="bg-foreground border-t border-background/10">
      <div className=" container py-14 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex flex-col gap-5">
          {header_and_hero?.logo && (
            <Link href="/" className="w-fit">
              <Image
                src={getImageUrl(header_and_hero.logo)}
                alt={header_and_hero.title ?? "Hotel Logo"}
                width={100}
                height={100}
                unoptimized
                className="w-24 max-w-30 h-13 object-contain cursor-pointer"
                priority
              />
            </Link>
          )}
          {header_and_hero?.sub_title && (
            <p className="text-background text-sm leading-relaxed">
              {header_and_hero.sub_title}
            </p>
          )}
          <div className="flex items-center gap-4 mt-1">
            {socialLinks.map((social, index) => (
              <Link
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-background hover:text-primary transition-colors duration-200 border border-primary/90 hover:border-primary p-2"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <h5 className="text-secondary text-xs font-semibold tracking-widest uppercase">
            Explore
          </h5>
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-background text-sm hover:text-primary transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-5">
          <h5 className="text-secondary text-xs font-semibold tracking-widest uppercase">
            Contact
          </h5>
          <ul className="flex flex-col gap-4">
            {contactDetails.map((item, index) => (
              <li key={index} className="flex text-secondary items-start gap-3">
                {item.icon}
                <span className="text-background text-sm leading-relaxed">
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary/80 font-bold">
        <Container extraClasses="py-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-background text-xs tracking-wide">
            © {new Date().getFullYear()} {header_and_hero?.title}. ALL RIGHTS RESERVED
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-background text-xs hover:text-primary transition-colors duration-200"
            >
              PRIVACY POLICY
            </Link>
            <Link
              href="/terms-conditions"
              className="text-background text-xs hover:text-primary transition-colors duration-200"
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