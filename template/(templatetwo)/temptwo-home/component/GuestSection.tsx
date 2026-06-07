"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] })

const reviews = [
  {
    id: 1,
    quote:
      '"The Royal exceeds every expectation. The attention to detail is extraordinary — from the fresh orchids in the lobby to the perfectly turned-down beds each evening."',
    name: "James Thornton",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
  {
    id: 2,
    quote:
      '"In 20 years of reviewing luxury hotels worldwide, The Himalaya remains my gold standard. The service is intuitive, warm, and genuinely exceptional."',
    name: "Lady Catherine Pembroke",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80",
  },
  {
    id: 3,
    quote:
      `"A masterclass in hospitality. The culinary program alone is worth the visit, but paired with the spa and impeccable rooms, it's an unrivalled experience."`,
    name: "Dr. Sophia Chen",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80",
  },
  {
    id: 4,
    quote:
      '"Every visit feels like coming home. The staff remember your preferences, the rooms are impeccably maintained, and the mountain views are simply breathtaking."',
    name: "Robert Kingsley",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
  },
];

const GuestSection = () => {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((i) => (i === 0 ? reviews.length - 1 : i - 1));

  const next = () =>
    setCurrent((i) => (i === reviews.length - 1 ? 0 : i + 1));

  const review = reviews[current];

  return (
    <section className="bg-background py-16 lg:py-20">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-start text-start mb-14">
          <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-foreground mb-3">
            Guest Review
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-foreground leading-tight"
          >
            What our guests say
          </h2>
        </div>

        {/* Review Card */}
        <div className="border border-foreground/30 bg-background grid grid-cols-1 lg:grid-cols-[1fr_auto_500px] overflow-hidden">

          {/* Quote Section */}
          <div className="flex flex-col justify-center p-6 bg-foreground/5">
            <p
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-xl md:text-2xl font-light text-foreground leading-[1.8] mb-4"
            >
              {review.quote}
            </p>

            <p className={`${inter.className} text-md md:text-[15px]  text-foreground `}>
              {review.name}
            </p>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px bg-foreground/20" />

          {/* Image */}
          <div className="relative min-h-87.5 lg:min-h-104.5">
            <Image
              src={review.image}
              alt={review.name}
              unoptimized
              fill
              sizes="320px"
              key={review.id}
              className="object-cover object-center transition-all duration-500"
            />
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            onClick={prev}
            aria-label="Previous review"
            className="w-12 h-12 border border-foreground/20 flex items-center justify-center text-foreground/60 hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300 cursor-pointer"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>

          <button
            onClick={next}
            aria-label="Next review"
            className="w-12 h-12 border border-foreground/20 flex items-center justify-center text-foreground/60 hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300 cursor-pointer"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-5">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                i === current
                  ? "w-5 h-2 bg-foreground"
                  : "w-2 h-2 bg-background"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuestSection;
