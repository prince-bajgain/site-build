"use client";

import Image from "next/image";
import { Wifi, Wind, ShowerHead, Shirt, Scissors } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { getImageUrl } from "@/utils/getImageUrl";
import { useRouter } from "next/navigation";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800&auto=format&fit=crop&q=80";

export default function RoomsCarouselSection() {
  const { room_types, status } = useAppSelector((state) => state.websiteContent);
    const router = useRouter();

  const rooms =
    room_types.length > 0
      ? room_types
      : status === "loading"
        ? [] // render nothing while loading
        : [
          // static fallback if API returns empty
          {
            id: 1,
            name: "Standard Room",
            slug: "standard-room",
            starting_price: 1700,
            image: FALLBACK_IMAGE,
          },
        ];

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
            Accommodations
          </p>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Rooms & Suites
          </h2>
        </div>

        {/* Loading skeleton */}
        {status === "loading" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-4 animate-pulse">
                <div className="w-full aspect-4/5 bg-gray-200" />
                <div className="h-4 w-2/3 bg-gray-200 rounded" />
                <div className="h-3 w-full bg-gray-100 rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Carousel */}
        {status !== "loading" && (
          <Carousel opts={{ align: "start" }} className="w-full">
            <CarouselContent className="-ml-4 sm:-ml-6">
              {rooms.map((room, index) => (
                <CarouselItem
                  key={room.id}
                  className={`pl-4 sm:pl-6 basis-full sm:basis-1/2 lg:basis-1/3 ${index % 2 === 0 ? "lg:-mt-10" : "lg:mt-10"
                    }`}
                >
                  <div className="flex flex-col gap-4">
                    {/* Image */}
                    <div className="relative w-full aspect-4/5 overflow-hidden cursor-pointer"
                      onClick={() => router.push(`/hotelrooms?category=${encodeURIComponent(room.name.toUpperCase())}`)}>
                      <Image
                        src={getImageUrl(room.image || FALLBACK_IMAGE)}
                        fill
                        alt={room.name}
                        className="object-cover"
                      />
                      {/* Price badge */}
                      <div className="absolute bottom-4 left-4 bg-white px-3 py-1.5">
                        <span className="text-xs font-medium text-gray-900 tracking-wide">
                          From ${room.starting_price.toLocaleString()}/Night
                        </span>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="flex flex-col gap-2">
                      <h3
                        className="text-xl font-light text-gray-900"
                        style={{
                          fontFamily: "Georgia, 'Times New Roman', serif",
                        }}
                        dangerouslySetInnerHTML={{
                          __html: room.name || "",
                        }}
                      >
                        {/* {room.name} */}
                      </h3>
                      
                      {/* <div className="flex flex-wrap gap-x-3 gap-y-1">
                        {amenities.map(({ label }) => (
                          <span
                            key={label}
                            className="text-xs text-gray-500 flex items-center gap-1 before:content-['▪'] before:text-gray-400"
                          >
                            {label}
                          </span>
                        ))}
                      </div> */}
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Navigation */}
            <div className="flex justify-center gap-3 mt-10">
              <CarouselPrevious className="static translate-y-0 w-11 h-11 rounded-none border border-gray-300 hover:bg-black hover:text-white hover:border-black transition-colors duration-200" />
              <CarouselNext className="static translate-y-0 w-11 h-11 rounded-none border border-gray-300 hover:bg-black hover:text-white hover:border-black transition-colors duration-200" />
            </div>
          </Carousel>
        )}
      </div>
    </section>
  );
}