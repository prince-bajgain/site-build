"use client";

import Pagination from "@/components/common/pagination";
import { useRooms, useRoomTypes } from "@/hooks/public/room";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";



export default function RoomsGridSection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [categories, setCategories] = useState<string[]>(["ALL"]);
  const [activeCategory, setActiveCategory] = useState(searchParams.get("category") || "ALL");

  useEffect(() => {
    const categoryQuery = searchParams.get("category");
    if (categoryQuery) {
      setActiveCategory(categoryQuery);
    }
  }, [searchParams]);

  const [page, setPage] = useState(1)
  const { data: roomResponse, isLoading, isFetching } = useRooms(undefined, page)
  const roomList = roomResponse?.results ?? []
  const totalPages = roomResponse?.totalPages ?? 0
  const { data: roomTypesData, isLoading: RoomTypesLoading } = useRoomTypes();

  useEffect(() => {
    if (roomTypesData?.length) {
      const roomCategories = roomTypesData.map(
        (type: any) => type.name.toUpperCase()
      );

      setCategories(["ALL", ...roomCategories]);
    }
  }, [roomTypesData]);

  const mappedRooms = roomList.map((room: any) => {
    const image =
      room.images?.[0]?.image ||
      room.main_image ||
      "/placeholder.jpg";

    return {
      id: room.id,
      name: room.name || `Room ${room.room_number}`,
      price: Number(room.price),
      slug: room.slug || `room-${room.id}`,
      guests: room.capacity || 0,
      amenities: room.facilities || [],
      type: room.room_type?.name || "Standard",
      category: room.room_type?.name?.toUpperCase() || "SINGLE",
      image,
    };
  })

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
        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => {
              setActiveCategory(category)
              setPage(1)
            }}
            className={`border cursor-pointer px-5 py-2.5 text-xs lg:text-sm font-medium uppercase tracking-[0.16em] transition-all duration-200
              ${activeCategory === category
                ? "border-primary bg-primary text-white"
                : "border-accent/40 bg-transparent text-accent/40 hover:border-primary hover:bg-primary hover:text-white"
              }`}
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredRooms.length === 0 ? (
        <p className="py-20 text-center text-xl font-light text-accent/40">
          No rooms found in this category.
        </p>
      ) : (
        <div
          className={`grid grid-cols-1 gap-4 lg:gap-8 sm:grid-cols-2 ${isFetching ? "opacity-60 pointer-events-none" : ""}`}
          style={{ padding: "0 1px" }}
        >
          {filteredRooms.map((room: any, index: number) => (
            <div
              key={index}
              className="group flex flex-col"
            >
              <div className="relative aspect-5/3 overflow-hidden"
                onClick={() => router.push(`/hotelrooms/${room.slug}`)}>
                <Image
                  src={getImageUrl(room.image)}
                  fill
                  alt={room.name}
                  className="object-cover transition-transform cursor-pointer duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/10 transition-all duration-300 group-hover:bg-primary/10" />
              </div>

              <div className="flex flex-col gap-3 p-4">
                <p className="text-xl font-semibold text-primary"
                  dangerouslySetInnerHTML={{
                    __html: room.name || "",
                  }}>
                  {/* {room.name} */}
                </p>

                <div className="flex flex-wrap gap-x-1.5 gap-y-1">
                  {room.amenities.map((a: any, index: number) => (
                    <span
                      key={index}
                      className="text-[15px] font-light tracking-[0.04em] text-primary before:mr-0.5 before:text-primary before:content-['•']"
                      dangerouslySetInnerHTML={{
                        __html: a.name || "dddddd",
                      }}
                    >
                      {/* {a.name} */}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-primary/40 pt-3">
                  <p className="text-[18px] font-light text-primary">
                    RS {room.price.toLocaleString()}
                    <span className="ml-0.5 text-[0.65rem] font-medium tracking-[0.06em]">
                      /Night
                    </span>
                  </p>
                  <Link href={`/hotelrooms/${room.slug}`} className="bg-secondary px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] cursor-pointer text-white transition-colors duration-200 hover:bg-secondary/90">
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-4 p-2 border-t border-gray-200 flex items-center justify-center">
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={(p) => {
              setPage(p)
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
          />
        </div>
      )}
    </section>
  );
}
