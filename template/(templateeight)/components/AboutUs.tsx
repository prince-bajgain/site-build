"use client";

import React from "react";
import { useAppSelector } from "@/store/hooks";

export default function AboutUsSection() {
  const { about_us } = useAppSelector((state) => state.websiteContent);

  const bannerTitle = about_us?.banner_title;
  const mainTitle = about_us?.title1;

  return (
    <section className="w-full min-h-screen text-gray-900 py-16">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-24 items-start">

          <div className="flex flex-col">
            <span
              className="text-xs sm:text-sm font-bold tracking-widest text-primary uppercase mb-3"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              {bannerTitle}
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight uppercase leading-tight text-[#0d0d0d]"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Our Story
            </h2>
          </div>

          <div className="flex flex-col gap-6 text-sm sm:text-base leading-relaxed text-gray-700 font-light">
            <p style={{ fontFamily: "var(--font-inter), sans-serif" }}>
              {mainTitle}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
