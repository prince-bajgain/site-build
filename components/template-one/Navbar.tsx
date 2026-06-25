"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import Container from "../ui/container"
import { useAppSelector } from "@/store/hooks"
import { getImageUrl } from "@/utils/getImageUrl"
import { X } from "lucide-react"

type NavLink = {
  name: string
  path: string
}

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const pathname = usePathname()

  const links: NavLink[] = [
    { name: "About Us", path: "/aboutus" },
    { name: "Rooms & Suites", path: "/hotelrooms" },
    { name: "Restaurant & Menu", path: "/menu" },
    { name: "Facilities", path: "/facilities" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ]

  const { header_and_hero } = useAppSelector(
    (state) => state.websiteContent,
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLDivElement).id === "overlay") {
      setMenuOpen(false)
    }
  }

  return (
    <>
      <div className="h-20 md:h-24" />

      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${scrolled ? "bg-foreground/95 backdrop-blur-md shadow-md" : "bg-foreground"}`}
      >
        <Container extraClasses="flex items-center justify-between h-20 md:h-24">

          {/* LOGO */}
          <Link href="/" className="flex items-center">
            {header_and_hero?.logo && (
              <Image
                src={getImageUrl(header_and_hero.logo)}
                alt={header_and_hero.title ?? "Hotel Logo"}
                width={120}
                height={80}
                unoptimized
                className="w-24 max-w-30 object-contain"
                priority
              />
            )}

          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-light">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`transition-colors ${pathname === link.path
                    ? "text-background"
                    : "text-background hover:text-primary"
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* BOOK BUTTON */}
          <div className="hidden md:block">
            <Link href="/booking">
              <button className="bg-primary text-background px-4 py-2 text-sm font-semibold rounded hover:bg-primary transition cursor-pointer">
                BOOK NOW
              </button>
            </Link>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-3xl text-background"
          >
            ☰
          </button>
        </Container>
      </nav>

      {/* OVERLAY */}
      <div
        id="overlay"
        className={`fixed inset-0 z-40 bg-foreground/50 transition-opacity duration-300
        ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={handleOverlayClick}
      />

      {/* MOBILE DRAWER */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-foreground/80 z-50 transform transition-transform duration-300 md:hidden
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center p-4 border-b border-foreground/90">
          <h2 className="text-lg font-semibold text-background">Menu</h2>
          <button onClick={() => setMenuOpen(false)} className="text-2xl text-background">
           <X size={24} />
          </button>
        </div>

        {/* LINKS */}
        <div className="flex flex-col p-4 gap-4">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              onClick={() => setMenuOpen(false)}
              className={`text-lg ${pathname === link.path
                  ? "text-primary border-b border-primary w-fit"
                  : "text-foreground/30 hover:text-primary"
                }`}
            >
              {link.name}
            </Link>
          ))}

          <Link href="/bookings" onClick={() => setMenuOpen(false)}>
            <button className="bg-primary text-foreground/80 w-full py-2 mt-4 font-semibold rounded">
              BOOK NOW
            </button>
          </Link>
        </div>
      </div>
    </>
  )
}

export default Navbar