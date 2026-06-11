"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";


import type { z } from "zod";
import type { Room, RoomDetailSchema, RoomFacilityItem } from "@/schema/public/room";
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

interface RoomCardProps {
    slug: string;
}


export default function RoomDetailPage({
    slug,
}: RoomCardProps) {
    const router = useRouter();

    const [room, setRoom] = useState<RoomDetail | null>(null);
    const [loading, setLoading] = useState(true);

    // Room Facilities Data
    const roomFacilities = room?.facilities?.map((f) => f.name) || [];


    useEffect(() => {
        const fetchRoom = async () => {
            try {
                setLoading(true);

                const res = await getRoomBySlug(slug);
                // console.log("room data", res.data);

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

    const mainImage = room.main_image ? getImageUrl(room.main_image) : (room.room_image?.[0]?.image ? getImageUrl(room.room_image[0].image) : "/placeholder.jpg");

    return (
        <div className="min-h-screen bg-neutral-1 mx-auto max-w-7xl py-10 lg:pt-24">
            <div className="flex flex-col lg:flex-row">

                {/* IMAGE */}
                <div className="relative w-full lg:w-1/2 h-100 sm:h-125 lg:h-screen lg:sticky lg:top-0">
                    <div className="absolute inset-0 bg-black/30"></div>

                    <Image
                        src={mainImage}
                        alt={room.name}
                        fill
                        priority
                        unoptimized
                        className="object-cover object-center"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                </div>

                {/* DETAILS */}
                <div className="w-full lg:w-1/2 px-8 md:px-14 lg:px-16 py-10 lg:py-16 flex flex-col justify-center">

                    <h1 className="text-4xl md:text-5xl font-light text-neutral-900 mb-2"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Room {room.room_number}
                    </h1>

                    <p className="text-base text-neutral-500 mb-8"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {room.capacity} Guest · {room.room_type.name}
                    </p>

                    {/* FACILITIES (static UI OR dynamic API optional) */}
                    <h2 className="text-2xl font-light text-neutral-800 mb-6"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Facilities
                    </h2>

                    <div className="flex flex-wrap gap-5  mb-8">
                        {roomFacilities?.map((amenity, index) => (
                            <div
                                key={index}
                                className="flex  gap-3 text-neutral-600"
                            >
                                <span
                                    className="text-sm"
                                    style={{
                                        fontFamily: "'Cormorant Garamond', serif",
                                    }}
                                >
                                    {amenity}
                                </span>
                            </div>
                        ))}
                    </div>

                    <hr className="border-neutral-200 mb-8" />

                    {/* PRICE */}
                    <p className="text-xs tracking-[0.15em] uppercase text-neutral-400 mb-2"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Total Price
                    </p>

                    <p className="text-3xl md:text-4xl font-light text-neutral-900 mb-8"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Rs {room.price.toLocaleString()}/Night
                    </p>

                    {/* BUTTONS */}
                    <button
                        className="w-full py-4 bg-light-4 hover:bg-red-800 text-neutral-1 text-[12px] tracking-[0.2em] uppercase font-light transition-colors mb-4 cursor-pointer"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        onClick={() => router.push(`/hotelrooms/${room.slug}/booking`)}
                    >
                        Book Now
                    </button>

                    <button
                        className="w-full py-4 border border-light-4 text-light-4 hover:bg-red-50 text-[12px] tracking-[0.2em] uppercase font-light transition-colors"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                        Contact Us
                    </button>

                </div>
            </div>
        </div>
    );
}