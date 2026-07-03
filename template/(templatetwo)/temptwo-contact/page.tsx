"use client";

import Image from "next/image";
import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCreateContactMessage, useGetContactInfo } from "@/hooks/public/contact";
import { Inter } from "next/font/google";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import ContactSection from "../temptwo-home/component/ContactSection";

const inter = Inter({ subsets: ["latin"] })


const Contact = () => {
  const { data: banner } = useBanners();

  return (
    <div className="bg-background">

      {/* ─── Hero Banner ─── */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src={getImageUrl(banner?.contact_page) || "/placeholder.jpg"}
          alt="Contact"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-primary/20" />

        <div className="absolute inset-0 flex items-center px-4 lg:px-8">
          <h1
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-accent text-4xl md:text-7xl font-semibold tracking-wide"
          >
            Contact
          </h1>
        </div>
      </section>

      {/* ─── Contact Section ─── */}
    <ContactSection />
    </div>
  );
};

export default Contact;