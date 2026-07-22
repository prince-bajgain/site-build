"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { z } from "zod";
import type { Room, RoomDetailSchema, RoomFacilityItem } from "@/schema/public/room";
import { getRoomBySlug } from "@/services/public/room.api";
import { getImageUrl } from "@/utils/getImageUrl";
import RoomDetailSkeleton from "@/components/template-nine/skeleton/RoomDetails";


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
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    // Room Facilities Data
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

        if (slug) {
            fetchRoom();
        }
    }, [slug]);

    // Reset the active image whenever a new room is loaded,
    // so the index doesn't stay out of bounds between rooms.
    useEffect(() => {
        setActiveImageIndex(0);
    }, [room?.slug]);

    if (loading) {
        return <RoomDetailSkeleton />;
    }

    if (!room) {
        return (
            <div className="min-h-screen pt-20">
                <p className="text-2xl text-accent">
                    Room not found.
                </p>
            </div>
        );
    }

    const galleryImages =
        room.room_image && room.room_image.length > 0
            ? room.room_image.map((img) => getImageUrl(img.image))
            : room.main_image
                ? [getImageUrl(room.main_image)]
                : ["/placeholder.jpg"];

    // The image actually shown now depends on activeImageIndex,
    // so the arrows have something to control.
    const displayedImage = galleryImages[activeImageIndex] ?? "/placeholder.jpg";

    const handlePrevImage = () => {
        setActiveImageIndex((prev) =>
            prev === 0 ? galleryImages.length - 1 : prev - 1
        );
    };

    const handleNextImage = () => {
        setActiveImageIndex((prev) =>
            prev === galleryImages.length - 1 ? 0 : prev + 1
        );
    };

    return (
        <div className="min-h-screen bg-background mx-auto container pt-25 pb-10 lg:pt-24">
            <div className="flex flex-col lg:flex-row">

                {/* IMAGE */}
                <div className="relative w-full lg:w-1/2 h-[400px] sm:h-[500px] lg:h-screen lg:sticky lg:top-0">
                    <div className="absolute inset-0 bg-accent/30"></div>

                    <Image
                        key={displayedImage}
                        src={displayedImage}
                        alt={room.name}
                        fill
                        priority
                        unoptimized
                        className="object-cover object-center"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                    />

                    {/* NAV ARROWS */}
                    {galleryImages.length > 1 && (
                        <div className="absolute bottom-6 right-6 z-20 flex gap-2">
                            <button
                                type="button"
                                onClick={handlePrevImage}
                                aria-label="Previous image"
                                className="w-9 h-9 flex items-center justify-center bg-background/80 hover:bg-background text-accent transition-colors cursor-pointer"
                            >
                                <ChevronLeft size={18} />
                            </button>
                            <button
                                type="button"
                                onClick={handleNextImage}
                                aria-label="Next image"
                                className="w-9 h-9 flex items-center justify-center bg-background/80 hover:bg-background text-accent transition-colors cursor-pointer"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    )}

                    {/* DOTS (optional visual indicator of which image is active) */}
                    {galleryImages.length > 1 && (
                        <div className="absolute bottom-6 left-6 z-20 flex gap-2">
                            {galleryImages.map((_, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => setActiveImageIndex(index)}
                                    aria-label={`Go to image ${index + 1}`}
                                    className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                                        index === activeImageIndex
                                            ? "bg-background"
                                            : "bg-background/40"
                                    }`}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* DETAILS */}
                <div className="w-full lg:w-1/2 px-8 md:px-14 lg:px-16 py-10 lg:py-16 flex flex-col justify-center">

                    <h1 className="text-4xl md:text-5xl font-light text-accent mb-2"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {room.name}
                    </h1>

                    <p className="text-base text-accent/70 mb-8"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {room.capacity} Guest · {room.room_type.name}
                    </p>


                    <h2 className="text-2xl font-light text-accent mb-6"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Facilities
                    </h2>

                    <div className="flex flex-wrap gap-5  mb-8">
                        {room.facilities?.map((facility, index) => (
                            <div
                                key={index}
                                className="flex  gap-3 text-accent/70"
                            >
                                <span
                                    className="text-sm"
                                    style={{
                                        fontFamily: "'Cormorant Garamond', serif",
                                    }}
                                >
                                    {facility.name}
                                </span>
                            </div>
                        ))}
                    </div>

                    <hr className="border-accent/30 mb-8" />

                    {/* PRICE */}
                    <p className="text-xs tracking-[0.15em] uppercase text-accent/70 mb-2"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Total Price
                    </p>

                    <p className="text-3xl md:text-4xl font-light text-accent mb-8"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Rs {room.price.toLocaleString()}/Night
                    </p>

                    {/* BUTTONS */}
                    <button
                        className="w-full py-4 bg-secondary hover:bg-secondary text-white text-[12px] tracking-[0.2em] uppercase font-light transition-colors mb-4 cursor-pointer"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        onClick={() => router.push(`/hotelrooms/${room.slug}/booking`)}
                    >
                        Book Now
                    </button>

                    <button
                        className="w-full py-4 border border-secondary text-secondary hover:bg-secondary text-[12px] tracking-[0.2em] uppercase font-light transition-colors"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                        Contact Us
                    </button>

                </div>
            </div>
        </div>
    );
}