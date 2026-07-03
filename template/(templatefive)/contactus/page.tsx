"use client";

import Image from "next/image";
import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useCreateContactMessage, useGetContactInfo } from "@/hooks/public/contact";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import ContactSection from "../home/components/Get-in-touch-section";

const ContactContent = () => {
  const {data: banner} = useBanners();

  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-107.5 md:h-107.5 lg:h-135 overflow-hidden">

        {/* Background Image */}
        <Image
          src={getImageUrl(banner?.contact_page) || "/public/hotel-image.jpg"}
          alt="About Us - Hotel Darbar"
          unoptimized
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/35 z-10" />

        {/* Heading */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 lg:px-16">
          <h1
            className="text-4xl font-bold text-neutral-1 md:text-5xl lg:text-7xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Contact Us
          </h1>
        </div>
      </section>

      {/* ─── Contact Section ─── */}
    < ContactSection />
    </div>
  );
};

export default ContactContent;