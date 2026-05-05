"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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

type NavbarProps = {
  transparent?: boolean;
};

const navLinks = [
  { label: "About Us", href: "/tempfour-about" },
  { label: "Rooms & Suites", href: "/tempfour-room" },
  { label: "Restaurant & Menu", href: "/tempfour-restaurant" },
  { label: "Facilities", href: "/tempfour-facilities" },
  { label: "Gallery", href: "/tempfour-gallery" },
  { label: "Contact", href: "/tempfour-contact" },
];

export default function Navbar({ transparent = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Current pathname
  const pathname = usePathname();

  return (
    <header
      className={cn(
        "w-full z-50",
        transparent
          ? "absolute top-0 left-0 right-0 bg-transparent"
          : "sticky top-0 bg-white/95 backdrop-blur-sm shadow-sm"
      )}
    >
      <div className="max-w-[1300px] mx-auto px-6 lg:px-10 flex items-center justify-between h-[68px]">

        {/* Logo */}
        <Link
          href="/tempfour-home"
          className={cn(
            "font-gill-sans text-lg font-semibold tracking-tight shrink-0 hover:opacity-80 transition-opacity",
            transparent ? "text-white" : "text-neutral-1"
          )}
        >
          Easy Stay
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
                      "font-normal text-[0.875rem] tracking-wide",
                      "relative after:absolute after:bottom-1 after:left-3 after:right-3 after:h-[1.5px]",
                      "after:bg-[#e07b2a] after:transition-transform after:duration-250 after:origin-left",
                      "transition-colors duration-200 px-3",

                      // Active state
                      isActive
                        ? "text-[#e07b2a] after:scale-x-100"
                        : transparent
                          ? "text-white hover:text-[#e07b2a] after:scale-x-0 hover:after:scale-x-100"
                          : "text-neutral-1 hover:text-[#e07b2a] after:scale-x-0 hover:after:scale-x-100"
                    )}
                  >
                    <Link href={link.href}>{link.label}</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Book Now Button — Desktop */}
        <Button
          className="hidden lg:inline-flex rounded-full px-8 py-6 text-sm"
        >
          <Link href="/tempfour-booking">Book Now</Link>
        </Button>

        {/* Mobile Hamburger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "hover:text-[#e07b2a]",
                transparent ? "text-white" : "text-neutral-700"
              )}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>

          <SheetContent side="right" className="w-72 bg-white p-0">
            <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-100">
              <span className="font-gill-sans text-sm text-neutral-1">
                Easy Stay
              </span>

              <SheetClose asChild>
                <Button variant="ghost" size="icon" className="text-neutral-500">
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
                          ? "text-[#e07b2a] bg-orange-50"
                          : "text-neutral-700 hover:bg-orange-50 hover:text-[#D4680A]"
                      )}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                );
              })}

              <div className="mt-6 px-3">
                <SheetClose asChild>
                  <Button
                    asChild
                    className={cn(
                      "w-full bg-[#D4680A] hover:bg-[#D4680A]/90 text-white",
                      "rounded-full text-[0.875rem] font-medium tracking-wide p-4",
                      "shadow-[0_4px_14px_rgba(224,123,42,0.35)]"
                    )}
                  >
                    <Link href="/tempfour-booking">Book Now</Link>
                  </Button>
                </SheetClose>
              </div>
            </nav>
          </SheetContent>
        </Sheet>

      </div>
    </header>
  );
}