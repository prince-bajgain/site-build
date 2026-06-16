"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { useAppSelector } from "@/store/hooks";

export default function Footer() {
  const { header_and_hero, contact_info } = useAppSelector(
    (state) => state.websiteContent
  );

  const hotelName = header_and_hero?.title || "The Plaza";
  const address = contact_info?.address1 || "Kathmandu, Nepal";
  const phoneNumber = contact_info?.phone_number1 || "+977 1 234 5678";
  const emailAddress = contact_info?.email1 || "himalaya@company.com";

  return (
    <footer className="bg-primary text-white pt-16 sm:pt-20 pb-4 overflow-hidden border-t border-white/5">
      <div className="container">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 lg:gap-16">

          <div className="flex flex-col gap-4">
            <p className="text-lg font-light text-white leading-relaxed max-w-sm">
              Defining excellence in luxury hospitality since 1995. A sanctuary for the refined traveler.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-lg font-bold tracking-[0.2em] uppercase text-white">
              EXPLORE
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm font-light text-white">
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

          <div className="flex flex-col gap-4">
            <h4 className="text-lg font-bold tracking-[0.2em] uppercase text-white">
              CONTACT
            </h4>
            <ul className="flex flex-col gap-4 text-sm font-light text-white">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white mt-0.5 shrink-0" strokeWidth={1.5} />
                <span>{address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-white shrink-0" strokeWidth={1.5} />
                <span>{phoneNumber}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-white shrink-0" strokeWidth={1.5} />
                <span>{emailAddress}</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-lg font-bold tracking-[0.2em] uppercase text-white">
              FOLLOW US ON
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm font-light text-white">
              {contact_info?.facebook_link && (
                <li>
                  <a
                    href={contact_info.facebook_link}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Facebook
                  </a>
                </li>
              )}
              {contact_info?.insta_link && (
                <li>
                  <a
                    href={contact_info.insta_link}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                </li>
              )}
              {contact_info?.tiktok_link && (
                <li>
                  <a
                    href={contact_info.tiktok_link}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    TikTok
                  </a>
                </li>
              )}
              {contact_info?.whatsapp_link && (
                <li>
                  <a
                    href={contact_info.whatsapp_link}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Whatsapp
                  </a>
                </li>
              )}
              {!contact_info?.facebook_link && !contact_info?.insta_link && (
                <>
                  <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">TikTok</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Whatsapp</a></li>
                </>
              )}
            </ul>
          </div>

        </div>

        <div className="mt-16">
          {/* Top border */}
          <div className="border-t border-white/50 w-full" />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-base font-light text-white py-6">
            <p>&copy; {new Date().getFullYear()}  The Plaza. All rights reserved.</p>

            <div className="flex items-center gap-8">
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms-conditions"
                className="hover:text-white transition-colors"
              >
                Terms & Conditions
              </Link>
            </div>
          </div>
          <div className="border-t border-white/50 w-full" />
        </div>

        <div className="border-t border-white/50 w-full" />
        <div
          className="text-[4rem] sm:text-[7rem] md:text-[10rem] lg:text-[13rem] xl:text-[22rem] font-semibold tracking-tighter text-center select-none text-white mt-8 leading-none"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          {/* {hotelName} */}

          The Plaza
        </div>

      </div>
    </footer>
  );
}
