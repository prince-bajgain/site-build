"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function AccomodationSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { room_types, status } = useAppSelector((state) => state.websiteContent);

  const scroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const card = carouselRef.current.querySelector('[data-card="true"]');
      if (card) {
        const cardWidth = card.clientWidth;
        const gap = 24;
        const scrollAmount =
          direction === "left" ? -(cardWidth + gap) : cardWidth + gap;
        carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  const isLoading = status === "loading";
  const hasRooms = !isLoading && room_types.length > 0;

  return (
    <section className="relative w-full bg-white py-16 overflow-hidden">
      <div className="container mx-auto">

        {/* Header row */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-12">
          <div className="flex flex-col">
            <span
              className="text-xs sm:text-sm font-bold tracking-widest text-secondary uppercase mb-3"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Accommodation
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight uppercase leading-tight text-accent"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Rooms &amp; Suites
            </h2>
          </div>

          {/* Desktop nav arrows */}
          <div className="hidden md:flex gap-3">
            <Button
              onClick={() => scroll("left")}
              className="bg-white hover:bg-secondary hover:text-white text-accent w-12 h-12 border border-zinc-300 rounded-none flex items-center justify-center p-0 active:scale-95 transition-all duration-200"
            >
              <ChevronLeft className="h-5 w-5 transition-colors duration-200" />
            </Button>
            <Button
              onClick={() => scroll("right")}
              className="bg-white hover:bg-secondary hover:text-white text-accent w-12 h-12 border border-zinc-300 rounded-none flex items-center justify-center p-0 active:scale-95 transition-all duration-200"
            >
              <ChevronRight className="h-5 w-5 transition-colors duration-200" />
            </Button>
          </div>
        </div>

        {/* Loading skeleton */}
        {isLoading && (
          <div className="flex gap-6 overflow-hidden">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex-none w-70 sm:w-85 animate-pulse"
              >
                <div className="h-105 w-full bg-zinc-200" />
                <div className="pt-5 space-y-3">
                  <div className="h-5 bg-zinc-200 rounded w-2/3" />
                  <div className="h-4 bg-zinc-100 rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No rooms state */}
        {status === "succeeded" && room_types.length === 0 && (
          <div className="flex items-center justify-center h-48 text-zinc-400 text-sm tracking-widest uppercase">
            No rooms available
          </div>
        )}

        {/* Carousel */}
        {hasRooms && (
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto pb-2 scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {room_types.map((room) => (
              <div
                key={room.id}
                data-card="true"
                onClick={() =>
                  router.push(
                    `/hotelrooms?category=${encodeURIComponent(room.name.toUpperCase())}`
                  )
                }
                className="flex-none w-full sm:w-250 group cursor-pointer"
              >
                {/* Image */}
                <div className="relative w-full h-105 overflow-hidden">
                  <Image
                    src={getImageUrl(room.image)}
                    alt={room.name}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/20 transition-colors duration-300" />
                </div>

                {/* Info */}
                <div className="pt-5">
                  <h3
                    className="text-4xl font-semibold tracking-tight uppercase text-accent group-hover:text-secondary transition-colors duration-200 mb-4"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {room.name}
                  </h3>
                  <p
                    className="mt-1 text-base font-semibold tracking-widest text-secondary uppercase"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    From Rs.{room.starting_price} / night
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mobile nav arrows */}
        {hasRooms && (
          <div className="flex md:hidden justify-start gap-4 mt-8">
            <Button
              onClick={() => scroll("left")}
              className="bg-white hover:bg-secondary hover:text-white text-accent w-12 h-12 border border-zinc-300 rounded-none flex items-center justify-center p-0 shadow-sm active:scale-95 transition-all duration-200"
            >
              <ChevronLeft className="h-5 w-5 transition-colors duration-200" />
            </Button>
            <Button
              onClick={() => scroll("right")}
              className="bg-white hover:bg-secondary hover:text-white text-accent w-12 h-12 border border-zinc-300 rounded-none flex items-center justify-center p-0 shadow-sm active:scale-95 transition-all duration-200"
            >
              <ChevronRight className="h-5 w-5 transition-colors duration-200" />
            </Button>
          </div>
        )}

      </div>
    </section>
  );
}
