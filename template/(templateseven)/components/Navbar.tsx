"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import { cn } from "@/lib/utils";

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
      if (window.scrollY > 40) {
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
  const logoPath = header_and_hero?.logo;

  return (
    <>
      <header className="fixed top-0 left-0 bg-white py-6 right-0 z-40 transition-all duration-300">
        <div className="container mx-auto flex items-center justify-between">
          
          <Link href="/" className="flex items-center gap-2 select-none shrink-0">
            {logoPath ? (
              <img
                src={getImageUrl(logoPath)}
                alt={hotelName || "Logo"}
                className="h-10 w-auto object-contain max-h-12"
              />
            ) : (
              <span
                className="text-2xl text-primary font-bold tracking-tight uppercase"
              >
                {hotelName}
              </span>
            )}
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href === "/hotelrooms" && pathname.startsWith("/hotelrooms/"));
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "text-[15px] font-normal transition-colors duration-200 hover:opacity-90",
                    isActive ? "text-primary" : "text-accent"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block shrink-0">
            <Link
              href="/booking"
              className="px-8 py-4 rounded-md text-white bg-secondary text-sm font-semibold transition-all hover:opacity-95"
            >
              Book Now
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(true)}
            className="lg:hidden text-slate-700 hover:text-slate-900 transition-colors p-2 -mr-2 cursor-pointer focus:outline-none"
            aria-label="Open menu"
          >
            <Menu size={24} strokeWidth={2} />
          </button>

        </div>
      </header>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs transition-opacity duration-300 lg:hidden"
        />
      )}

      <div
        className={cn(
          "fixed top-0 bottom-0 right-0 z-50 w-full max-w-xs bg-white shadow-2xl flex flex-col p-6 transition-transform duration-300 ease-in-out border-l border-slate-100 lg:hidden",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between pb-5 border-b border-slate-100 mb-6">
          <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2">
            {logoPath ? (
              <img
                src={getImageUrl(logoPath)}
                alt={hotelName || "Logo"}
                className="h-8 w-auto object-contain"
              />
            ) : (
              <span
                className="text-lg font-medium text-primary tracking-tight uppercase"
              >
                {hotelName || "Vista Resort"}
              </span>
            )}
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1"
            aria-label="Close menu"
          >
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        <nav className="flex flex-col gap-5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href === "/hotelrooms" && pathname.startsWith("/hotelrooms/"));
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-base font-semibold transition-colors duration-200",
                  isActive ? "text-primary" : "text-accent"
                )}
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
            className="bg-secondary block text-center text-white text-sm font-semibold py-3 rounded-md shadow-md transition-all hover:opacity-95"
          >
            Book Now
          </Link>
        </div>

        {contact_info && (
          <div className="mt-auto pt-6 border-t border-slate-100 text-xs text-slate-400 space-y-1.5">
            {contact_info.address1 && <p>{contact_info.address1}</p>}
            {contact_info.phone_number1 && <p>{contact_info.phone_number1}</p>}
            {contact_info.email1 && <p>{contact_info.email1}</p>}
          </div>
        )}
      </div>
    </>
  );
}