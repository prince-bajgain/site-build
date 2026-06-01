"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Waves,
  Wind,
  Dumbbell,
  ShieldCheck,
  CarFront,
  Wine,
} from "lucide-react";

const rooms = [
  {
    id: 1,
    slug: "standard-room",
    title: "Standard Room",
    subtitle: "Standard Room",
    guests: 3,
    category: "DELUXE ROOM",
    price: "Rs 5,000",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    ],
    facilities: [
      { icon: Waves, label: "Infinity Pool" },
      { icon: Wind, label: "Central Cooling" },
      { icon: Dumbbell, label: "Private Gym" },
      { icon: ShieldCheck, label: "24/7 Security" },
      { icon: CarFront, label: "Underground Parking" },
      { icon: Wine, label: "Wine Cellar" },
    ],
  },
  {
    id: 2,
    slug: "room-202",
    title: "Room 202",
    subtitle: "Standard Room",
    guests: 3,
    category: "DELUXE ROOM",
    price: "Rs 5,000",
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    ],
    facilities: [
      { icon: Waves, label: "Infinity Pool" },
      { icon: Wind, label: "Central Cooling" },
      { icon: Dumbbell, label: "Private Gym" },
      { icon: ShieldCheck, label: "24/7 Security" },
      { icon: CarFront, label: "Underground Parking" },
      { icon: Wine, label: "Wine Cellar" },
    ],
  },
  {
    id: 3,
    slug: "premium-suite",
    title: "Premium Suite",
    subtitle: "Premium Suite",
    guests: 2,
    category: "PREMIUM SUITE",
    price: "Rs 8,500",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    ],
    facilities: [
      { icon: Waves, label: "Infinity Pool" },
      { icon: Wind, label: "Central Cooling" },
      { icon: Dumbbell, label: "Private Gym" },
      { icon: ShieldCheck, label: "24/7 Security" },
      { icon: CarFront, label: "Underground Parking" },
      { icon: Wine, label: "Wine Cellar" },
    ],
  },
  {
    id: 4,
    slug: "luxury-room",
    title: "Luxury Room",
    subtitle: "Deluxe Room",
    guests: 2,
    category: "DELUXE ROOM",
    price: "Rs 6,200",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    ],
    facilities: [
      { icon: Waves, label: "Infinity Pool" },
      { icon: Wind, label: "Central Cooling" },
      { icon: Dumbbell, label: "Private Gym" },
      { icon: ShieldCheck, label: "24/7 Security" },
      { icon: CarFront, label: "Underground Parking" },
      { icon: Wine, label: "Wine Cellar" },
    ],
  },
  {
    id: 5,
    slug: "executive-suite",
    title: "Executive Suite",
    subtitle: "Premium Suite",
    guests: 2,
    category: "PREMIUM SUITE",
    price: "Rs 12,000",
    images: [
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    ],
    facilities: [
      { icon: Waves, label: "Infinity Pool" },
      { icon: Wind, label: "Central Cooling" },
      { icon: Dumbbell, label: "Private Gym" },
      { icon: ShieldCheck, label: "24/7 Security" },
      { icon: CarFront, label: "Underground Parking" },
      { icon: Wine, label: "Wine Cellar" },
    ],
  },
  {
    id: 6,
    slug: "presidential-villa",
    title: "Presidential Villa",
    subtitle: "Presidential Villa",
    guests: 4,
    category: "PRESIDENTIAL VILLA",
    price: "Rs 18,000",
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    ],
    facilities: [
      { icon: Waves, label: "Infinity Pool" },
      { icon: Wind, label: "Central Cooling" },
      { icon: Dumbbell, label: "Private Gym" },
      { icon: ShieldCheck, label: "24/7 Security" },
      { icon: CarFront, label: "Underground Parking" },
      { icon: Wine, label: "Wine Cellar" },
    ],
  },
];

export default function RoomDetail() {
  const params = useParams();
  const slug = String(params.slug);
  const room = rooms.find((r) => r.slug === slug);

  const [activeImage, setActiveImage] = useState(0);

  if (!room) {
    return (
      <main className="min-h-screen bg-[#FBF0E7] flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-semibold text-neutral-800">
            Room not found
          </h1>
          <Link
            href="/hotelrooms"
            className="text-[#D4680A] underline underline-offset-4 hover:text-[#b85a08] transition-colors"
          >
            ← Back to Rooms
          </Link>
        </div>
      </main>
    );
  }

  const images = room.images;

  const goToPrev = () =>
    setActiveImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const goToNext = () =>
    setActiveImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <main className="min-h-screen bg-[#FBF0E7]">
      <section className="relative w-full h-85 md:h-95 lg:h-92.5 overflow-hidden">
        <Image
          src={images[activeImage]}
          alt={room.title}
          fill
          priority
          className="object-cover object-center transition-all duration-500"
        />
      </section>

      <section className="bg-[#FBF0E7] lg:px-16  mx-auto">
        <div className="w-full">
          <div className="flex items-center gap-3 py-6">
            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto justify-between flex-1">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative shrink-0 w-35 md:w-45 lg:w-87.5 aspect-4/3 rounded-md overflow-hidden cursor-pointer transition-all duration-300 ${
                    activeImage === i
                      ? "opacity-100"
                      : "opacity-60 hover:opacity-90"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${room.title} view ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-4 pb-8">
            <button
              onClick={goToPrev}
              className="w-10 h-10 rounded-full border border-neutral-1/30 flex items-center justify-center text-neutral-11 bg-neutral-1 hover:bg-[#D4680A] hover:text-white transition-all duration-200 cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goToNext}
              className="w-10 h-10 rounded-full border border-neutral-1/30 flex items-center justify-center text-neutral-11 bg-neutral-1 hover:bg-[#D4680A] hover:text-white transition-all duration-200 cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/*  Room Info + Price Section  */}
      <section className="bg-[#FBF0E7] px-4 md:px-8 lg:px-16 pb-16">
        <div className="max-w-300 mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Left — Room Details */}
            <div className="flex-1">
              {/* Title */}
              <h1 className="text-neutral-11 text-2xl md:text-3xl font-bold mb-2">
                {room.title}
              </h1>
              <p className="text-neutral-11  text-sm mb-8">
                {room.guests} Guest · {room.subtitle}
              </p>

              {/* Facilities */}
              <div>
                <h2 className="text-neutral-11 text-lg font-semibold mb-5">
                  Facilities
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4">
                  {room.facilities.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 text-neutra/-11/80"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#D4680A]/15 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#101828]" />
                      </div>
                      <span className="text-sm">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Price Card */}
            <div className="w-full lg:w-[320px] shrink-0">
              <div className="bg-neutral-1 border border-neutral-1 rounded-lg p-6 space-y-5">
                {/* Total Price */}
                <div>
                  <p className="text-neutral-11 text-xs uppercase tracking-widest mb-1">
                    Total Price
                  </p>
                  <p className="text-neutral-11 text-2xl md:text-3xl font-bold">
                    {room.price}
                    <span className="text-neutral-11 text-sm font-normal ml-1">
                      /night
                    </span>
                  </p>
                </div>

                {/* Book Now */}
                <Button
                  className="w-full bg-[#D4680A] hover:bg-[#b85a08] text-neutral-1  py-6 rounded-md text-base transition-all duration-200 hover:shadow-lg hover:shadow-[#D4680A]/20 cursor-pointer"
                  asChild
                >
                  <Link href="/contact">Book Now</Link>
                </Button>

                {/* Contact Us */}
                <Button
                  variant="outline"
                  className="w-full border-[#D4680A]/40 text-[#D4680A] hover:bg-[#D4680A]/10 hover:text-[#D4680A] py-6 rounded-md text-base transition-all duration-200 cursor-pointer"
                  asChild
                >
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
