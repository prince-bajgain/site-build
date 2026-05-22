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

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
  </svg>
);

export default function HimalayaFooter() {
  return (
    <footer className="bg-[#3D3028]">
      {/* ─── Main Content ─── */}
      <div className="max-w-7xl mx-auto py-16 px-4">

        {/* Changed Grid → Flex */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-between items-start gap-12 lg:gap-8">

          {/* ─── Brand Column ─── */}
          <div className="flex flex-col gap-6 flex-1 min-w-65">
            {/* Logo box */}
            <div className="inline-block border border-white/40 px-5 py-2.5 w-fit">
              <span
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-white text-lg font-light tracking-[0.35em] uppercase"
              >
                Himalaya
              </span>
            </div>

            {/* Tagline */}
            <p className="text-white/55 text-lg leading-relaxed max-w-85"
             style={{ fontFamily: "'Cormorant Garamond', serif" }}>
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

            <h4 className="text-[12px] font-semibold tracking-[0.22em] uppercase text-white/50 mb-4"
             style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Explore
            </h4>

            <ul className="flex flex-col gap-4 items-center">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/75 text-[16px] hover:text-white transition-colors duration-200"
                     style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ─── Contact ─── */}
          <div className="flex flex-col flex-1 min-w-65 items-center text-center">

            <h4 className="text-[12px] font-semibold tracking-[0.22em] uppercase text-white/50 mb-4"
             style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Contact
            </h4>

            <div className="flex flex-col gap-6 items-center">

              <div className="flex items-center gap-4">
                <MapPin className="w-4 h-4 text-white/50 shrink-0" />
                <span className="text-white/75 text-[16px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Kathmandu, Nepal
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="w-4 h-4 text-white/50 shrink-0" />
                <a
                  href="tel:+97712345678"
                  className="text-white/75 text-[16px] hover:text-white transition-colors"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  +977 1 234 5678
                </a>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="w-4 h-4 text-white/50 shrink-0" />
                <a
                  href="mailto:himalaya@company.com"
                  className="text-white/75 text-[16px] hover:text-white transition-colors"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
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