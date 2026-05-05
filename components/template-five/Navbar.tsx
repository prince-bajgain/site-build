"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/about", label: "About Us" },
  { href: "/rooms", label: "Rooms & Suites" },
  { href: "/restaurant", label: "Restaurant & Menu" },
  { href: "/facilities", label: "Facilities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const currentPage = navLinks.find((link) => link.href === pathname);

  return (
    <>
      <header className="bg-black border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          {/* Desktop */}
          <div className="hidden md:flex flex-col items-center gap-4">
            <h1
              className="text-4xl italic font-light tracking-wide text-white"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Maison Sereno
            </h1>
            <nav className="flex gap-8 justify-center text-sm tracking-wide">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`transition-colors ${
                    pathname === href
                      ? "text-white border-b border-white pb-0.5"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center justify-between">
            <h1
              className="text-2xl italic font-light tracking-wide text-white"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Maison Sereno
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

          {/* Mobile breadcrumb */}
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

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-gray-800">
            <nav className="flex flex-col px-6 py-4 gap-0">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`py-3.5 text-sm tracking-wide border-b border-gray-800 transition-colors ${
                    pathname === href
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
