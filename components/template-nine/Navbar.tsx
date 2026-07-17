"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Home } from "lucide-react";
import { useAppSelector } from "@/store/hooks";

type NavbarProps = {
  transparent?: boolean;
};

const navLinks = [
  { label: "Home", href: "/", icon: Home },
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

  const isRoomSinglePage = /^\/hotelrooms\/[^/]+$/.test(pathname);
  const isBookingConfirmationPage = pathname === "/booking/BookingConformation";
  const isRedNavbar = isRoomSinglePage || isBookingConfirmationPage;

  // Close menu whenever the route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`absolute top-0 left-0 right-0 z-50 ${isRedNavbar ? "bg-secondary" : ""
        }`}
    >
      <nav className="container flex items-center justify-between h-18">
        {/* Logo */}
        <Link
          href="/"
          className="text-white text-lg md:text-xl font-bold tracking-wide whitespace-nowrap"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {header_and_hero?.title}
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks
            .filter((link) => link.label !== "Home")
            .map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`text-sm font-light tracking-wide transition-colors duration-200 hover:text-secondary underline-offset-4 ${pathname === link.href ? "text-secondary/70 underline" : "text-white"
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
          className="hidden lg:flex items-center justify-center bg-secondary text-neutral-1 text-xs tracking-[0.15em] uppercase p-4 transition-colors duration-200 whitespace-nowrap"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Book Now
        </Link>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden text-white p-2"
          aria-label="Open menu"
          aria-expanded={mobileOpen}
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Backdrop */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`lg:hidden fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        className={`lg:hidden fixed top-0 right-0 z-50 h-dvh w-[62%] max-w-sm bg-secondary shadow-2xl transition-transform duration-300 ease-out flex flex-col ${mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 h-18 border-b border-white/10">
          <span
            className="text-white text-lg font-bold tracking-wide"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Menu
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            className="text-white p-2"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        {/* Links */}
        <ul className="flex flex-col px-6 py-6 gap-1 overflow-y-auto">
          {navLinks.map((link, i) => {
            const Icon = link.icon;
            return (
              <li
                key={link.label}
                className={`transition-all duration-300 ease-out ${mobileOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                  }`}
                style={{ transitionDelay: mobileOpen ? `${80 + i * 45}ms` : "0ms" }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 py-3 text-base tracking-wide border-b border-white/5 transition-colors ${pathname === link.href ? "text-secondary" : "text-white/90 hover:text-secondary"
                    }`}
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {Icon && <Icon size={16} className="opacity-70" />}
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA pinned at bottom */}
        <div className="mt-auto px-6 pb-8 pt-4">
          <Link
            href="/booking"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center bg-white text-secondary text-xs font-bold tracking-[0.15em] uppercase text-center py-4 transition-colors hover:bg-white/90"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}