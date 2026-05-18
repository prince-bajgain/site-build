"use client";

import Image from "next/image";

export default function OurStorySection() {
  return (
    <section className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-20 lg:py-20">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-10">
        <p className="text-base tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
          About Us
        </p>
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-light text-gray-900 tracking-tight"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          Our Story
        </h2>
      </div>

      {/* Image */}
      <div className="relative w-full h-85 sm:h-105 lg:h-130 mb-10 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1800&auto=format&fit=crop&q=80"
          fill
          alt="Maison Sereno interior"
          className="object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Body text */}
      <div className="flex flex-col gap-5">
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed text-center">
          Nestled in the heart of London&apos;s Mayfair, The Royal Hotel has
          been a beacon of sophistication since 1892. Our grand architecture,
          impeccable service, and attention to every detail create an
          unforgettable experience.
        </p>
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed text-center">
          From our Michelin-starred restaurant to our world-class spa, every
          moment at The Royal is designed to exceed your expectations.
          We&apos;ve hosted royalty, dignitaries, and discerning travelers from
          around the globe.
        </p>
      </div>
    </section>
  );
}
