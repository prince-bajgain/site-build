"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import Link from "next/link";

import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";
import type { Room } from "@/schema/public/room";

const inter = Inter({ subsets: ["latin"] });

function RoomCard({ room }: { room: Room }) {
  return (
    <div className="flex flex-col bg-[#E7E3DF] p-2 overflow-hidden group">
      <div className="relative overflow-hidden h-70">
        <Image
          src={room.main_image || "/placeholder-room.jpg"}
          alt={room.name}
          fill
          className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      <div className="px-5 pt-5 pb-3">
        <div className="flex items-start justify-between gap-4 mb-1">
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-2xl font-light text-[#463F37]"
          >
            {room.name}
          </h3>

          <span className="text-sm font-semibold text-[#6F6357] whitespace-nowrap mt-1">
            ${room.price}/NIGHT
          </span>
        </div>

        <p className="text-xs text-[#6F6357] mb-4">
          {room.capacity} Guest
        </p>
      </div>

      <Link
        href={`/hotelrooms/${room.slug}`}
        className={`${inter.className} bg-[#463F37] hover:bg-[#2a201a] text-neutral-1 text-center text-xs tracking-[0.2em] uppercase py-4`}
      >
        Book Now
      </Link>
    </div>
  );
}

export default function RoomsSuites() {
  const [active, setActive] = useState("ALL");

  const {
    roomData = [],
    categories = [],
  } = useCommonRoomPageData();


  const filtered = useMemo(() => {
    if (active === "ALL") return roomData;

    return roomData.filter((room: any) => {
      const roomCategory =
        room.category_name ||
        room.category?.name ||
        room.room_category_name ||
        "";

      return roomCategory.toUpperCase() === active;
    });
  }, [active, roomData]);

  return (
    <div className="bg-himalyan-2 min-h-screen">
      {/* HERO */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80"
          alt="Rooms & Suites"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 flex items-center px-8 lg:px-16">
          <h1
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-himalyan-2 text-4xl md:text-7xl font-semibold tracking-wide"
          >
            Rooms & Suites
          </h1>
        </div>
      </section>

      {/* CONTENT */}
      <main className="bg-[#F5F0EA] min-h-screen px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">

          {/* CATEGORY BUTTONS (FROM BACKEND) */}
          <div className="flex items-center gap-3 flex-wrap mb-10">
            <button
              onClick={() => setActive("ALL")}
              className={`${inter.className} px-5 py-2.5 text-[14px] tracking-[0.15em] uppercase border ${
                active === "ALL"
                  ? "bg-[#463F37] text-neutral-1 border-[#463F37]"
                  : "text-[#857668] border-[#463F37]/40"
              }`}
            >
              ALL
            </button>

            {categories.map((cat: any) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.name.toUpperCase())}
                className={`${inter.className} px-5 py-2.5 text-[14px] tracking-[0.15em] uppercase border transition ${
                  active === cat.name.toUpperCase()
                    ? "bg-[#463F37] text-neutral-1 border-[#463F37]"
                    : "text-[#857668] border-[#463F37]/40"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((room: Room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}