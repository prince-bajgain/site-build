"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

import type { z } from "zod";
import { RoomDetailSchema } from "@/schema/public/room";
import { getRoomBySlug } from "@/services/public/room.api";
import RoomDetailSkeleton from "@/components/temp-two/skeleton/RoomSinglePage";
import { getImageUrl } from "@/utils/getImageUrl";

type RoomDetail = z.infer<typeof RoomDetailSchema>;

interface RoomDetailProps {
    slug: string;
}

export default function RoomDetailPage({ slug }: RoomDetailProps) {
    const router = useRouter();

    const [room, setRoom] = useState<RoomDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [current, setCurrent] = useState(0);

    const roomFacilities = room?.facilities?.map((f) => f.name) || [];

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

        if (slug) fetchRoom();
    }, [slug]);

    if (loading) return <RoomDetailSkeleton />;

    if (!room) {
        return (
            <div className="min-h-screen pt-20">
                <p className="text-2xl text-neutral-500">Room not found.</p>
            </div>
        );
    }

    const images =
        room.room_image && room.room_image.length > 0
            ? room.room_image.map((img: any) => getImageUrl(img?.image || img))
            : [getImageUrl(room.main_image)];

    const prev = () => setCurrent((i) => (i === 0 ? images.length - 1 : i - 1));
    const next = () => setCurrent((i) => (i === images.length - 1 ? 0 : i + 1));

    return (
        <main className="bg-[#F5F3F2] min-h-screen px-6 lg:px-8 py-10">
            <div className="max-w-7xl mx-auto">

                {/* Image Slider */}
                <div className="relative w-full overflow-hidden mb-6" style={{ height: "500px" }}>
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
                </div>

                {/* Content Row */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">

                    {/* Left: Room Info + Facilities */}
                    <div className="flex flex-col gap-5">

                        {/* Room Name + Meta */}
                        <div>
                            <h1
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                className="text-3xl font-light text-accent mb-1"
                            >
                                {room.name}
                            </h1>
                            <p className="text-[14px] text-accent flex items-center gap-2 font-semibold">
                                <span style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                    {room.capacity} Guest
                                </span>
                                <span className="text-accent">·</span>
                                <span style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                    {room.room_type.name}
                                </span>
                            </p>
                        </div>

                        {/* Facilities Card */}
                        <div className="border border-secondary/20 bg-background p-6 h-full">
                            <h3
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                className="text-4xl font-light text-accent mb-5"
                            >
                                Facilities
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-4">
                                {roomFacilities.map((f, i) => (
                                    <div key={i} className="flex items-center gap-2.5">
                                        <span className="shrink-0 text-accent"></span>
                                        <span
                                            className="text-[17px]"
                                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                        >
                                            {f}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Price + Booking */}
                    <div className="flex flex-col border border-secondary/20 bg-background p-7 h-fit gap-5">
                        <div>
                            <p className="text-[13px] font-light tracking-[0.18em] uppercase text-accent mb-2">
                                Total Price
                            </p>
                            <p
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                className="text-4xl font-light text-accent leading-tight"
                            >
                                Rs {room.price.toLocaleString()}/night
                            </p>
                        </div>

                        <button
                            className="w-full bg-secondary hover:bg-secondary/90 text-white text-xs font-bold tracking-[0.2em] uppercase py-4 transition-colors duration-200 cursor-pointer"
                            onClick={() => router.push(`/hotelrooms/${room.slug}/booking`)}
                        >
                            Book Now
                        </button>

                        <button
                            className="w-full border border-secondary/20 text-accent text-xs font-bold tracking-[0.2em] uppercase py-4 transition-colors duration-200 cursor-pointer"
                            onClick={() => router.push(`/contact`)}
                        >
                            Contact Us
                        </button>
                    </div>

                </div>
            </div>
        </main>
    );
}