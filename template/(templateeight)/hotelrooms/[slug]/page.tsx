"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Wifi, Wind, Dumbbell, Shield, Car, Wine, Tv, Coffee, Bath, Utensils } from "lucide-react";
import { useRouter } from "next/navigation";
import { getRoomBySlug } from "@/services/public/room.api";
import { getImageUrl } from "@/utils/getImageUrl";

// Map facility names to icons
function FacilityIcon({ name }: { name: string }) {
  const n = name.toLowerCase();
  if (n.includes("wifi") || n.includes("wi-fi") || n.includes("internet")) return <Wifi size={16} />;
  if (n.includes("pool") || n.includes("infinity")) return <Bath size={16} />;
  if (n.includes("gym") || n.includes("fitness")) return <Dumbbell size={16} />;
  if (n.includes("security") || n.includes("safe")) return <Shield size={16} />;
  if (n.includes("parking") || n.includes("garage")) return <Car size={16} />;
  if (n.includes("wine") || n.includes("cellar") || n.includes("bar") || n.includes("minibar")) return <Wine size={16} />;
  if (n.includes("tv") || n.includes("television")) return <Tv size={16} />;
  if (n.includes("coffee") || n.includes("tea")) return <Coffee size={16} />;
  if (n.includes("cooling") || n.includes("air") || n.includes("ac")) return <Wind size={16} />;
  if (n.includes("restaurant") || n.includes("dining") || n.includes("breakfast")) return <Utensils size={16} />;
  return <span className="w-4 h-4 rounded-full border border-current inline-block" />;
}

interface Props {
  slug: string;
}

export default function RoomDetailPage({ slug }: Props) {
  const router = useRouter();
  const [room, setRoom] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!slug) return;
    const fetch = async () => {
      try {
        setLoading(true);
        const res = await getRoomBySlug(slug);
        setRoom(res.data ?? res);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="w-full h-[55vh] bg-zinc-200 animate-pulse" />
        <div className="container py-10">
          <div className="h-8 bg-zinc-200 rounded w-1/3 mb-3 animate-pulse" />
          <div className="h-4 bg-zinc-100 rounded w-1/4 animate-pulse" />
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-zinc-400 text-lg tracking-widest uppercase">Room not found</p>
      </div>
    );
  }

  const images: string[] =
    room.room_image && room.room_image.length > 0
      ? room.room_image.map((img: any) => getImageUrl(img?.image || img))
      : [getImageUrl(room.main_image)];

  const prev = () => setCurrent((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setCurrent((i) => (i === images.length - 1 ? 0 : i + 1));

  const facilities: { name: string }[] = room.facilities || [];
  const roomType =
    typeof room.room_type === "object"
      ? room.room_type?.name
      : room.room_type || "Standard Room";

  return (
    <div className="bg-white min-h-screen">

      {/* ── Image carousel ── */}
      <div className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden">
        {images.map((src, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={src}
              alt={`Room image ${idx + 1}`}
              fill
              unoptimized
              priority={idx === 0}
              className="object-cover object-center"
            />
          </div>
        ))}

        {/* Prev / Next — bottom right */}
        {images.length > 1 && (
          <div className="absolute bottom-5 right-5 z-20 flex gap-2">
            <button
              onClick={prev}
              aria-label="Previous"
              className="w-10 h-10 bg-white/90 hover:bg-white text-zinc-800 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
            <button
              onClick={next}
              aria-label="Next"
              className="w-10 h-10 bg-white/90 hover:bg-white text-zinc-800 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>

      {/* ── Content ── */}
      <div className="container py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10 lg:gap-16 items-start">

          {/* ── Left ── */}
          <div className="flex flex-col gap-8">

            {/* Room name + meta */}
            <div>
              <h1
                className="text-3xl sm:text-4xl font-bold tracking-tight uppercase text-[#0d0d0d] mb-2"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {room.name || `Room ${room.room_number}`}
              </h1>
              <p
                className="text-sm text-zinc-500 flex items-center gap-2"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                <span>{room.capacity} Guest{room.capacity !== 1 ? "s" : ""}</span>
                <span>·</span>
                <span>{roomType}</span>
              </p>
            </div>

            {/* Facilities */}
            {facilities.length > 0 && (
              <div>
                <h2
                  className="text-base font-bold tracking-widest uppercase text-[#0d0d0d] mb-5"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  Facilities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
                  {facilities.map((f: any, i: number) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 text-zinc-600"
                      style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                      <span className="text-primary shrink-0">
                        <FacilityIcon name={f.name || f} />
                      </span>
                      <span className="text-sm font-medium">{f.name || f}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Right: Price + Actions ── */}
          <div className="flex flex-col gap-4 border border-zinc-200 p-7 bg-zinc-50">
            <div>
              <p
                className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-400 mb-2"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Total Price
              </p>
              <p
                className="text-3xl font-bold text-[#0d0d0d]"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                Rs {Number(room.price).toLocaleString()}
                <span className="text-base font-normal text-zinc-500">/Night</span>
              </p>
            </div>

            <button
              onClick={() => router.push(`/hotelrooms/${room.slug}/booking`)}
              className="w-full bg-primary hover:bg-primary/90 text-white text-xs font-bold tracking-[0.2em] uppercase py-4 transition-colors duration-200 cursor-pointer"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Book Now
            </button>

            <Link
              href="/contact"
              className="w-full border border-primary text-primary text-xs font-bold tracking-[0.2em] uppercase py-4 text-center transition-colors duration-200 hover:bg-primary hover:text-white"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Contact Us
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
