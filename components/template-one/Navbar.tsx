"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import Container from "../ui/container"
import { useAppSelector } from "@/store/hooks"
import { getImageUrl } from "@/utils/getImageUrl"
import { Menu, X } from "lucide-react"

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
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${scrolled ? "bg-primary/95 backdrop-blur-md shadow-md" : "bg-primary"}`}
      >
        <div className="container flex items-center justify-between sm:17 lg:20 ">
          <Link href="/" className="flex items-center">
            {header_and_hero?.logo && (
              <Image
                src={getImageUrl(header_and_hero.logo)}
                alt={header_and_hero.title ?? "Hotel Logo"}
                width={50}
                height={30}
                unoptimized
                className="w-24 max-w-30 h-16 object-contain"
                priority
              />
            )}
          </Link>
          <div className="hidden md:flex items-center gap-4 lg:gap-8 text-sm">
            {links.map((link) => {
              const isActive = pathname === link.path;

              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`relative text-base transition-colors duration-300
          ${isActive
                      ? "text-secondary"
                      : "text-background hover:text-secondary"
                    }`}
                >
                  {link.name}

                  <span
                    className={`absolute left-0 -bottom-1 h-0.5 bg-secondary transition-all duration-300
            ${isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                  />
                </Link>
              );
            })}
          </div>
          <div className="hidden md:block">
            <Link href="/booking">
              <button className="bg-secondary text-background uppercase px-4 py-2.5 text-base font-semibold hover:bg-secondary/90 transition cursor-pointer">
                Book Now
              </button>
            </Link>
          </div>
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-3xl text-background"
          >
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </nav>

      {/* OVERLAY */}
      <div
        id="overlay"
        className={`fixed inset-0 z-40 bg-primary/50 transition-opacity duration-300
        ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={handleOverlayClick}
      />

      {/* MOBILE DRAWER */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-background z-50 transform transition-transform duration-300 md:hidden
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center p-4 border-b border-primary/50">
          <h2 className="text-lg font-semibold text-foreground">Menu</h2>
          <button onClick={() => setMenuOpen(false)} className="text-2xl text-foreground">
            <X className="w-7 h-7" />
          </button>
        </div>

        {/* LINKS */}
        <div className="flex flex-col p-4 gap-4">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              onClick={() => setMenuOpen(false)}
              className={`text-base ${pathname === link.path
                ? "text-secondary"
                : "text-foreground"
                }`}
            >
              {link.name}
            </Link>
          ))}

          <Link href="/bookings" onClick={() => setMenuOpen(false)}>
            <button className="bg-secondary text-background uppercase w-full py-2 mt-4 font-semibold">
              book now
            </button>
          </Link>
        </div>
      </div>
    </>
  )
}

export default Navbar