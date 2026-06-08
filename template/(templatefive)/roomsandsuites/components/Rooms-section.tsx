"use client";

import Pagination from "@/components/common/pagination";
import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";
import { Room, RoomFacilityItem } from "@/schema/public/room";
import { fetchRoomContent } from "@/store/features/template/room-content-slice";
import { useAppDispatch } from "@/store/hooks";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface RoomCardProps {
  room: Room;
  facilityItems?: RoomFacilityItem[];
}

export default function RoomsGridSection({ room }: RoomCardProps) {
  const dispatch = useAppDispatch();
  const [activeRoomTypeId, setActiveRoomTypeId] = useState<number | null>(null);

  const {
    roomData = [],
    roomTypes = [],
    facilityItems = [],
    currentPage,
    totalPages,
  } = useCommonRoomPageData();

  const filtered = roomData.filter((room) => {
    if (activeRoomTypeId === null) return true;

    if (typeof room.room_type === "object" && room.room_type !== null) {
      return room.room_type.id === activeRoomTypeId;
    }

    return room.room_type === activeRoomTypeId;
  });

  const allRoomTypes = [
    { id: null, name: "All" },
    ...roomTypes,
  ];


  // Handle page changes
  const handlePageChange = (newPage: number) => {
    dispatch(
      fetchRoomContent({
        roomTypeId: activeRoomTypeId || undefined,
        page: newPage,
      })
    );
  };

  // Fetch initial data on mount
  useEffect(() => {
    dispatch(fetchRoomContent({ roomTypeId: activeRoomTypeId || undefined, page: 1 }));
  }, [activeRoomTypeId, dispatch]);


  return (
    <section className="w-full px-5 lg:px-20">
      <div className="flex flex-wrap justify-center gap-0.5 px-4 py-10 lg:py-14">
        <button
          onClick={() => setActiveRoomTypeId(null)}
          className={`border px-5 py-2.5 text-xs lg:text-sm font-medium uppercase tracking-[0.16em] transition-all duration-200 ${activeRoomTypeId === null
            ? "border-[#1a1a1a] bg-[#1a1a1a] text-white"
            : "border-[#ccc] bg-transparent text-[#888] hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white"
            }`}
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          All
        </button>

        {allRoomTypes.map((f) => (
          <button
            key={f.id ?? "all"}
            onClick={() => setActiveRoomTypeId(f.id)}
            className={`border px-5 py-2.5 text-xs lg:text-sm font-medium uppercase tracking-[0.16em] transition-all duration-200 cursor-pointer ${activeRoomTypeId === f.id ||
                (activeRoomTypeId === null && f.id === null)
                ? "border-[#1a1a1a] bg-[#1a1a1a] text-white"
                : "border-[#ccc] bg-transparent text-[#888] hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white"
              }`}
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {f.name}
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
          {filtered.map((room) => {

            const roomFacilities =
              room.facilities
                ?.map((id: number) => facilityItems.find((f) => f.id === id)?.name)
                .filter(Boolean)
                .slice(0, 6) || [];

            return (
              <Link
                href={`/roomsandsuites/${room.id}`}
                key={room.id}
                className="group flex flex-col"
              >
                <div className="relative aspect-5/3 overflow-hidden">
                  <Image
                    src={room.main_image || ""}
                    fill
                    unoptimized
                    alt={room.name}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col gap-3 p-4">
                  <p className="text-xl font-light text-[#000000]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {room.name}
                  </p>

                  <div className="flex flex-wrap gap-x-2 gap-y-1">
                    {roomFacilities.map((amenity: any, index: number) => (
                      <span
                        key={index}
                        className="bg-black text-white px-3 py-1 text-sm uppercase tracking-wide"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-[#e5e2dc] pt-3">
                    <p className="text-[20px] font-light text-[#000000]">
                      ${room.price.toLocaleString()}
                      <span className="text-[1rem] font-light text-[#000000]">
                        /Night
                      </span>
                    </p>

                    <button className="bg-[#000000] px-4 py-4 text-xs font-medium uppercase tracking-[0.18em] cursor-pointer text-white transition-colors duration-200 hover:bg-[#000000]">
                      Book Now
                    </button>
                  </div>

                </div>
              </Link>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center border-t border-foreground/20 pt-8">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </section>
  );
}
