"use client";

import React from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import { useAppSelector } from "@/store/hooks";
import type { RoomType } from "@/store/features/website-content-slice";
import { getImageUrl } from "@/utils/getImageUrl";
import { useRouter } from "next/navigation";

const inter = Inter({ subsets: ["latin"] });

const DEFAULT_AMENITIES = [
  "Wifi",
  "Hair dryer",
  "Wardrobe",
  "Air Conditioning",
  "Hot Shower",
];

function RoomCard({ room, wide = false }: { room: RoomType; wide?: boolean }) {
  const router = useRouter();
  const imageUrl = room.image ?? '';
  const priceLabel = `FROM: $${room.starting_price.toLocaleString()}/NIGHT`;

  return (
    <div className="group cursor-pointer"
      onClick={() => router.push(`/hotelrooms?category=${encodeURIComponent(room.name.toUpperCase())}`)}>
      <div
        className="relative overflow-hidden"
        style={{ height: wide ? "490px" : "410px" }}
      >
        <Image
          src={getImageUrl(imageUrl)}
          alt={room.name}
          fill
          unoptimized
          sizes={wide ? "100vw" : "50vw"}
          className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-foreground/20" />
      </div>

      <div className="bg-background px-6 py-5">
        {/* Room  */}
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-foreground text-3xl md:text-4xl font-light mb-3 leading-snug"
          dangerouslySetInnerHTML={{
            __html: room?.name || "",
          }}>
          {/* {room.name} */}
        </h3>

        {/* Amenities */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
          {DEFAULT_AMENITIES.map((a, i) => (
            <span
              key={a}
              className={`${inter.className} flex items-center gap-2 text-foreground text-xs font-semibold uppercase tracking-[0.08em]`}
            >
              {i > 0 && <span className="text-foreground font-bold">•</span>}
              {a}
            </span>
          ))}
        </div>

        {/* Price */}
        <p
          className={`${inter.className} text-foreground text-[12px] font-semibold tracking-[0.14em] uppercase`}
        >
          {priceLabel}
        </p>
      </div>
    </div>
  );
}

// Skeleton card shown while loading
function RoomCardSkeleton({ wide = false }: { wide?: boolean }) {
  return (
    <div className="animate-pulse">
      <div
        className="bg-foreground/10"
        style={{ height: wide ? "490px" : "410px" }}
      />
      <div className="bg-background px-6 py-5 space-y-3">
        <div className="h-8 w-2/3 bg-foreground/10 rounded" />
        <div className="flex gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-3 w-14 bg-foreground/10 rounded" />
          ))}
        </div>
        <div className="h-3 w-32 bg-foreground/10 rounded" />
      </div>
    </div>
  );
}

const RoomSection = () => {
  const { room_types, status } = useAppSelector((state) => state.websiteContent);

  const isLoading = status === "idle" || status === "loading";

  // First room gets the wide layout, the rest go in the 2-col grid
  const wideRoom = room_types[0] ?? null;
  const halfRooms = room_types.slice(1);

  return (
    <section className="bg-background py-10 lg:py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-start text-start mb-14">
          <p
            className={`${inter.className} text-[13px] font-medium tracking-[0.22em] uppercase text-foreground mb-3`}
          >
            Accommodations
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-foreground leading-tight"
          >
            Rooms &amp; Suites
          </h2>
        </div>

        {/* Loading state */}
        {isLoading && (
          <div className="flex flex-col gap-4">
            <RoomCardSkeleton wide />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <RoomCardSkeleton />
              <RoomCardSkeleton />
            </div>
          </div>
        )}

        {/* Error state */}
        {status === "failed" && (
          <p className="text-center text-foreground/60 py-16">
            Failed to load rooms. Please try again later.
          </p>
        )}

        {/* Empty state */}
        {status === "succeeded" && room_types.length === 0 && (
          <p className="text-center text-foreground/60 py-16">
            No rooms available at this time.
          </p>
        )}

        {/* Rooms grid */}
        {status === "succeeded" && room_types.length > 0 && (
          <div className="flex flex-col gap-4">
            {/* First room — wide */}
            {wideRoom && <RoomCard room={wideRoom} wide />}

            {/* Remaining rooms — 2-col grid */}
            {halfRooms.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {halfRooms?.slice(0, 3).map((room) => (
                  <RoomCard key={room.id} room={room} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default RoomSection;