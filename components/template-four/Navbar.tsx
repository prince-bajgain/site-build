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


  const { header_and_hero } = useAppSelector(
    (state) => state.websiteContent,
  );

  // Current pathname
  const pathname = usePathname();

  return (
    <header
      className={cn(
        "w-full z-50",
        transparent
          ? "absolute top-0 left-0 right-0 bg-transparent"
          : "sticky top-0 bg-foreground/90 backdrop-blur-sm shadow-sm"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-7 flex items-center justify-between h-17">

        {/* Logo */}
        <Link
          href="/"
          className={cn(
            "font-gill-sans text-lg font-semibold tracking-tight shrink-0 hover:opacity-80 transition-opacity",
            transparent ? "text-background" : "text-neutral-1"
          )}
        >
          {header_and_hero?.title ? (
            <span className="font-bold text-[20px] ">{header_and_hero.title}</span>
          ) : null}
          {/* {header_and_hero?.logo && (
            <Image
              src={getImageUrl(header_and_hero.logo)}
              alt={header_and_hero.title ?? "Hotel Logo"}
              width={50}
              height={30}
              unoptimized
              className="w-24 max-w-30 h-16 object-contain"
              priority
            />
          )} */}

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
                      "font-light text-[16px]  tracking-wide",
                      "relative after:absolute after:bottom-1 after:left-3 after:right-3 after:h-[1.5px]",
                      "after:bg-primary after:transition-transform after:duration-250 after:origin-left",
                      "transition-colors duration-200 px-3",

                      // Active state
                      isActive
                        ? "text-background/70 after:scale-x-100"
                        : transparent
                          ? "text-background hover:text-primary after:scale-x-0 hover:after:scale-x-100"
                          : "text-background ring-background/70 hover:text-background/70 hover:ring-background/70 after:scale-x-0 hover:after:scale-x-100"
                    )}
                  >
                    <Link
                    className="texl-lg font-light"
                     href={link.href}>{link.label}</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Book Now Button — Desktop */}
        <Button
          className="hidden lg:inline-flex rounded-full bg-primary px-7 py-6 text-lg"
        >
          <Link href="/booking">Book Now</Link>
        </Button>

        {/* Mobile Hamburger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "hover:text-primary",
                transparent ? "text-background" : "text-foreground/80"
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
                  <Button
                    asChild
                    className={cn(
                      "w-full bg-primary hover:bg-primary/90 text-background",
                      "rounded-full text-[0.875rem] font-medium tracking-wide p-4",
                      "shadow-[0_4px_14px_rgba(224,123,42,0.35)]"
                    )}
                  >
                    <Link href="/booking">Book Now</Link>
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