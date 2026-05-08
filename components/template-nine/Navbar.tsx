"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

type NavbarProps = {
  transparent?: boolean;
};

const navLinks = [
  { label: "About Us", href: "/about" },
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Restaurant & Menu", href: "/restaurant" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar({ transparent = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <nav className="flex items-center justify-between px-6 lg:px-10 h-[72px]">

        {/* Logo */}
        <Link
          href="/"
          className="text-white text-lg font-semibold tracking-wide whitespace-nowrap"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Hotel Darbar
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-white/90 text-sm font-light tracking-wide hover:text-white transition-colors duration-200"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Book Now CTA */}
        <Link
          href="/booking"
          className="hidden lg:flex items-center justify-center bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-[0.15em] uppercase px-7 h-[72px] transition-colors duration-200 whitespace-nowrap"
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
              className="text-white/85 text-sm font-light tracking-wide hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/booking"
            onClick={() => setMobileOpen(false)}
            className="mt-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-[0.15em] uppercase text-center py-4 transition-colors"
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
}