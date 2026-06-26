"use client";

import Image from "next/image";
import { useAppSelector } from "@/store/hooks";
import type { RoomType } from "@/store/features/website-content-slice";
import { getImageUrl } from "@/utils/getImageUrl";
import { useRouter } from "next/navigation";

function RoomCard({ room }: { room: RoomType }) {
  const router = useRouter();
  const imageUrl = room.image ?? "/placeholder-room.webp";

  return (
    <div
      className="relative group cursor-pointer h-full overflow-hidden"
      onClick={() => router.push(`/hotelrooms?category=${encodeURIComponent(room.name.toUpperCase())}`)}
    >
      <Image
        src={getImageUrl(imageUrl)}
        alt={room.name}
        fill
        unoptimized
        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, 33vw"
      />

      <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-primary/40 to-transparent" />

      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-secondary mb-1">
          From <span>${room.starting_price}/NIGHT</span>
        </p>
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-accent text-3xl font-light leading-tight capitalize"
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
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center mb-12">
          <p className="text-[14px] font-bold tracking-widest uppercase text-secondary">
            Accommodations
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-primary leading-tight"
          >
            Luxury Rooms &amp; Suites
          </h2>
          <span className="block w-16 h-0.5 bg-secondary mt-3" />
        </div>

        {status === "loading" && (
          <div className="flex justify-center items-center h-115">
            <p className="text-primary/50 tracking-widest uppercase text-sm animate-pulse">
              Loading rooms…
            </p>
          </div>
        )}

        {status === "succeeded" && room_types.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5" style={{ height: "460px" }}>
            {room_types.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        )}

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