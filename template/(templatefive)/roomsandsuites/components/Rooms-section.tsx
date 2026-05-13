"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Room = {
  id: number;
  name: string;
  category: "standard" | "deluxe" | "suite";
  image: string;
  amenities: string[];
  price: number;
};

type RoomsGridSectionProps = {
  rooms?: Room[];
};

const defaultRooms: Room[] = [
  {
    id: 1,
    name: "Standard Room",
    category: "standard",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop&q=80",
    amenities: [
      "Wifi",
      "Hair dryer",
      "Wardrobe",
      "Air Conditioning",
      "Hot Shower",
    ],
    price: 1700,
  },
  {
    id: 2,
    name: "Standard Room",
    category: "standard",
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&auto=format&fit=crop&q=80",
    amenities: [
      "Wifi",
      "Hair dryer",
      "Wardrobe",
      "Air Conditioning",
      "Hot Shower",
    ],
    price: 1700,
  },
  {
    id: 3,
    name: "Deluxe Room",
    category: "deluxe",
    image:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&auto=format&fit=crop&q=80",
    amenities: ["Wifi", "Mini Bar", "King Bed", "Air Conditioning", "Bathtub"],
    price: 2400,
  },
  {
    id: 4,
    name: "Deluxe Room",
    category: "deluxe",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&auto=format&fit=crop&q=80",
    amenities: ["Wifi", "Mini Bar", "King Bed", "Air Conditioning", "Bathtub"],
    price: 2400,
  },
  {
    id: 5,
    name: "Penthouse Suite",
    category: "suite",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=80",
    amenities: ["Wifi", "Butler", "Terrace", "Jacuzzi", "Dining Room"],
    price: 5200,
  },
  {
    id: 6,
    name: "Royal Suite",
    category: "suite",
    image:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&auto=format&fit=crop&q=80",
    amenities: ["Wifi", "Butler", "Ocean View", "Jacuzzi", "Private Pool"],
    price: 6800,
  },
];

const filters = [
  { label: "All", value: "all" },
  { label: "Standard Room", value: "standard" },
  { label: "Deluxe", value: "deluxe" },
  { label: "Suites", value: "suite" },
] as const;

type FilterValue = "all" | Room["category"];

export default function RoomsGridSection({
  rooms = defaultRooms,
}: RoomsGridSectionProps) {
  const [active, setActive] = useState<FilterValue>("all");

  const filtered = rooms.filter(
    (r) => active === "all" || r.category === active,
  );

  return (
    <section className="w-full px-5 lg:px-20">
      <div className="flex flex-wrap justify-center gap-0.5 px-4 py-10 lg:py-14">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setActive(f.value as FilterValue)}
            className={`border px-5 py-2.5 text-xs lg:text-sm font-medium uppercase tracking-[0.16em] transition-all duration-200
              ${
                active === f.value
                  ? "border-[#1a1a1a] bg-[#1a1a1a] text-white"
                  : "border-[#ccc] bg-transparent text-[#888] hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white"
              }`}
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-xl font-light text-[#aaa]">
          No rooms found in this category.
        </p>
      ) : (
        <div
          className="grid grid-cols-1 gap-4 lg:gap-8 sm:grid-cols-2"
          style={{ padding: "0 1px" }}
        >
          {filtered.map((room, i) => (
            <Link
              href={`/roomsandsuites/${room.id}`}
              key={i}
              className="group flex flex-col"
            >
              <div className="relative aspect-5/3 overflow-hidden">
                <Image
                  src={room.image}
                  fill
                  alt={room.name}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/10" />
              </div>

              <div className="flex flex-col gap-3 p-4">
                <p className="text-base font-semibold text-[#1a1a1a]">
                  {room.name}
                </p>

                <div className="flex flex-wrap gap-x-1.5 gap-y-1">
                  {room.amenities.map((a) => (
                    <span
                      key={a}
                      className="text-xs font-semibold tracking-[0.04em] text-[#888] before:mr-0.5 before:text-[#C9960C] before:content-['•']"
                    >
                      {a}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-[#e5e2dc] pt-3">
                  <p className="text-[1rem] font-light text-[#1a1a1a]">
                    Rs. {room.price.toLocaleString()}
                    <span className="ml-0.5 text-[0.65rem] font-medium tracking-[0.06em]">
                      /Night
                    </span>
                  </p>

                  <button className="bg-[#1a1a1a] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] cursor-pointer text-white transition-colors duration-200 hover:bg-[#C9960C]">
                    Book Now
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
