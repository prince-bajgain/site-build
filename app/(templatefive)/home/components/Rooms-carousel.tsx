"use client";

import Image from "next/image";
import { Wifi, Wind, ShowerHead, Shirt, Scissors } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const amenities = [
  { icon: Wifi, label: "Wifi" },
  { icon: Scissors, label: "Hair dryer" },
  { icon: Shirt, label: "Wardrobe" },
  { icon: Wind, label: "Air Conditioning" },
  { icon: ShowerHead, label: "Hot Shower" },
];

const rooms = [
  {
    title: "Standard Room",
    price: "$1,700",
    image:
      "https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800&auto=format&fit=crop&q=80",
  },
  {
    title: "Deluxe Room",
    price: "$2,400",
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&auto=format&fit=crop&q=80",
  },
  {
    title: "Junior Suite",
    price: "$3,200",
    image:
      "https://images.unsplash.com/photo-1591088398332-8596b4524587?w=800&auto=format&fit=crop&q=80",
  },
  {
    title: "Executive Suite",
    price: "$4,500",
    image:
      "https://images.unsplash.com/photo-1609946860441-a51ffed3f77a?w=800&auto=format&fit=crop&q=80",
  },
  {
    title: "Presidential Suite",
    price: "$7,000",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=80",
  },
];

export default function RoomsCarouselSection() {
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

        {/* Carousel */}
        <Carousel opts={{ align: "start" }} className="w-full">
          <CarouselContent className="-ml-4 sm:-ml-6">
            {rooms.map((room) => (
              <CarouselItem
                key={room.title}
                className={`pl-4 sm:pl-6 basis-full sm:basis-1/2 lg:basis-1/3 ${
                  rooms.indexOf(room) % 2 === 0 ? "lg:-mt-10" : "lg:mt-10"
                }`}
              >
                <div className="flex flex-col gap-4">
                  {/* Image */}
                  <div className="relative w-full aspect-4/5 overflow-hidden">
                    <Image
                      src={room.image}
                      fill
                      alt={room.title}
                      className="object-cover"
                    />
                    {/* Price badge */}
                    <div className="absolute bottom-4 left-4 bg-white px-3 py-1.5">
                      <span className="text-xs font-medium text-gray-900 tracking-wide">
                        From {room.price}/Night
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
                    >
                      {room.title}
                    </h3>
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {amenities.map(({ label }) => (
                        <span
                          key={label}
                          className="text-xs text-gray-500 flex items-center gap-1 before:content-['▪']  before:text-gray-400"
                        >
                          {label}
                        </span>
                      ))}
                    </div>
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
      </div>
    </section>
  );
}
