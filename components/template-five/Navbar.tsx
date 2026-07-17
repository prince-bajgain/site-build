"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/store/hooks";

const navLinks = [
  { href: "/aboutus", label: "About Us" },
  { href: "/hotelrooms", label: "Rooms & Suites" },
  { href: "/menu", label: "Restaurant & Menu" },
  { href: "/facilities", label: "Facilities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const mobileNavLinks = [{ href: "/", label: "Home" }, ...navLinks];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { header_and_hero } = useAppSelector(
    (state) => state.websiteContent,
  );
  const pathname = usePathname();

  const currentPage = navLinks.find((link) => link.href === pathname);


  return (
    <>
      <header className="bg-primary fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto py-4">
          <div className="hidden md:flex flex-col items-center gap-4">
            <Link
              href={"/"}
              className="text-4xl italic font-light tracking-wide text-white"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {header_and_hero?.title}
            </Link>
            <nav className="flex gap-8 justify-center text-sm tracking-wide">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`transition-colors ${pathname === href
                    ? "text-white border-b border-white pb-0.5"
                    : "text-white hover:text-gray-300"
                    }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex md:hidden items-center justify-between">
            <h1
              className="text-2xl italic font-light tracking-wide text-white"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {header_and_hero?.title}
            </h1>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="text-white p-1"
            >
              {open ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>

          {!open && currentPage && (
            <div className="flex md:hidden items-center gap-1.5 mt-2 text-xs text-gray-500">
              <Link href="/" className="hover:text-gray-300 transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-white">{currentPage.label}</span>
            </div>
          )}
        </div>
        {open && (
          <div className="md:hidden border-t border-gray-800">
            <nav className="flex flex-col px-6 py-4 gap-0">
              {mobileNavLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`py-3.5 text-sm tracking-wide border-b border-gray-800 transition-colors ${pathname === href
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                    }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
