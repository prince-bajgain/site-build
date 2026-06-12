import Link from "next/link"
import { FaFacebookF, FaTiktok, FaInstagram, FaWhatsapp } from "react-icons/fa"
import { MapPin, Phone, Mail } from "lucide-react"
import Image from "next/image"
import Container from "../ui/container"
import { useGetContactInfo } from "@/hooks/public/contact"
import { useHeroHeader } from "@/hooks/public/hero_header"


const Footer = () => {

  const { data: contactInfoData } = useGetContactInfo();
  console.log(contactInfoData);
  

  const { data: headerData } = useHeroHeader();
  const header = headerData;
  const contactInfo = contactInfoData?.data;
  
  const navLinks = [
    { label: "About Us", href: "/about" },
    { label: "Rooms & Suites", href: "/rooms" },
    { label: "Restaurant & Menu", href: "/menu" },
    { label: "Facilities", href: "/facilities" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ]

  const contactDetails = [
    {
      icon: <MapPin size={16} className="text-primary mt-0.5 shrink-0" />,
      text: contactInfo?.address1 ||
        "450 Lexicon Avenue, Financial District, New York, NY 10004",
    },
    {
      icon: <Phone size={16} className="text-primary shrink-0" />,
      text: contactInfo?.phone_number1 ||"+1 (212) 888-ARCH",
    },
    {
      icon: <Mail size={16} className="text-primary shrink-0" />,
      text: contactInfo?.email1 || "concierge@arch-ledger.com",
    },
  ]

  const socialLinks = [
    { icon: <FaFacebookF size={17} />, href: contactInfo?.facebook_link || "#" },
    { icon: <FaInstagram size={17} />, href: contactInfo?.insta_link || "#" },
    { icon: <FaTiktok size={17} />, href: contactInfo?.tiktok_link || "#" },
    { icon: <FaWhatsapp size={17} />, href: contactInfo?.whatsapp_link || "#" },
  ];

  return (
    <footer className="bg-foreground/90">

      {/* MAIN FOOTER */}
      <Container extraClasses="py-14 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* BRAND */}
        <div className="flex flex-col gap-5">

          <Image
            src={header?.logo || "/public/HotelLogo.png"}
            alt="Hotel Logo"
            width={100}
            height={100}
            className="w-24 max-w-30 object-contain"
            priority
          />

          <p className=" text-background text-sm leading-relaxed">
            {contactInfo?.short_info}
            
            {/* A sanctuary for the refined traveler. */}
          </p>

          {/* SOCIAL */}
          <div className="flex items-center gap-4 mt-1">
            {socialLinks.map((social, index) => (
              <Link
                key={index}
                href={social.href}
                 target="_blank"
                 rel="noopener noreferrer"
                className="text-background hover:text-primary transition-colors duration-200 border border-foreground/90 hover:border-primary p-2"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </div>

        {/* EXPLORE */}
        <div className="flex flex-col gap-5">
          <h5 className="text-primary text-xs font-semibold tracking-widest uppercase">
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

        {/* CONTACT */}
        <div className="flex flex-col gap-5">
          <h5 className="text-primary text-xs font-semibold tracking-widest uppercase">
            Contact
          </h5>

          <ul className="flex flex-col gap-4">
            {contactDetails.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                {item.icon}
                <span className="text-background text-sm leading-relaxed">
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

      </Container>

      {/* BOTTOM BAR */}
      <div className="border-t border-foreground/80 font-bold">
        <Container extraClasses="py-4 flex flex-col md:flex-row items-center justify-between gap-3">

          <p className="text-background text-xs tracking-wide">
            © {new Date().getFullYear()} {header?.title }. ALL RIGHT RESERVED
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