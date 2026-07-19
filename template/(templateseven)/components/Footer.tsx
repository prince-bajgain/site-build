"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { FaFacebookF, FaTiktok, FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { useAppSelector } from "@/store/hooks";

export default function Footer() {
  const { header_and_hero, contact_info, status } = useAppSelector(
    (state) => state.websiteContent
  );

  const hotelName = header_and_hero?.title || "Vista Resort";
  const address = contact_info?.address1 || "";
  const phoneNumber = contact_info?.phone_number1 || "";
  const emailAddress = contact_info?.email1 || "";

  const fontStyle = {
    fontFamily: "Arial, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
  };

  if (status === "loading") {
    return (
      <footer 
        className="text-white pt-16 pb-8 border-t border-white/5 animate-pulse" 
        style={{
          ...fontStyle,
          backgroundColor: "color-mix(in srgb, var(--secondary) 73%, black)"
        }}
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
            {/* Col 1 */}
            <div className="flex flex-col gap-4">
              <div className="h-6 bg-white/20 rounded w-1/2" />
              <div className="space-y-2 pt-2">
                <div className="h-4 bg-white/10 rounded w-5/6" />
                <div className="h-4 bg-white/10 rounded w-2/3" />
              </div>
            </div>

            {/* Col 2 */}
            <div className="flex flex-col gap-5">
              <div className="h-4 bg-white/20 rounded w-1/3" />
              <div className="space-y-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-4 bg-white/10 rounded w-1/2" />
                ))}
              </div>
            </div>

            {/* Col 3 */}
            <div className="flex flex-col gap-5">
              <div className="h-4 bg-white/20 rounded w-1/3" />
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-white/20 rounded-full shrink-0" />
                    <div className="h-4 bg-white/10 rounded w-2/3" />
                  </div>
                ))}
              </div>
            </div>

            {/* Col 4 */}
            <div className="flex flex-col gap-5">
              <div className="h-4 bg-white/20 rounded w-1/3" />
              <div className="flex gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-9 h-9 bg-white/20 rounded-full shrink-0" />
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="h-4 bg-white/10 rounded w-1/3" />
            <div className="h-4 bg-white/10 rounded w-1/4" />
          </div>
        </div>
      </footer>
    );
  }


  const hasSocials = !!(
    contact_info?.facebook_link ||
    contact_info?.tiktok_link ||
    contact_info?.insta_link ||
    contact_info?.whatsapp_link
  );

  return (
    <footer 
      className="text-white pt-16 pb-8 border-t border-white/5" 
      style={{
        ...fontStyle,
        backgroundColor: "color-mix(in srgb, var(--secondary) 73%, black)"
      }}
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16" style={fontStyle}>
          
          {/* Brand & Description */}
          <div className="flex flex-col gap-4" style={fontStyle}>
            <h3 className="text-2xl font-bold tracking-tight text-white" style={fontStyle}>
              {hotelName}
            </h3>
            <p className="text-sm font-light text-white/80 leading-relaxed max-w-xs" style={fontStyle}>
              Defining excellence in luxury hospitality since 1995. A sanctuary for the refined traveler.
            </p>
          </div>

          {/* Explore Links */}
          <div className="flex flex-col gap-5" style={fontStyle}>
            <h4 className="text-sm font-bold tracking-widest uppercase text-white" style={fontStyle}>
              Explore
            </h4>
            <ul className="flex flex-col gap-3 text-sm font-light text-white/80" style={fontStyle}>
              <li>
                <Link href="/aboutus" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/hotelrooms" className="hover:text-white transition-colors">
                  Rooms & Suites
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-white transition-colors">
                  Restaurant & Menu
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-white transition-colors">
                  Facilities
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-5" style={fontStyle}>
            <h4 className="text-sm font-bold tracking-widest uppercase text-white" style={fontStyle}>
              Contact
            </h4>
            <ul className="flex flex-col gap-4 text-sm font-light text-white/80" style={fontStyle}>
              {address && (
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-white shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span className="leading-relaxed">{address}</span>
                </li>
              )}
              {phoneNumber && (
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-white shrink-0" strokeWidth={1.5} />
                  <span>{phoneNumber}</span>
                </li>
              )}
              {emailAddress && (
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-white shrink-0" strokeWidth={1.5} />
                  <span>{emailAddress}</span>
                </li>
              )}
            </ul>
          </div>

          {/* Follow Us On & Social Icons */}
          {hasSocials && (
            <div className="flex flex-col gap-5" style={fontStyle}>
              <h4 className="text-sm font-bold tracking-widest uppercase text-white" style={fontStyle}>
                Follow Us On
              </h4>
              
              <div className="flex items-center gap-3 flex-wrap">
                {contact_info?.facebook_link && (
                  <a
                    href={contact_info.facebook_link}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 border border-white/30 flex items-center justify-center text-white hover:bg-white/10 hover:border-white transition-all duration-200"
                    aria-label="Facebook"
                  >
                    <FaFacebookF className="w-4 h-4" />
                  </a>
                )}

                {contact_info?.tiktok_link && (
                  <a
                    href={contact_info.tiktok_link}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 border border-white/30 flex items-center justify-center text-white hover:bg-white/10 hover:border-white transition-all duration-200"
                    aria-label="TikTok"
                  >
                    <FaTiktok className="w-4 h-4" />
                  </a>
                )}

                {contact_info?.insta_link && (
                  <a
                    href={contact_info.insta_link}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 border border-white/30  flex items-center justify-center text-white hover:bg-white/10 hover:border-white transition-all duration-200"
                    aria-label="Instagram"
                  >
                    <FaInstagram className="w-4 h-4" />
                  </a>
                )}

                {contact_info?.whatsapp_link && (
                  <a
                    href={contact_info.whatsapp_link}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 border border-white/30  flex items-center justify-center text-white hover:bg-white/10 hover:border-white transition-all duration-200"
                    aria-label="WhatsApp"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          )}

        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4" style={fontStyle}>
          <p className="text-sm font-light text-white text-center md:text-left" style={fontStyle}>
            &copy; {new Date().getFullYear()} {hotelName}. All Rights Reserved
          </p>

          <div className="flex items-center gap-6 text-sm font-light text-white" style={fontStyle}>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}