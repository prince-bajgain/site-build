"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

type NavbarProps = {
  transparent?: boolean;
};


const navLinks = [
  { label: "About Us", href: "/aboutus" },
  { label: "Rooms & Suites", href: "/hotelrooms" },
  { label: "Restaurant & Menu", href: "/menu" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar({ }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const { header_and_hero } = useAppSelector(
    (state) => state.websiteContent,
  );

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <nav className="flex items-center justify-between px-6 lg:px-10 h-18">

        {/* Logo */}
        <Link
          href="/"
          className="text-neutral-1 text-lg md:text-xl font-bold tracking-wide whitespace-nowrap"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {header_and_hero?.logo && (
            <Image
              src={getImageUrl(header_and_hero.logo)}
              alt={header_and_hero.title ?? "Hotel Logo"}
              width={50}
              height={30}
              unoptimized
              className="w-24 max-w-30 h-17 object-contain"
              priority
            />
          )}
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={`text-sm font-light tracking-wide transition-colors duration-200 hover:text-red-500 hover:underline hover:decoration-red-500 underline-offset-4 ${pathname === link.href ? "text-red-500" : "text-white/90"
                  }`}
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Book Now CTA */}
        <Link
          href="/booking"
          className="hidden lg:flex items-center justify-center bg-light-4 text-neutral-1 text-xs tracking-[0.15em] uppercase p-4 transition-colors duration-200 whitespace-nowrap"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Book Now
        </Link>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-black/90 backdrop-blur-sm px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`text-sm font-light tracking-wide transition-colors hover:text-red-500 hover:underline hover:decoration-red-500 underline-offset-4 ${pathname === link.href ? "text-red-500" : "text-white/85"
                }`}
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/booking"
            onClick={() => setMobileOpen(false)}
            className="mt-2 bg-light-4 text-neutral-1  text-xs font-bold tracking-[0.15em] uppercase text-center py-4 transition-colors"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
}