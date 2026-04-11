"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import Container from "@/components/ui/container"

type NavLink = {
  name: string
  path: string
}

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const [scrolled, setScrolled] = useState<boolean>(false)

  const pathname = usePathname()

  const links: NavLink[] = [
    { name: "About Us", path: "/about" },
    { name: "Rooms & Suites", path: "/room" },
    { name: "Restaurant & Menu", path: "/restaurant" },
    { name: "Facilities", path: "/facilities" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ]

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLDivElement).id === "overlay") {
      setMenuOpen(false)
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="text-white">
      {/* Navbar */}
      <nav
        className={`sticky top-0 left-0 w-full h-23 z-50 py-1 flex items-center justify-between transition-all duration-500  overflow-hidden shadow-sm
        ${scrolled
            ? "bg-[#0D243A]/95 backdrop-blur-md shadow-md"
            : "bg-[#0D243A]"
          }`}
      >
        <Container extraClasses="flex items-center justify-between w-full">
          {/* Logo */}
          <Link href="/">
            <div className="flex-shrink-0">
              <Image
                src="/public/HotelLogo.png"
                alt="Hotel Logo"
                width={100}
                height={100}
                className="w-24 max-w-[120px] object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 flex-1 justify-center text-sm font-light" style={{ fontFamily: 'var(--font-helvetica)' }}>
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`transition-colors whitespace-nowrap ${
                  pathname === link.path
                    ? "text-secondary-12"
                    : "text-neutral-1 hover:text-secondary-12"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Book Now */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/bookings">
              <button className="bg-secondary-12 text-primary-foreground px-3 py-1.5 text-sm font-medium rounded hover:bg-secondary-12/90 transition">
                BOOK NOW
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMenuOpen(true)}
              className="text-3xl text-white"
            >
              ☰
            </button>
          </div>
        </Container>
      </nav>

      {/* Overlay */}
      <div
        id="overlay"
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={handleOverlayClick}
      />

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-[#0A1F44] text-white z-50 transform transition-transform duration-300 md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-semibold">Menu</h2>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Links */}
        <div className="flex flex-col p-4 gap-4" style={{ fontFamily: 'var(--font-helvetica)' }}>
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              onClick={() => setMenuOpen(false)}
              className={`text-lg pb-1 ${
                pathname === link.path
                  ? "border-b-2 border-yellow-500 text-secondary-12"
                  : "hover:text-secondary-12"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <Link href="/bookings" onClick={() => setMenuOpen(false)}>
            <button className="bg-secondary-12 text-[#0A1F44] px-6 py-2 font-semibold rounded w-full mt-4">
              BOOK NOW
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar