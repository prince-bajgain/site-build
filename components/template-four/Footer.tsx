"use client";

import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

const exploreLinks = [
  { label: "About Us", href: "/aboutus" },
  { label: "Rooms & Suites", href: "/hotelrooms" },
  { label: "Restaurant & Menu", href: "/menu" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
];


export default function Footer() {
  const { contact_info, header_and_hero } = useAppSelector(
    (state) => state.websiteContent,
  );

  //Contact Info
  const contactInfo = [
    { icon: MapPin, text: contact_info?.address1 },
    { icon: Phone, text: contact_info?.phone_number1 },
    { icon: Mail, text: contact_info?.email1 },
  ];

  //Social Links
  const socialLinks = [
    {
      label: "Facebook",
      href: contact_info?.facebook_link ?? "#",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: contact_info?.insta_link ?? "#",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      label: "TikTok",
      href: contact_info?.tiktok_link ?? "#",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.17 8.17 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
        </svg>
      ),
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/9771234567",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-primary text-neutral-1 border-t border-gray-700 w-full">
      <div className="max-w-7xl mx-auto px-7  pt-16 pb-6">

        {/* Brand intro */}
        <div className="text-center mb-12">
          <h2 className="font-playfair text-2xl font-semibold tracking-wide mb-3">
            <Link href="/">
              {/* <Image
                src={getImageUrl(header_and_hero?.logo)}
                alt={header_and_hero?.title || "Logo"}
                width={100}
                height={100}
                unoptimized
                className="w-24 max-w-30 object-contain cursor-pointer"
                priority
              /> */}
              {header_and_hero?.title ? (
                <span className="font-bold">{header_and_hero.title}</span>
              ) : null}
            </Link>
          </h2>

          <p className="text-neutral-1 text-sm leading-relaxed max-w-sm mx-auto">
            {header_and_hero?.sub_title}
          </p>
        </div>

        {/* 4-column grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mb-12 items-start">
          {/* Explore */}
          <div className="w-full">
            <p className="text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-neutral-1 mb-5">
              Explore
            </p>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground hover:text-background transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="w-full">
            <p className="text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-neutral-1 mb-5">
              Legal
            </p>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground hover:text-background transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="w-full">
            <p className="text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-neutral-1 mb-5">
              Contact
            </p>

            <ul className="space-y-4">
              {contactInfo.map(({ icon: Icon, text }, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-5 flex justify-center shrink-0">
                    <Icon className="w-4 h-4 mt-0.5 text-background/70" />
                  </div>

                  <span className="text-sm text-foreground break-words">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="w-full">
            <p className="text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-neutral-1 mb-5">
              Get In Touch With Us
            </p>

            <ul className="space-y-4">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-foreground hover:text-background transition-colors duration-150 group"
                  >
                    <span className="w-5 h-5 flex items-center justify-center shrink-0 text-background/70 group-hover:text-background transition-colors">
                      {s.icon}
                    </span>

                    <span>{s.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <Separator className="bg-background mb-6" />

        {/* Bottom bar */}
        <p className="text-center text-sm text-neutral-1 tracking-wide">
          {new Date().getFullYear()} {header_and_hero?.title}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}