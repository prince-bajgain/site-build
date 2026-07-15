"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRooms } from "@/hooks/public/room";
import { getImageUrl } from "@/utils/getImageUrl";
import PageHeroSection from "../components/PageHeroSection";

export default function HotelRoomsPage() {
  const searchParams = useSearchParams();
  const [categories, setCategories] = useState<string[]>(["ALL"]);
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get("category") || "ALL"
  );

  const { data: rooms, isLoading } = useRooms(0);

  // Build category tabs from available rooms
  useEffect(() => {
    const roomsList = rooms?.results;
    if (Array.isArray(roomsList)) {
      const uniqueCats = Array.from(
        new Set(
          roomsList
            .map((r: any) => r.room_type?.name?.toUpperCase())
            .filter(Boolean)
        )
      );
      setCategories(["ALL", ...uniqueCats]);
    }
  }, [rooms]);

  // Sync category from URL param
  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  // Map raw rooms to display shape
  const mappedRooms = (rooms?.results || []).map((room: any) => ({
    id: room.id,
    name: room.name || `Room ${room.room_number}`,
    slug: room.slug || `room-${room.id}`,
    price: Number(room.price),
    category: room.room_type?.name?.toUpperCase() || "STANDARD",
    image:
      room.images?.[0]?.image ||
      room.main_image ||
      "/placeholder.jpg",
    facilities: (room.facilities || []).slice(0, 5),
  }));

  const filteredRooms =
    activeCategory === "ALL"
      ? mappedRooms
      : mappedRooms.filter((r: any) => r.category === activeCategory);

  const isPageLoading = isLoading;

  return (
    <>
      <PageHeroSection title="Rooms & Suites" bannerKey="rooms_page" />

      <main className="bg-white min-h-screen">
        <div className="container py-10 lg:py-14">

          <div
            className="flex items-center gap-6 mb-10 overflow-x-auto pb-1"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm font-semibold tracking-widest uppercase whitespace-nowrap shrink-0 pb-1 transition-all duration-200 cursor-pointer ${activeCategory === cat
                    ? "text-secondary"
                    : "text-accent/70 hover:text-secondary"
                  }`}
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {cat}
              </button>
            ))}
          </div>

          {isPageLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="w-full aspect-[4/3] bg-zinc-200 mb-4" />
                  <div className="h-5 bg-zinc-200 rounded w-2/3 mb-2" />
                  <div className="h-3 bg-zinc-100 rounded w-1/2 mb-2" />
                  <div className="h-4 bg-zinc-200 rounded w-1/4" />
                </div>
              ))}
            </div>
          )}

          {!isPageLoading && filteredRooms.length === 0 && (
            <div className="py-24 text-center text-zinc-400 text-sm tracking-widest uppercase">
              No rooms found in this category
            </div>
          )}

          {!isPageLoading && filteredRooms.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredRooms.map((room: any) => (
                <div key={room.id} className="group flex flex-col">
                  {/* Image */}
                  <Link href={`/hotelrooms/${room.slug}`}>
                    <div className="relative w-full aspect-[4/3] overflow-hidden mb-4">
                      <Image
                        src={getImageUrl(room.image)}
                        alt={room.name}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </Link>

                  <h3
                    className="text-base sm:text-lg font-bold tracking-wide uppercase text-accent mb-1"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {room.name}
                  </h3>

                  {room.facilities.length > 0 && (
                    <p
                      className="text-xs text-accent/60 mb-2 leading-relaxed"
                      style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                      {room.facilities
                        .map((f: any) => f.name || f)
                        .join("  |  ")}
                    </p>
                  )}

                  <p
                    className="text-sm font-bold text-secondary tracking-widest uppercase"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    Rs.{room.price.toLocaleString()}/NIGHT
                  </p>
                </div>
              ))}
            </div>
          )}

        </div>
      </main>
    </>
  );
}
