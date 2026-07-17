"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useAppSelector } from "@/store/hooks";

const navLinks = [
  { label: "About Us", href: "/aboutus" },
  { label: "Rooms & Suites", href: "/hotelrooms" },
  { label: "Restaurant & Menu", href: "/menu" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const { header_and_hero, contact_info } = useAppSelector(
    (state) => state.websiteContent
  );

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const hotelName = header_and_hero?.title;

  const isSpecialPage = pathname === "/terms-conditions" || pathname === "/privacy-policy";

  const headerBg = isSpecialPage
    ? "bg-secondary/90 backdrop-blur-md shadow-lg"
    : (scrolled ? "bg-black/65 backdrop-blur-md shadow-lg" : "bg-transparent");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-5 ${headerBg}`}
      >
        <div className="container flex items-center justify-between">

          <div className="hidden md:flex items-center justify-between w-full">
            <button
              onClick={() => setIsOpen(true)}
              className="text-white hover:text-white/80 transition-colors p-2 -ml-2 cursor-pointer focus:outline-none"
              aria-label="Open menu"
            >
              <Menu size={28} strokeWidth={1.5} />
            </button>

            <div className="absolute left-1/2 transform -translate-x-1/2">
              <Link
                href="/"
                className="text-2xl font-medium tracking-widest text-white hover:opacity-90 transition-opacity uppercase"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {hotelName}
              </Link>
            </div>

            <Link
              href="/booking"
              className={`text-xs tracking-widest font-semibold uppercase px-8 py-3.5 transition-colors duration-200 ${
                isSpecialPage
                  ? "bg-white text-secondary hover:bg-white/90"
                  : "bg-secondary text-white hover:bg-secondary/95"
              }`}
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Book Now
            </Link>
          </div>

          <div className="flex md:hidden items-center justify-between w-full">
            <Link
              href="/"
              className="text-xl font-medium tracking-widest text-white hover:opacity-90 transition-opacity uppercase"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {hotelName}
            </Link>

            <button
              onClick={() => setIsOpen(true)}
              className="text-white hover:text-white/80 transition-colors p-2 -mr-2 cursor-pointer focus:outline-none"
              aria-label="Open menu"
            >
              <Menu size={26} strokeWidth={1.5} />
            </button>
          </div>

        </div>
      </header>

      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs z-50 transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
      />

      <div
        className={`fixed top-0 bottom-0 z-50 w-full max-w-sm bg-[#0d0d0d] border-white/10 text-white flex flex-col p-8 transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full md:-translate-x-full"
          } right-0 md:left-0 md:right-auto border-l md:border-r md:border-l-0`}
      >
        <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="text-lg font-medium tracking-widest uppercase"
          >
            {hotelName}
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/60 hover:text-white transition-colors p-1"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href === "/hotelrooms" && pathname.startsWith("/hotelrooms/"));
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-xl font-light tracking-wide transition-colors duration-200 ${isActive ? "text-secondary" : "text-white/80 hover:text-white"
                  }`}
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8">
          <Link
            href="/booking"
            onClick={() => setIsOpen(false)}
            className="block text-center bg-secondary text-white text-xs tracking-widest font-semibold uppercase py-4 hover:bg-secondary/90 transition-colors duration-200"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            Book Now
          </Link>
        </div>

        {contact_info && (
          <div className="mt-auto pt-6 border-t border-white/10 text-xs text-white/50 space-y-1">
            {contact_info.address1 && <p>{contact_info.address1}</p>}
            {contact_info.phone_number1 && <p>{contact_info.phone_number1}</p>}
            {contact_info.email1 && <p>{contact_info.email1}</p>}
          </div>
        )}
      </div>
    </>
  );
}
