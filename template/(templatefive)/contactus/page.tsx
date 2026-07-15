"use client";

import Image from "next/image";

import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import HeroSection from "@/components/template-five/Hero-section";

const ContactContent = () => {
  const { data: banner } = useBanners();

  return (

    <>
      <div className="relative min-h-screen w-full h-85 sm:h-105 lg:h-150 mb-10 overflow-hidden">
        <HeroSection title="Contact Us" />
        <Image
          src={getImageUrl(banner?.contact_page) || ""}
          fill
          alt={banner?.contact_page || "Maison Sereno interior"}
          className="object-cover grayscale"
        />
        <div className="absolute inset-0 bg-primary/30" />
      </div>
    </>
  );
};

export default ContactContent;