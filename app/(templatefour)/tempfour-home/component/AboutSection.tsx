"use client";

import React from "react";
import Image from "next/image";


export const AboutSection = () => {
  return (
    <>
      {/* ─── About Story Section ─── */}
      <section className="bg-[#F6EEE7] py-16 md:py-20 lg:py-10 px-6 lg:px-16">
        <div className="mx-auto max-w-[1200px]">

          {/* Top Content */}
          <div className="mb-12 grid grid-cols-1 gap-10 lg:mb-14 lg:grid-cols-2 lg:gap-20">

            {/* Left */}
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[#D4680A]">
                About Us
              </p>

              <h2 className="text-[38px] font-semibold leading-tight text-[#1F1F1F] md:text-[46px]">
                Our Story
              </h2>
            </div>

            {/* Right */}
            <div className="space-y-6 text-sm leading-7 text-neutral-600 md:text-[15px]">
              <p>
                Nestled in the heart of London’s Mayfair, The Royal Hotel has
                been a beacon of sophistication since 1892. Our grand
                architecture, impeccable service, and attention to every detail
                create an unforgettable experience.
              </p>

              <p>
                From our Michelin-starred restaurant to our world-class spa,
                every moment at The Royal is designed to exceed your
                expectations. We’ve hosted royalty, dignitaries, and discerning
                travelers from around the globe.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative rounded-lg h-[260px] w-full overflow-hidden md:h-[320px] lg:h-[420px]">
            <Image
              src="/goa_baech.jpg"
              alt="Hero — Easy Stay Hotel"
              fill
              priority
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>
    </>
  );
};