"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Wifi, Wind, Dumbbell, Shield, Car, Wine, Tv, Coffee, Bath, Utensils } from "lucide-react";
import { useRouter } from "next/navigation";
import { getRoomBySlug } from "@/services/public/room.api";
import { getImageUrl } from "@/utils/getImageUrl";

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

  const fontStyle = {
    fontFamily: "Arial, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
  };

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
      <div className="bg-white min-h-screen animate-pulse" style={fontStyle}>
        {/* Banner image skeleton */}
        <div className="w-full h-[65vh] lg:h-[90vh] bg-slate-200" />
        
        {/* Content grid skeleton */}
        <div className="container mx-auto py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-start">
            
            {/* Left col */}
            <div className="flex flex-col gap-8">
              <div>
                <div className="h-10 bg-slate-200 rounded w-2/3 mb-3" />
                <div className="h-4 bg-slate-100 rounded w-1/4" />
              </div>

              <div className="border-t border-slate-100 pt-8 space-y-6">
                <div className="h-6 bg-slate-200 rounded w-1/4" />
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-6">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-slate-200 rounded" />
                      <div className="h-4 bg-slate-100 rounded w-2/3" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right col card */}
            <div className="bg-white rounded-xl shadow-md border border-slate-100 p-6 sm:p-8 flex flex-col gap-6">
              <div className="space-y-2">
                <div className="h-3 bg-slate-200 rounded w-1/4" />
                <div className="h-8 bg-slate-200 rounded w-1/2" />
              </div>
              <div className="flex flex-col gap-3 w-full">
                <div className="h-12 bg-slate-200 rounded-lg w-full" />
                <div className="h-12 bg-slate-100 rounded-lg w-full border border-slate-200" />
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }


  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white" style={fontStyle}>
        <p className="text-zinc-400 text-lg tracking-widest uppercase">Room not found</p>
      </div>
    );
  }

  const images: string[] =
    room.room_image && room.room_image.length > 0
      ? room.room_image.map((img: any) => getImageUrl(img?.image || img))
      : [getImageUrl(room.main_image)];

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((i) => (i === 0 ? images.length - 1 : i - 1));
  };
  
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  const facilities: { name: string }[] = room.facilities || [];
  const roomType =
    typeof room.room_type === "object"
      ? room.room_type?.name
      : room.room_type || "Standard Room";

  return (
    <div className="bg-white min-h-screen" style={fontStyle}>
      
      <div className="relative w-full h-[65vh] lg:h-[90vh] overflow-hidden bg-accent/40">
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

        {images.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
            <button
              onClick={prev}
              aria-label="Previous"
              className="w-10 h-10 bg-white/95 hover:bg-white text-accent/90 flex items-center justify-center rounded-lg shadow-md transition-colors cursor-pointer"
            >
              <ChevronLeft size={20} strokeWidth={2} />
            </button>
            <button
              onClick={next}
              aria-label="Next"
              className="w-10 h-10 bg-white/95 hover:bg-white text-accent/90 flex items-center justify-center rounded-lg shadow-md transition-colors cursor-pointer"
            >
              <ChevronRight size={20} strokeWidth={2} />
            </button>
          </div>
        )}
      </div>

      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-start">
          
          <div className="flex flex-col gap-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-accent/90 mb-2" style={fontStyle}>
                {room.name || `Room ${room.room_number}`}
              </h1>
              <p className="text-sm text-accent/40 font-medium" style={fontStyle}>
                {room.capacity} Guest{room.capacity !== 1 ? "s" : ""} <span className="mx-1.5">•</span> {roomType}
              </p>
            </div>

            {facilities.length > 0 && (
              <div className="border-t border-accent/40 pt-8">
                <h2 className="text-xl font-bold text-accent/90 mb-6" style={fontStyle}>
                  Facilities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-6">
                  {facilities.map((f: any, i: number) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 text-accent/40"
                      style={fontStyle}
                    >
                      <span className="text-accent/90 shrink-0">
                        <FacilityIcon name={f.name || f} />
                      </span>
                      <span className="text-sm font-medium">{f.name || f}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-md border border-accent/10 p-6 sm:p-8 flex flex-col gap-6 lg:sticky lg:top-24">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-accent/50 mb-1" style={fontStyle}>
                Total Price
              </p>
              <p className="text-3xl font-bold text-accent/90" style={fontStyle}>
                Rs {Number(room.price).toLocaleString()}
                <span className="text-base font-normal text-accent/40">/Night</span>
              </p>
            </div>

            <div className="flex flex-col gap-3 w-full">
              <button
                onClick={() => router.push(`/hotelrooms/${room.slug}/booking`)}
                className="w-full bg-secondary hover:opacity-95 text-white text-sm font-bold tracking-wider uppercase py-3.5 rounded-lg transition-all cursor-pointer text-center"
                style={fontStyle}
              >
                Book Now
              </button>

              <Link
                href="/contact"
                className="w-full border border-secondary text-secondary text-sm font-bold tracking-wider uppercase py-3.5 rounded-lg text-center transition-all hover:bg-secondary/5 cursor-pointer block"
                style={fontStyle}
              >
                Contact Us
              </Link>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
