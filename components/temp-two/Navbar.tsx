"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import Container from "@/components/ui/container"
import { useHeroHeader } from "@/hooks/public/hero_header"

import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

type NavLink = {
    name: string
    path: string
}

const Navbar = () => {
    const { data: headerData } = useHeroHeader();

    const header = headerData;

    const [menuOpen, setMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    const pathname = usePathname()

    const links: NavLink[] = [
        { name: "About Us", path: "/tempone-about" },
        { name: "Rooms & Suites", path: "/tempone-room" },
        { name: "Restaurant & Menu", path: "/tempone-restaurant" },
        { name: "Facilities", path: "/tempone-facilities" },
        { name: "Gallery", path: "/tempone-gallery" },
        { name: "Contact", path: "/tempone-contact" },
    ]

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
            <div className="h-14 md:h-18 max-w-7xl mx-auto " />

            {/* NAVBAR */}
            <nav
                className={` ${inter.className} fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${scrolled ? "bg-[#D4CDC6]/95 backdrop-blur-md shadow-md" : "bg-[#D4CDC6]"}`}
            >
                <div className="flex items-center justify-between h-14 md:h-18 max-w-7xl mx-auto ">

                    {/* LOGO */}
                    <Link href="/" className="flex items-center">
                        <Image
                            src={header?.logo || "/public/Logo.png"}
                            alt="Hotel Logo"
                            width={100}
                            height={100}
                            className="w-24 h-38 md:w-28 object-contain"
                            priority
                        />
                    </Link>

                    {/* DESKTOP MENU */}
                    <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-light">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.path}
                                className={`transition-colors font-[12px] text-[16px] ${pathname === link.path
                                    ? "text-[#6F6357]/90"
                                    : "text-[#6F6357] hover:text-[#6F6357]/90 "
                                    }`
                                }
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* BOOK BUTTON */}
                    <div className="hidden md:block">
                        <Link href="/booking">
                            <button className={`${inter.className} bg-[#463F37] text-[#FDFDFD] px-4 py-2 ml-2 text-sm font-light text-[15px] `}>
                                BOOK NOW
                            </button>
                        </Link>
                    </div>

                    {/* MOBILE BUTTON */}
                    <button
                        onClick={() => setMenuOpen(true)}
                        className="md:hidden text-3xl text-[#6F6357]"
                    >
                        ☰
                    </button>
                </div>
            </nav>

            {/* OVERLAY */}
            <div
                id="overlay"
                className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300
        ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
                onClick={handleOverlayClick}
            />

            {/* MOBILE DRAWER */}
            <div
                className={`fixed top-0 right-0 h-full w-72 bg-[#D4CDC6] z-50 transform transition-transform duration-300 md:hidden
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
            >
                {/* HEADER */}
                <div className="flex justify-between items-center p-4 border-b border-[#463F37]">
                    <h2 className="text-lg font-semibold text-[#463F37]">Menu</h2>
                    <button onClick={() => setMenuOpen(false)} className="text-2xl text-[#6F6357]">
                        ✕
                    </button>
                </div>

                {/* LINKS */}
                <div className="flex flex-col p-4 gap-4">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.path}
                            onClick={() => setMenuOpen(false)}
                            className={`text-lg font-light text-[15px] ${pathname === link.path
                                ? "text-[#D4CDC6]"
                                : "text-[#6F6357] hover:text-[#6F6357]/90"
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <Link href="/bookings" onClick={() => setMenuOpen(false)}>
                        <button className="bg-[#463F37] text-[#FDFDFD] px-4 py-2 text-sm font-light text-[15px] ">
                            BOOK NOW
                        </button>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default Navbar