"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";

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

export default function Navbar({ transparent = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { header_and_hero } = useAppSelector(
    (state) => state.websiteContent,
  );

  // Current pathname
  const pathname = usePathname();
  const hideNavbarOnSuiteDetail = pathname
    ? /^\/(?:hotelrooms|suites)\/[^\/]+$/.test(pathname)
    : false;

  // Track scroll position to toggle background/fixed state
  useEffect(() => {
    if (!transparent) return; // sticky/solid navbars don't need this

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll(); // set initial state on mount
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparent]);

  if (hideNavbarOnSuiteDetail) {
    return null;
  }

  // Determine whether the navbar should currently look "solid"
  const isSolid = !transparent || scrolled;

  return (
    <header
      className={cn(
        "w-full z-50 transition-all duration-300",
        transparent
          ? scrolled
            ? "fixed top-0 left-0 right-0 bg-black shadow-sm"
            : "absolute top-0 left-0 right-0 bg-transparent"
          : "sticky top-0 bg-black shadow-sm"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-7 flex items-center justify-between h-17">

        {/* Logo */}
        <Link
          href="/"
          className={cn(
            "font-gill-sans text-lg font-semibold tracking-tight shrink-0 hover:opacity-80 transition-opacity",
            isSolid ? "text-neutral-1" : "text-background"
          )}
        >
          {header_and_hero?.title ? (
            <span className="font-bold text-[20px] ">{header_and_hero.title}</span>
          ) : null}
        </Link>

        {/* Desktop Nav */}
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
                      "font-light text-[16px] tracking-wide",
                      "transition-colors duration-200 px-3",

                      // Active / hover state
                      isActive
                        ? "text-secondary"
                        : isSolid
                        ? "text-neutral-1 hover:text-secondary"
                        : "text-white hover:text-secondary"
                    )}
                  >
                    <Link
                      className="texl-lg font-light"
                      href={link.href}
                    >
                      {link.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Book Now Button — Desktop */}
        <button
          className="hidden lg:inline-flex rounded-full bg-secondary hover:bg-secondary/90  text-white  px-7 py-3 text-lg"
        >
          <Link href="/booking">Book Now</Link>
        </button>

        {/* Mobile Hamburger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "hover:text-primary",
                isSolid ? "text-foreground/80" : "text-background"
              )}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>

          <SheetContent side="right" className="w-72 bg-background p-0">
            <div className="flex items-center justify-between px-6 py-5 border-b border-foreground">
              <span className="font-gill-sans text-sm text-neutral-1">
                {header_and_hero?.title}
              </span>

              <SheetClose asChild>
                <Button variant="ghost" size="icon" className="text-foreground/30">
                  <X className="h-5 w-5" />
                </Button>
              </SheetClose>
            </div>

            <nav className="flex flex-col px-4 py-6 gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <SheetClose asChild key={link.label}>
                    <Link
                      href={link.href}
                      className={cn(
                        "px-3 py-3 rounded-lg text-[0.9rem] font-normal transition-colors duration-150",
                        isActive
                          ? "text-primary bg-foreground"
                          : "text-foreground/80 hover:bg-foreground hover:text-primary"
                      )}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                );
              })}

              <div className="mt-6 px-3">
                <SheetClose asChild>
                  <button
                    className={cn(
                      "w-full bg-secondary hover:bg-secondary/90 text-white",
                      "rounded-full text-[0.875rem] font-medium tracking-wide p-4",
                      "shadow-[0_4px_14px_rgba(224,123,42,0.35)]"
                    )}
                  >
                    <Link href="/booking">Book Now</Link>
                  </button>
                </SheetClose>
              </div>
            </nav>
          </SheetContent>
        </Sheet>

      </div>
    </header>
  );
}