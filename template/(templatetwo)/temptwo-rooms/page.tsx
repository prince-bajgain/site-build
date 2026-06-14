"use client";

import { useState } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import Pagination from "@/components/common/pagination";

import { BACKEND_URL } from "@/apiConfig/backendURL";
import type { Room, RoomFacilityItem } from "@/schema/public/room";
import { useEffect } from "react";
import { useRooms, useRoomTypes } from "@/hooks/public/room";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";

const inter = Inter({ subsets: ["latin"] });

interface RoomCardProps {
  room: Room;
  facilityItems?: RoomFacilityItem[];
}

function RoomCard({ room, facilityItems = [] }: RoomCardProps) {
  const roomTypeName = typeof room.room_type === "object" ? room.room_type.name : "Standard Room";
  const router = useRouter();

  {/* Room Facilities Data*/ }
  // const roomFacilities = room.facilities
  //   ?.map((facilityId) => facilityItems.find((f) => f.id === facilityId))
  //   .filter(Boolean)
  //   .map((f) => f?.name)
  //   .slice(0, 6);

  return (
    <div className="flex flex-col bg-foreground/30 p-3 overflow-hidden group"
      onClick={() => router.push(`/hotelrooms/${room.slug}`)}>
      {/* Image */}
      <div className="relative overflow-hidden h-70 w-full">
        <Image
          src={getImageUrl(room.image) || "/placeholder.jpg"}
          alt={room.name}
          fill
          className="object-cover object-center transition-transform duration-700 cursor-pointer ease-in-out group-hover:scale-105"
          sizes="(max-width: 728px) 100vw, 23vw"
        />
      </div>

      <div className="px-5 pt-5 pb-3">
        <div className="flex items-start justify-between gap-4 mb-1">
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-3xl font-light text-foreground"
          >
            Room {room.room_number}
          </h3>

          <span className="text-sm md:text-lg font-light text-foreground whitespace-nowrap mt-1">
            ${room.price}/night
          </span>
        </div>

        <p className="text-sm md:text-[18px] font-light text-foreground mb-4"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          {room.capacity} Guests <span className="mx-1.5">·</span> {roomTypeName}
        </p>

        {/* Facilities */}
        {/* {roomFacilities && roomFacilities.length > 0 && (
          <div className="mb-4 pb-3 border-b border-[#C1B6AB]/30">
            
            <div className="flex flex-wrap gap-2">
              {roomFacilities.map((facility, index) => (
                <span
                  key={index}
                  className="text-xs px-2.5 py-1.5 bg-[#F5F3F2] text-[#6F6357] rounded"
                >
                  {facility}
                </span>
              ))}
            </div>
          </div>
        )} */}
      </div>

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
  const ITEMS_PER_PAGE = 6;
  const { data: banner } = useBanners();
  const searchParams = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [categories, setCategories] = useState<string[]>(["ALL"]);
  const [activeCategory, setActiveCategory] = useState("ALL");

  const { data: rooms, isLoading, } = useRooms(0);
  const { data: roomTypesData, isLoading: RoomTypesLoading } = useRoomTypes();

  useEffect(() => {
    console.log("Backend URL:", BACKEND_URL);
  }, [BACKEND_URL])

  useEffect(() => {
    console.log("Rooms Data:", rooms);
  }, [rooms])
  useEffect(() => {
    if (roomTypesData?.length) {
      const roomCategories = roomTypesData.map(
        (type: any) => type.name.toUpperCase()
      );

      setCategories(["ALL", ...roomCategories]);
    }
  }, [roomTypesData]);

  useEffect(() => {
    const categoryQuery = searchParams.get("category");
    if (categoryQuery) {
      setActiveCategory(categoryQuery);
    }
  }, [searchParams]);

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
        slug: room.slug,

        // room_type is OBJECT → use name safely
        type: room.room_type?.name || "Standard",

        // normalize category safely
        category: room.room_type?.name?.toUpperCase() || "SINGLE",

        image,
      };
    }) || [];

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const filteredRooms =
    activeCategory === "ALL"
      ? mappedRooms
      : mappedRooms.filter((room: { category: string; }) => room.category === activeCategory);

  const totalPages = Math.ceil(
    filteredRooms.length / ITEMS_PER_PAGE
  );

  const paginatedRooms = filteredRooms.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    console.log("Mapped Rooms:", paginatedRooms);
  }, [paginatedRooms])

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
    <div className="bg-himalyan-2 min-h-screen">
      {/* HERO */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src={getImageUrl(banner?.rooms_page) || "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80"}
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

          {/* ROOM TYPE FILTER BUTTONS (FROM BACKEND) */}
          <div className="flex items-center gap-3 flex-wrap mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`  ${inter.className} px-5 py-2.5 text-[14px] tracking-[0.15em] uppercase border transition-all duration-200 cursor-pointer  ${activeCategory === category
                  ? "bg-foreground text-background border-foreground/80"
                  : "bg-transparent text-foreground/80 border-foreground/80/40 hover:bg-foreground hover:text-background"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {paginatedRooms.map((room: Room) => (
              <RoomCard
                key={room.id}
                room={room}
              />
            ))}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center border-t border-foreground/20 pt-8">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
