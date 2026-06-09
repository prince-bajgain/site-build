"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Waves, Wind, Shield, Dumbbell, Car, Wine, ParkingCircle } from "lucide-react";
import { useRouter, useParams } from "next/navigation";

import type { z } from "zod";
import { Room, RoomDetailSchema, RoomFacilityItem } from "@/schema/public/room";
import { getRoomBySlug } from "@/services/public/room.api";

// const roomImages = [
//   "https://images.unsplash.com/photo-1596178060810-72f53ce9a65c?w=1200&q=80",
//   "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
//   "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80",
//   "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&q=80",
// ];

// const facilities = [
//   { icon: <Waves className="w-4 h-4" />, label: "Infinity Pool" },
//   { icon: <Wind className="w-4 h-4" />, label: "Central Cooling" },
//   { icon: <Shield className="w-4 h-4" />, label: "24/7 Security" },
//   { icon: <Dumbbell className="w-4 h-4" />, label: "Private Gym" },
//   { icon: <Car className="w-4 h-4" />, label: "Underground Parking" },
//   { icon: <ParkingCircle className="w-4 h-4" />, label: "Underground Parking" },
//   { icon: <Wine className="w-4 h-4" />, label: "Wine Cellar" },
// ];

type RoomDetail = z.infer<typeof RoomDetailSchema>;

interface RoomCardProps {
  rooms: Room;
  facilityItems?: RoomFacilityItem[];
}

export default function RoomDetailPage({
  rooms, facilityItems = [],
}: RoomCardProps) {
  const router = useRouter();
  const params = useParams<{ slug: string }>();

  const [room, setRoom] = useState<RoomDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);

  // Room Facilities Data
  const roomFacilities = room?.facilities?.map((f) => f.name) || [];

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setLoading(true);

        const res = await getRoomBySlug(params.slug);
        setRoom(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (params.slug) {
      fetchRoom();
    }
  }, [params.slug]);

  if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p>Loading...</p>
    </div>
  );
}

if (!room) {
  return (
    <div className="min-h-screen pt-20">
      <p className="text-2xl text-neutral-500">
        Room not found.
      </p>
    </div>
  );
}

  const prev = () => setCurrent((i) => (i === 0 ? room.room_image.length - 1 : i - 1));
  const next = () => setCurrent((i) => (i === room.room_image.length - 1 ? 0 : i + 1));

  return (
    <main className="bg-[#F5F3F2] min-h-screen px-6 lg:px-8 py-10">
      <div className="max-w-7xl mx-auto">

        {/* ─── Image Slider ─── */}
        <div className="relative w-full overflow-hidden mb-6" style={{ height: "500px" }}>
          {room.room_image.map((src, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-700 ${idx === current ? "opacity-100 z-10" : "opacity-0 z-0"}`}
            >
              <Image
                src={src}
                alt={`Room image ${idx + 1}`}
                fill
                className="object-cover object-center"
                sizes="100vw"
                priority={idx === 0}
              />
            </div>
          ))}

          {/* Arrow Buttons */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            <button
              onClick={prev}
              className="w-10 h-10 bg-white/90 hover:bg-[#D4CDC6] flex items-center justify-center text-neutral-700 transition-colors cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 bg-white/90 hover:bg-[#D4CDC6] flex items-center justify-center text-neutral-700 transition-colors cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>

          {/* Dot indicators */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 mt-14">
            {room.room_image.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 cursor-pointer ${i === current ? "w-5 h-1.5 bg-[#3D3028]" : "w-1.5 h-1.5 bg-white/60"}`}
              />
            ))}
          </div>
        </div>

        {/* ─── Content Row ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">

          {/* ─── Left: Room Info + Facilities ─── */}
          <div className="flex flex-col gap-5">

            {/* Room Name + Meta */}
            <div>
              <h1
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-3xl font-light text-[#1A1A2E] mb-1"
              >
                Room {room.room_number}
              </h1>
              <p className="text-[14px] text-[#6F6357] flex items-center gap-2 font-semibold">
                <span style={{ fontFamily: "'Cormorant Garamond', serif" }}>{room.capacity} Guest</span>
                <span className="text-[#6F6357]">·</span>
                <span style={{ fontFamily: "'Cormorant Garamond', serif" }}>{room.room_type.name}</span>
              </p>
            </div>

            {/* Facilities Card */}
            <div className="border border-neutral-200 bg-[#D4CDC6] p-6 h-full">
              <h3
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-4xl font-light text-[#1A1A2E] mb-5"
              >
                Facilities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-4">
                {roomFacilities.map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-neutral-600">
                    <span className="shrink-0 text-neutral-500"></span>
                    <span className="text-[17px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* ─── Right: Price + Booking ─── */}
          <div className="flex flex-col border border-neutral-200 bg-[#D4CDC6] p-7 h-fit gap-5">
            <div>
              <p className="text-[13px] font-light tracking-[0.18em] uppercase text-[#6F6357] mb-2">
                Total Price
              </p>
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-4xl font-light text-[#1A1A2E] leading-tight"
              >
                Rs {room.price.toLocaleString()}/night
              </p>
            </div>

            <button className="w-full bg-[#3D3028] hover:bg-[#2a201a] text-white text-xs font-bold tracking-[0.2em] uppercase py-4 transition-colors duration-200 cursor-pointer"
              onClick={() => router.push(`/hotelrooms/${room.slug}/booking`)}>
              Book Now
            </button>

            <button className="w-full border border-[#463F37] text-[#463F37] text-xs font-bold tracking-[0.2em] uppercase py-4 transition-colors duration-200 cursor-pointer"
              onClick={() => router.push(`/contact`)}>
              Contact Us
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}