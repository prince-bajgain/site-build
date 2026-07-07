"use client";

import Image from "next/image";

import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import HeroSection from "@/components/template-five/Hero-section";

const ContactContent = () => {
  const { data: banner } = useBanners();

  return (

    <>
      <HeroSection title="Contact Us" />
    </>
  );
};

export default ContactContent;