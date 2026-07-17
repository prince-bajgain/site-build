"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useHeroHeader } from "@/hooks/public/hero_header"

import { Inter } from "next/font/google";
import { link } from "fs"
import { useAppSelector } from "@/store/hooks"
import { getImageUrl } from "@/utils/getImageUrl"
import { Menu, X } from "lucide-react"

const inter = Inter({ subsets: ["latin"] });

type NavLink = {
    name: string
    path: string
}

const Navbar = () => {
    const { header_and_hero } = useAppSelector(
        (state) => state.websiteContent,
    );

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
            <div className="sm:17 lg:20 container mx-auto " />

            {/* NAVBAR */}
            <nav
                className={` ${inter.className} fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-primary`}
            >
                <div className="flex items-center justify-between sm:17 lg:20 container mx-auto ">

                    <Link href="/" className="flex items-center">
                        <Image
                            src={getImageUrl(header_and_hero?.logo)}
                            alt="Hotel Logo"
                            width={50}
                            height={30}
                            unoptimized
                            className="w-24 max-w-30 h-16 object-contain"
                            priority
                        />
                    </Link>

                    {/* DESKTOP MENU */}
                    <div className="hidden md:flex items-center gap-6 lg:gap-8">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.path}
                                className={`${inter.className} group relative inline-block transition-colors text-[14px] font-medium  ${pathname === link.path
                                    ? "text-white"
                                    : "text-accent hover:text-foreground/80"
                                    }`}
                            >
                                {link.name}
                                <span
                                    className={`absolute left-0 -bottom-1 h-[1.5px] w-full bg-current origin-left transition-transform duration-300 ease-out
                    ${pathname === link.path ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                                />
                            </Link>
                        ))}
                    </div>

                    {/* BOOK BUTTON */}
                    <div className="hidden md:block">
                        <Link href="/booking">
                            <button className={`${inter.className} bg-secondary text-white px-4 py-2 ml-2 text-sm font-light text-[15px] cursor-pointer `}>
                                BOOK NOW
                            </button>
                        </Link>
                    </div>

                    {/* MOBILE BUTTON */}
                    <button
                        onClick={() => setMenuOpen(true)}
                        className="md:hidden text-background cursor-pointer"
                    >
                        <Menu size={28} />
                    </button>
                </div>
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
                className={`fixed top-0 right-0 h-full w-72 bg-background z-50 transform transition-transform duration-300 md:hidden
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
            >
                {/* HEADER */}
                <div className="flex justify-between items-center p-4 border-b border-foreground">
                    <h2 className="text-lg font-semibold text-foreground">Menu</h2>
                    <button onClick={() => setMenuOpen(false)} className="text-foreground/80 cursor-pointer">
                        <X size={24} />
                    </button>
                </div>

                {/* LINKS */}
                <div className="flex flex-col p-4 gap-4">
                    <Link
                        href="/"
                        onClick={() => setMenuOpen(false)}
                        className={`${inter.className} text-lg font-light text-[15px] uppercase ${pathname === "/"
                            ? "text-foreground"
                            : "text-foreground/80 hover:text-foreground/80/90"
                            }`}
                    >
                        Home
                    </Link>

                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.path}
                            onClick={() => setMenuOpen(false)}
                            className={`${inter.className} text-lg font-light text-[15px] uppercase ${pathname === link.path
                                ? "text-foreground"
                                : "text-foreground/80 hover:text-foreground/80/90"
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <Link href="/booking" onClick={() => setMenuOpen(false)}>
                        <button className="bg-foreground text-background px-4 py-2 text-sm font-light text-[15px] cursor-pointer ">
                            BOOK NOW
                        </button>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default Navbar