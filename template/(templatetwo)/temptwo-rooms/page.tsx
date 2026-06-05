"use client";

import { useState } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] })

const categories = ["ALL", "DELUXE ROOM", "PREMIUM SUITE", "PRESIDENTIAL VILLA"];

const rooms = [
  {
    id: 1,
    slug: "room-202-standard",
    name: "Room 202",
    guests: "2 Guest",
    type: "Standard Room",
    price: "$1000/NIGHT",
    category: "DELUXE ROOM",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
  },
  {
    id: 2,
    slug: "room-202-deluxe",
    name: "Room 202",
    guests: "2 Guest",
    type: "Standard Room",
    price: "$1000/NIGHT",
    category: "DELUXE ROOM",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
  },
  {
    id: 3,
    slug: "room-202-premium",
    name: "Room 202",
    guests: "2 Guest",
    type: "Standard Room",
    price: "$1000/NIGHT",
    category: "PREMIUM SUITE",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
  },
  {
    id: 4,
    slug: "room-305-premium",
    name: "Room 305",
    guests: "3 Guest",
    type: "Premium Suite",
    price: "$2000/NIGHT",
    category: "PREMIUM SUITE",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
  },
  {
    id: 5,
    slug: "villa-01-presidential",
    name: "Villa 01",
    guests: "4 Guest",
    type: "Presidential Villa",
    price: "$5000/NIGHT",
    category: "PRESIDENTIAL VILLA",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
  },
  {
    id: 6,
    slug: "villa-02-presidential",
    name: "Villa 02",
    guests: "4 Guest",
    type: "Presidential Villa",
    price: "$5500/NIGHT",
    category: "PRESIDENTIAL VILLA",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
  },
];

function RoomCard({ room }: { room: (typeof rooms)[number] }) {
  return (
    <div className="flex flex-col bg-background p-2 overflow-hidden group">
      {/* Image */}
      <div className="relative overflow-hidden h-70">
        <Image
          src={room.image}
          alt={room.name}
          fill
          className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      {/* Info */}
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-start justify-between gap-4 mb-1">
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-2xl font-light text-foreground"
          >
            {room.name}
          </h3>

          <span className="text-sm font-semibold text-foreground/80 whitespace-nowrap mt-1">
            {room.price}
          </span>
        </div>

        <p className="text-xs text-foreground/80 mb-4">
          {room.guests} <span className="mx-1.5">·</span> {room.type}
        </p>
      </div>

      {/* Button */}
      <Link
        href={`/hotelrooms/${room.slug}`}
        className={`${inter.className} bg-foreground/80 hover:bg-foreground text-background text-center text-xs tracking-[0.2em] uppercase py-4 transition-colors duration-200 cursor-pointer inline-flex items-center justify-center`}
      >
        Book Now
      </Link>

    </div>
  );
}

export default function RoomsSuites() {
  const [active, setActive] = useState("ALL");

  const filtered =
    active === "ALL"
      ? rooms
      : rooms.filter((r) => r.category === active);

  return (
    <div className="bg-himalyan-2 min-h-screen">

      {/* ─── Hero Banner ─── */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80"
          alt="Rooms & Suites"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-foreground/45" />

        <div className="absolute inset-0 flex items-center px-8 lg:px-16">
          <h1
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-background/80 text-4xl md:text-7xl font-semibold tracking-wide"
          >
            Rooms & Suites
          </h1>
        </div>
      </section>

      {/* ─── Rooms Section ─── */}
      <main className="bg-background min-h-screen px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">

          {/* Filter Tabs */}
          <div className="flex items-center gap-3 flex-wrap mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`  ${inter.className} px-5 py-2.5 text-[14px] tracking-[0.15em] uppercase border transition-all duration-200 cursor-pointer  ${active === cat
                  ? "bg-foreground text-background border-foreground/80"
                  : "bg-transparent text-foreground/80 border-foreground/80/40 hover:bg-foreground hover:text-background"  
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Rooms Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}