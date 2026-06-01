"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useAppSelector } from "@/store/hooks";

const roomCategories = [
  "Deluxe Room",
  "Superior Room",
  "Junior Suite",
  "Executive Suite",
  "Presidential Suite",
];

export default function HeroSection() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [category, setCategory] = useState("Deluxe Room");

  const commonHomePageData = useAppSelector(
    (state) => state.websiteContent,
  ) as any;
  const hero = commonHomePageData?.hero;
  const heroTitle = hero?.title || hero?.name || "The Maison Sereno";
  const heroSubtitle =
    hero?.subtitle ||
    hero?.sub_title ||
    hero?.description ||
    "Where world-class luxury meets the tranquil beauty of nature’s finest landscapes.";
  const heroImage =
    hero?.background_image ||
    hero?.backgroundImage ||
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1800&auto=format&fit=crop&q=80";

  return (
    <section className="relative w-full h-screen min-h-150">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage}
          fill
          alt={heroTitle}
          className="w-full h-full object-cover grayscale"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Hero text — centered */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-5">
        <h1
          className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-white tracking-tight leading-none mb-5"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          {heroTitle}
        </h1>
        <p className="text-sm sm:text-base text-gray-300 max-w-md leading-relaxed font-light">
          {heroSubtitle}
        </p>
      </div>

      <div className="absolute bottom-16 left-0 right-0 z-20 px-4 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto bg-white rounded-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
            {/* Check-in */}
            <div className="flex flex-col justify-center px-6 sm:px-8 py-5 border-b sm:border-b-0 sm:border-r border-gray-200">
              <label className="text-sm tracking-[0.15em] uppercase font-semibold text-gray-900 mb-1.5">
                Check-In
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="text-sm text-gray-500 bg-transparent outline-none cursor-pointer w-full"
              />
            </div>

            {/* Check-out */}
            <div className="flex flex-col justify-center px-6 sm:px-8 py-5 border-b sm:border-b-0 lg:border-r border-gray-200">
              <label className="text-sm tracking-[0.15em] uppercase font-semibold text-gray-900 mb-1.5">
                Check-Out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="text-sm text-gray-500 bg-transparent outline-none cursor-pointer w-full"
              />
            </div>

            {/* Room category */}
            <div className="relative flex flex-col justify-center px-6 sm:px-8 py-5 border-b lg:border-b-0 lg:border-r border-gray-200">
              <label className="text-sm tracking-[0.15em] uppercase font-semibold text-gray-900 mb-1.5">
                Room Category
              </label>
              <div className="flex items-center justify-between">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="text-sm text-gray-500 bg-transparent outline-none cursor-pointer appearance-none w-full pr-6"
                >
                  {roomCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="absolute right-6 sm:right-8 w-4 h-4 text-gray-400 pointer-events-none"
                  strokeWidth={1.5}
                />
              </div>
            </div>

            {/* CTA */}
            <button className="bg-black text-white text-base font-medium tracking-wide cursor-pointer px-10 py-6 hover:bg-gray-900 transition-colors duration-200 whitespace-nowrap w-full lg:w-auto">
              Check Availability
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
