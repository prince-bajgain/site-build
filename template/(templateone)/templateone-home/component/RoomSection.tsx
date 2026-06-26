"use client";

import Image from "next/image";
import { useAppSelector } from "@/store/hooks";
import type { RoomType } from "@/store/features/website-content-slice";
import { getImageUrl } from "@/utils/getImageUrl";
import { useRouter } from "next/navigation";

function RoomCard({ room }: { room: RoomType }) {
  const router = useRouter();
  const imageUrl =
    room.image ?? "/placeholder-room.webp";

  return (
    <div
      className="relative group cursor-pointer h-full gap-6"
      onClick={() => router.push(`/hotelrooms?category=${encodeURIComponent(room.name.toUpperCase())}`)}
    >
      {/* Image */}
      <Image
        src={getImageUrl(imageUrl)}
        alt={room.name}
        fill
        unoptimized
        className="object-cover object-center"
        sizes="(max-width: 768px) 100vw, 33vw"
      />


      {/* Default gradient */}
      <div className="absolute inset-0 bg-linear-to-t from-foreground/80 via-foreground/20 to-transparent transition-opacity duration-400 group-hover:opacity-0" />

      {/* Hover gradient */}
      <div className="absolute inset-0 bg-linear-to-t from-foreground/90 via-foreground/55 to-foreground/10 opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

      {/* Default — price + title only */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 transition-opacity duration-300 group-hover:opacity-0">
        <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-secondary mb-1">
          From <span>${room.starting_price}/NIGHT</span>
        </p>
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-background text-3xl font-light leading-tight"
        >
          {room.name}
        </h3>
      </div>

      {/* Hover — price + title (no amenities in RoomType) */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-primary mb-1">
          From <span>${room.starting_price}/NIGHT</span>
        </p>
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-background text-3xl font-light leading-tight mb-4"
        >
          {room.name}
        </h3>
      </div>
    </div>
  );
}

export default function LuxuryRoomsSection() {
  const { room_types, status } = useAppSelector((state) => state.websiteContent);

  return (
    <section className="w-full bg-neutral-1 py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-1 lg:px-2">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <p className="text-[14px] font-bold tracking-[0.22em] uppercase text-primary mb-5">
            Accommodations
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-foreground mb-4 leading-tight"
          >
            Luxury Rooms &amp; Suites
          </h2>
          <span className="block w-16 h-0.5 bg-primary" />
        </div>

        {/* Loading */}
        {status === "loading" && (
          <div className="flex justify-center items-center h-[460px]">
            <p className="text-foreground/50 tracking-widest uppercase text-sm animate-pulse">
              Loading rooms…
            </p>
          </div>
        )}

        {/* Cards Grid */}
        {status === "succeeded" && room_types.length > 0 && (
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
            style={{ height: "460px" }}
          >
            {room_types.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {status === "succeeded" && room_types.length === 0 && (
          <div className="col-span-full">
            <div className="col-span-full text-lg text-center text-primary/80 font-light tracking-wide py-10">
              No Rooms Available
            </div>
          </div>
        )}

      </div>
    </section>
  );
}