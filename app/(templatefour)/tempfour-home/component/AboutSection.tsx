"use client";

import React from "react";
import Image from "next/image";

export const AboutSection = () => {
  return (
    <section className="bg-[#FBF0E7] py-16 md:py-20 lg:py-24 px-6 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 grid grid-cols-1 gap-10 lg:mb-16 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col justify-start">
            <p
             className="mb-4 text-xs font-semibold font-georgia uppercase tracking-[0.2em] text-[#D4680A] font-georgia">
              About Us
            </p>
            <h2
              // style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-[42px] md:text-[52px] font-light leading-[1.1] text-[#1A1A1A] font-gill-sans"
            >
              Our Story
            </h2>
          </div>

          {/* Right — Body Text */}
          <div className="flex flex-col justify-center space-y-6 text-[17px] leading-[1.85] text-neutral-9">
            <p>
              Nestled in the heart of London&apos;s Mayfair, The Royal Hotel has
              been a beacon of sophistication since 1892. Our grand
              architecture, impeccable service, and attention to every detail
              create an unforgettable experience.
            </p>
            <p>
              From our Michelin-starred restaurant to our world-class spa,
              every moment at The Royal is designed to exceed your
              expectations. We&apos;ve hosted royalty, dignitaries, and discerning
              travelers from around the globe.
            </p>
          </div>
        </div>

        {/* Full-width Image */}
        <div className="relative w-full h-[260px] md:h-[360px] lg:h-[460px] overflow-hidden rounded-xl">
          <Image
            src="/goa_baech.jpg"
            alt="Easy Stay Hotel — interior"
            fill
            priority
            className="object-cover object-center"
          />
        </div>

      </div>
    </section>
  );
};