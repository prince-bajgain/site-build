"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";

type NavbarProps = {
  transparent?: boolean;
};

const navLinks = [
  { label: "About Us", href: "/aboutus" },
  { label: "Rooms & Suites", href: "/hotelrooms" },
  { label: "Restaurant & Menu", href: "/menu" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

// Mobile drawer only: includes Home at the top (desktop nav is unchanged)
const mobileNavLinks = [{ label: "Home", href: "/" }, ...navLinks];

export default function Navbar({ transparent = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { header_and_hero, contact_info } = useAppSelector(
    (state) => state.websiteContent,
  );

  // Current pathname
  const pathname = usePathname();

  useEffect(() => {
    if (!transparent) return;
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparent]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

 

  const hotelName = header_and_hero?.title || "Hotel";
  const isSolid = !transparent || scrolled;

  return (
    <>
      <header
        className={cn(
          "w-full z-50 transition-all duration-300",
          transparent
            ? isSolid
              ? "fixed top-0 left-0 right-0 bg-black/70 backdrop-blur-md shadow-md"
              : "absolute top-0 left-0 right-0 bg-transparent"
            : "sticky top-0 bg-black/70 backdrop-blur-md shadow-md",
        )}
      >
        <div className="container mx-auto flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className={cn(
              "font-gill-sans text-white text-xl font-semibold tracking-tight shrink-0 hover:opacity-80 transition-opacity",
            )}
          >
            {header_and_hero?.title ? (
              <span className="font-bold text-[20px]">{header_and_hero.title}</span>
            ) : null}
          </Link>

          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <NavigationMenuItem key={link.label}>
                    <NavigationMenuLink
                      asChild
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "bg-transparent hover:bg-transparent focus:bg-transparent",
                        "tracking-wide",
                        "transition-colors duration-200",
                        isActive
                          ? "text-secondary"
                          : "text-white hover:text-secondary"
                      )}
                    >
                      <a className="text-[18px] font-light" href={link.href}>
                        {link.label}
                      </a>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/booking"
              className="inline-flex rounded-full bg-secondary hover:bg-secondary/90 text-white px-6 py-2 text-xl"
            >
              Book Now
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>
      <div
        onClick={() => setMobileOpen(false)}
        className={cn(
          "fixed inset-0 bg-black/60  z-40 transition-opacity duration-300",
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
      />

      <div
        className={cn(
          "fixed top-0 bottom-0 z-50 max-w-sm bg-black border-white/10 text-white flex flex-col p-8 transition-transform duration-300 ease-in-out",
          mobileOpen ? "translate-x-0" : "translate-x-full md:-translate-x-full",
          "right-0 md:left-0 md:right-auto border-l md:border-r md:border-l-0",
        )}
      >
        <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-4 gap-3">
          <button
            onClick={() => setMobileOpen(false)}
            className="text-white/60 hover:text-white transition-colors p-1"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="text-xl font-medium tracking-widest uppercase"
          >
            {hotelName}
          </Link>

        </div>

        <nav className="flex flex-col gap-6">
          {mobileNavLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-xl text-end font-light tracking-wide transition-colors duration-200 ${isActive ? "text-secondary" : "text-white/80 hover:text-white"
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
            onClick={() => setMobileOpen(false)}
            className="block text-center justify-end rounded-full bg-secondary text-white text-xs tracking-widest font-semibold uppercase py-4 hover:bg-secondary/90 transition-colors duration-200"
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