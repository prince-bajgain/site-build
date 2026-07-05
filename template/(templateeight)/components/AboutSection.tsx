"use client";

import React from "react";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

export default function AboutSection() {
  const { about_us } = useAppSelector((state) => state.websiteContent);

  const bannerTitle = about_us?.banner_title || "";
  const mainTitle = about_us?.title1 || "";
  const mainImageUrl = getImageUrl(about_us?.section_img);

  // Fallback if no image
  if (!mainImageUrl) {
    console.warn("About section image is missing");
  }

  return (
    <section className="w-full min-h-screen bg-white text-gray-900 py-16 lg:py-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-20 items-start mb-10">
          <div className="flex flex-col">
            <span
              className="text-xs sm:text-sm font-bold tracking-widest text-secondary uppercase mb-3"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {bannerTitle}
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight uppercase leading-tight text-accent"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Our Story
            </h2>
          </div>

          <div className="flex flex-col gap-6 text-sm sm:text-base leading-relaxed text-accent/70 font-light">
            <p style={{ fontFamily: "var(--font-inter), sans-serif" }}
              dangerouslySetInnerHTML={{
                __html: mainTitle || "",
              }}>
              {/* {mainTitle} */}
            </p>
          </div>
        </div>

        <div className="relative w-full shadow-xl aspect-14/9 lg:aspect-21/9">
          {mainImageUrl ? (
            <Image
              src={mainImageUrl}
              alt="Our Story"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 1200px"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <p className="text-gray-400">Image not available</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}