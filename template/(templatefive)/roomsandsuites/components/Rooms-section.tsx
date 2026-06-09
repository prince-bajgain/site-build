"use client";

import { BACKEND_URL } from "@/apiConfig/backendURL";
import { useRooms, useRoomTypes } from "@/hooks/public/room";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Room = {
  id: number;
  name: string;
  category: "standard" | "deluxe" | "suite";
  image: string;
  amenities: string[];
  price: number;
};

const getImageUrl = (path?: string | null) => {
  if (!path) return "/placeholder.jpg";

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (path.startsWith("/media/")) {
    return `${BACKEND_URL}${path}`;
  }

  return `${BACKEND_URL}/media/${path}`;
};

export default function RoomsGridSection() {
  const [categories, setCategories] = useState<string[]>(["ALL"]);
      const [activeCategory, setActiveCategory] = useState("ALL");
  
      const { data: rooms, isLoading } = useRooms();
      const { data: roomTypesData, isLoading: RoomTypesLoading } = useRoomTypes();
  
      useEffect(() => {
          if (roomTypesData?.length) {
              const roomCategories = roomTypesData.map(
                  (type: any) => type.name.toUpperCase()
              );
  
              setCategories(["ALL", ...roomCategories]);
          }
      }, [roomTypesData]);
  
      const mappedRooms =
          (rooms as any)?.map((room: any) => {
              const image =
                  room.images?.[0]?.image ||
                  room.main_image ||
                  "/placeholder.jpg"; // fallback prevents crash
  
  
              return {
                  id: room.id,
                  name: room.name || `Room ${room.room_number}`,
                  price: Number(room.price),
                  guests: room.capacity || 0,
                  amenities: room.facilities || [],
  
                  // room_type is OBJECT → use name safely
                  type: room.room_type?.name || "Standard",
  
                  // normalize category safely
                  category: room.room_type?.name?.toUpperCase() || "SINGLE",
  
                  image,
              };
          }) || [];
  
      const filteredRooms =
          activeCategory === "ALL"
              ? mappedRooms
              : mappedRooms.filter((room: { category: string; }) => room.category === activeCategory);
  
      if (isLoading || RoomTypesLoading) {
          return (
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                  {/* Spinner */}
                  <div className="w-10 h-10 border-4 border-background border-t-foreground rounded-full animate-spin"></div>
  
                  {/* Text */}
                  <p className="text-foreground/80 text-lg font-medium">
                      Loading rooms...
                  </p>
              </div>
          );
      }
  

  return (
    <section className="w-full px-5 lg:px-20">
      <div className="flex flex-wrap justify-center gap-0.5 px-4 py-10 lg:py-14">
        {categories.map((category,index) => (
          <button
            key={index}
            onClick={() => setActiveCategory(category)}
            className={`border px-5 py-2.5 text-xs lg:text-sm font-medium uppercase tracking-[0.16em] transition-all duration-200
              ${
                activeCategory === category
                  ? "border-[#1a1a1a] bg-[#1a1a1a] text-white"
                  : "border-[#ccc] bg-transparent text-[#888] hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white"
              }`}
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredRooms.length === 0 ? (
        <p className="py-20 text-center text-xl font-light text-[#aaa]">
          No rooms found in this category.
        </p>
      ) : (
        <div
          className="grid grid-cols-1 gap-4 lg:gap-8 sm:grid-cols-2"
          style={{ padding: "0 1px" }}
        >
          {filteredRooms.map((room: any, index: number) => (
            <Link
              href={`/roomsandsuites/${room.id}`}
              key={index}
              className="group flex flex-col"
            >
              <div className="relative aspect-5/3 overflow-hidden">
                <Image
                  src={getImageUrl(room.image)}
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
                  {room.amenities.map((a:any,index:number) => (
                    <span
                      key={index}
                      className="text-xs font-semibold tracking-[0.04em] text-[#888] before:mr-0.5 before:text-[#C9960C] before:content-['•']"
                    >
                      {a.name}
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
