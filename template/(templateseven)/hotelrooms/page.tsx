"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Pagination from "@/components/common/pagination";
import { useRooms, useRoomTypes } from "@/hooks/public/room";
import { getImageUrl } from "@/utils/getImageUrl";
import PageHeroSection from "../components/PageHeroSection";

export default function HotelRoomsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [page, setPage] = useState(1);
  const [categories, setCategories] = useState<string[]>(["ALL"]);
  const [activeCategory, setActiveCategory] = useState("ALL");

  const { data: roomResponse, isLoading, isFetching } = useRooms(undefined, page);
  const { data: roomTypesData, isLoading: roomTypesLoading } = useRoomTypes();

  const roomList = roomResponse?.results ?? [];
  const totalPages = roomResponse?.totalPages ?? 0;

  const fontStyle = {
    fontFamily: "Arial, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
  };

  useEffect(() => {
    if (roomTypesData?.length) {
      const roomCategories = roomTypesData.map((type: any) =>
        type.name.toUpperCase()
      );
      setCategories(["ALL", ...roomCategories]);
    }
  }, [roomTypesData]);

  useEffect(() => {
    const categoryQuery = searchParams.get("category");
    if (categoryQuery) {
      setActiveCategory(categoryQuery.toUpperCase());
    }
  }, [searchParams]);

  useEffect(() => {
    setPage(1);
  }, [activeCategory]);

  const mappedRooms = roomList.map((room: any) => ({
    id: room.id,
    name: room.name || `Room ${room.room_number}`,
    price: Number(room.price) || 0,
    slug: room.slug || `room-${room.id}`,
    guests: room.capacity || 0,
    facilities: (room.facilities || []).slice(0, 5).map((f: any) => f.name || f),
    category: room.room_type?.name?.toUpperCase() || "STANDARD",
    image: room.images?.[0]?.image || room.main_image || room.room_image?.[0]?.image || "",
  }));

  const filteredRooms = activeCategory === "ALL"
    ? mappedRooms
    : mappedRooms.filter((room: any) => room.category === activeCategory);

  const handleCardClick = (slug: string) => {
    router.push(`/hotelrooms/${slug}`);
  };

  return (
    <>
      <PageHeroSection title="Rooms & Suites" align="center" bannerKey="rooms_page" />

      <main className="w-full bg-white py-16" style={fontStyle}>
        <div className="container mx-auto">
          <div 
            className="flex items-center gap-3 overflow-x-auto pb-3 mb-12 md:justify-center"
            style={{ 
              scrollbarWidth: "none", 
              msOverflowStyle: "none",
            }}
          >
            {roomTypesLoading ? (
              [1, 2, 3, 4].map((i) => (
                <div key={i} className="h-10 bg-slate-200 rounded-lg w-24 shrink-0 animate-pulse" />
              ))
            ) : (
              categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 text-sm font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer rounded-lg shrink-0 ${
                    activeCategory === category
                      ? "bg-secondary text-white shadow-sm"
                      : "text-accent/60 hover:text-slate-600 hover:bg-accent/5"
                  }`}
                  style={fontStyle}
                >
                  {category}
                </button>
              ))
            )}
          </div>

          {isLoading || roomTypesLoading || isFetching ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-100/80 shadow-sm animate-pulse flex flex-col"
                >
                  <div className="h-64 w-full bg-slate-200 shrink-0" />
                  <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                    <div className="space-y-3">
                      <div className="h-8 bg-slate-200 rounded w-2/3" />
                      <div className="h-4 bg-slate-100 rounded w-1/2" />
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                      <div className="h-6 bg-slate-200 rounded w-1/3" />
                      <div className="h-10 bg-slate-200 rounded-md w-1/3" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredRooms.length === 0 ? (
            <div className="flex items-center justify-center h-48 text-slate-400 text-sm uppercase tracking-widest">
              No rooms available
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredRooms.map((room: any) => (
                <div
                  key={room.id}
                  onClick={() => handleCardClick(room.slug)}
                  className="bg-white rounded-3xl shadow-sm border border-slate-100/80 overflow-hidden flex flex-col group cursor-pointer hover:shadow-md transition-all duration-300"
                >
                  <div className="relative w-full h-64 overflow-hidden bg-slate-100 shrink-0">
                    {room.image ? (
                      <Image
                        src={getImageUrl(room.image)}
                        alt={room.name}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-200" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-black/0 to-black/0 pointer-events-none" />
                  </div>

                  <div className="p-6 flex flex-col flex-grow justify-between gap-4" style={fontStyle}>
                    <div className="space-y-3">
                      <h3 className="text-3xl font-semibold tracking-tight text-slate-800" style={fontStyle}>
                        {room.name}
                      </h3>
                      
                      {room.facilities && room.facilities.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-400 font-light" style={fontStyle}>
                          {room.facilities.map((fac: string, i: number) => (
                            <React.Fragment key={fac}>
                              {i > 0 && <span className="text-slate-300 font-light">•</span>}
                              <span>{fac}</span>
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto" style={fontStyle}>
                      <span className="text-base sm:text-lg font-bold text-secondary uppercase" style={fontStyle}>
                        Rs. {room.price.toLocaleString()}/NIGHT
                      </span>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCardClick(room.slug);
                        }}
                        className="px-4 lg:px-5 py-3 h-auto rounded-md text-white font-semibold bg-secondary hover:opacity-95 transition-all text-sm shrink-0"
                        style={fontStyle}
                      >
                        Book Now
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={(p) => {
                  setPage(p);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            </div>
          )}

        </div>
      </main>
    </>
  );
}
