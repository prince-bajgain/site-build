"use client";

import Image from "next/image";
import { useState } from "react";

type RoomImageCarouselProps = {
  images: string[];
  roomName: string;
};

export default function RoomImageCarousel({
  images,
  roomName,
}: RoomImageCarouselProps) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((i) => (i - 1 + images.length) % images.length);
  const next = () => setCurrent((i) => (i + 1) % images.length);

  return (
    <div className="relative h-105 w-full overflow-hidden bg-black sm:h-125 lg:h-145">
      {/* Images */}
      {images.map((src, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            fill
            alt={`${roomName} image ${i + 1}`}
            className="object-cover"
            priority={i === 0}
          />
        </div>
      ))}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Prev button */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/40 bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white/20"
        aria-label="Previous image"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M9 1L3 7l6 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Next button */}
      <button
        onClick={next}
        className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/40 bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white/20"
        aria-label="Next image"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M5 1l6 6-6 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Dot indicators — top right */}
      <div className="absolute right-5 top-5 flex gap-1.5">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 w-2 transition-all duration-300 ${
              i === current ? "bg-white" : "bg-white/40"
            }`}
            aria-label={`Go to image ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
