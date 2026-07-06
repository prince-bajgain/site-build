"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Waves,
  Wind,
  Dumbbell,
  ShieldCheck,
  CarFront,
  Wine,
} from "lucide-react";
import { RoomDetailSchema } from "@/schema/public/room";
import type { z } from "zod"
import { getRoomBySlug } from "@/services/public/room.api";
import { BACKEND_URL } from "@/apiConfig/backendURL";

const getImageUrl = (path?: string | null) => {
  if (!path) return "/placeholder.jpg";

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (path.startsWith("/media/")) {
    return `${BACKEND_URL}${path}`;
  }

  return `${BACKEND_URL}/media/${path}`;
};

type RoomDetail = z.infer<typeof RoomDetailSchema>;

interface RoomDetailProps {
  slug: string;
}


export default function RoomDetailPage({ slug }: RoomDetailProps) {
  const router = useRouter();

  const [room, setRoom] = useState<RoomDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);


  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setLoading(true);

        const res = await getRoomBySlug(slug);
        setRoom(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchRoom();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-50 flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="col-span-full flex items-center justify-center min-h-50">
        <p
          className="text-lg font-light text-black"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          No rooms available
        </p>
      </div>
    );
  }


  if (!room) {
    return (
      <main className="min-h-screen bg-[#FBF0E7] flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-semibold text-neutral-800">
            Room not found
          </h1>
          <Link
            href="/hotelrooms"
            className="text-[#D4680A] underline underline-offset-4 hover:text-[#b85a08] transition-colors"
          >
            ← Back to Rooms
          </Link>
        </div>
      </main>
    );
  }

  const images = room.room_image && room.room_image.length > 0
    ? room.room_image.map((img: any) => getImageUrl(img?.image || img))
    : [getImageUrl(room.main_image)];

  const goToPrev = () =>
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const goToNext = () =>
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <main className=" bg-[#FBF0E7] py-6 px-4 sm:px-6 md:py-8 md:px-8">
      <section className="relative w-full h-64 sm:h-80 md:h-95 lg:h-120 rounded-md overflow-hidden">
        <Image
          src={images[current] || "/placeholder.jpg"}
          alt={room.name}
          unoptimized
          fill
          priority
          sizes="(max-width: 768px) 100vw, 80vw"
          className="object-cover object-center transition-all duration-500"
        />
      </section>

      <section className="bg-[#FBF0E7] lg:px-16 mt-4 mx-auto">
        <div className="w-full">

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-4 pb-6 md:pb-8">
            <button
              onClick={goToPrev}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-neutral-1/30 flex items-center justify-center text-neutral-11 bg-neutral-1 hover:bg-[#D4680A] hover:text-white transition-all duration-200 cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={goToNext}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-neutral-1/30 flex items-center justify-center text-neutral-11 bg-neutral-1 hover:bg-[#D4680A] hover:text-white transition-all duration-200 cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </section>

      {/*  Room Info + Price Section  */}
      <section className="bg-[#FBF0E7] px-0 sm:px-4 md:px-8 lg:px-16 pb-10 md:pb-16">
        <div className="max-w-300 mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-12">
            {/* Left — Room Details */}
            <div className="flex-1 min-w-0">
              {/* Title */}
              <h1 className="text-neutral-11 text-xl sm:text-2xl md:text-3xl font-bold mb-2">
                Room {room.name}
              </h1>
              <p className="text-neutral-11 text-sm sm:text-[16px] mb-4 sm:mb-6">
                {room.capacity} Guest · {room.room_type?.name}
              </p>

              {/* Facilities */}
              <div>
                <h2 className="text-neutral-11 text-base sm:text-lg font-semibold mb-2 sm:mb-3">
                  Facilities
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-x-4 sm:gap-x-8 gap-y-3 sm:gap-y-4">
                  {room.facilities.map((f, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 sm:gap-3 text-neutral-11/80 min-w-0"
                    >

                      <span className="text-sm truncate">{f.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Price Card */}
            <div className="w-full lg:w-[320px] shrink-0">
              <div className="bg-neutral-1 border border-neutral-1 rounded-lg p-5 sm:p-6 space-y-4 sm:space-y-5 sticky lg:top-6">
                {/* Total Price */}
                <div>
                  <p className="text-neutral-11 text-xs uppercase tracking-widest mb-1">
                    Total Price
                  </p>
                  <p className="text-neutral-11 text-xl sm:text-2xl md:text-3xl font-bold">
                    Rs {room.price.toLocaleString()}
                    <span className="text-neutral-11 text-sm font-normal ml-1">
                      /night
                    </span>
                  </p>
                </div>

                {/* Book Now */}
                <Button
                  className="w-full bg-[#D4680A] hover:bg-[#b85a08] text-neutral-1 py-5 sm:py-6 rounded-md text-sm sm:text-base transition-all duration-200 hover:shadow-lg hover:shadow-[#D4680A]/20 cursor-pointer"
                  asChild
                >
                  <Link href={`/hotelrooms/${room.slug}/booking`}>Book Now</Link>
                </Button>

                {/* Contact Us */}
                <Button
                  variant="outline"
                  className="w-full border-[#D4680A]/40 text-[#D4680A] hover:bg-[#D4680A]/10 hover:text-[#D4680A] py-5 sm:py-6 rounded-md text-sm sm:text-base transition-all duration-200 cursor-pointer"
                  asChild
                >
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}