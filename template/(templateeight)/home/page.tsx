"use client";

import React from "react";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

import ContactSection from "../components/Contact";

export default function TempEightHome() {
  const { header_and_hero } = useAppSelector(
    (state) => state.websiteContent
  );

  const heroTitle = header_and_hero?.title || "";
  const heroSubtitle = header_and_hero?.sub_title || "";
  const backgroundImage = header_and_hero?.background_image || "";
  const imageUrl = getImageUrl(backgroundImage);

  const subtitleParagraphs = heroSubtitle.split("\n");

  return (
    <>
      <div className="relative w-full min-h-[90vh] lg:min-h-screen overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          {backgroundImage ? (
            <Image
              src={imageUrl}
              alt={heroTitle}
              fill
              className="object-cover"
              priority
              unoptimized
            />
          ) : (
            <div className="w-full h-full bg-[#111625]" />
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/45 md:bg-black/55" />
        </div>

        {/* Content */}
        <div className="container relative z-10 min-h-[90vh] lg:min-h-screen flex items-center md:items-end">
          <div className="w-full pb-6 md:pb-10 select-none">
            <h1
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.05] uppercase"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {heroTitle}
            </h1>

            <div className="mt-6 space-y-3 max-w-2xl">
              {subtitleParagraphs.map((para, index) => (
                <p
                  key={index}
                  className="text-[0.95rem] sm:text-base md:text-lg font-light text-white/90 tracking-wide leading-relaxed"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ContactSection />
    </>
  );
}