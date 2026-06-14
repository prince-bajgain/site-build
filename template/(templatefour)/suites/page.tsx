"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { rooms } from "./rooms-data";
import { useRooms, useRoomTypes } from "@/hooks/public/room";
import { getImageUrl } from "@/utils/getImageUrl";
import { useBanners } from "@/hooks/public/banner";
import { useRouter, useSearchParams } from "next/navigation";

function RoomCard({ room }: { room: (typeof rooms)[0] }) {
    return (
        <div className="bg-background rounded-2xl overflow-hidden flex flex-col group">
            {/* Image — clickable */}
            <Link href={`/hotelrooms/${room.slug}`} className="relative w-full aspect-4/3 overflow-hidden block">
                <Image
                    src={getImageUrl(room.image)}
                    alt={room.title || "RoomImage"}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                />
            </Link>

            {/* Content */}
            <div className="p-4 flex flex-col gap-3 flex-1">
                <Link href={`/hotelrooms/${room.slug}`}>
                    <h3 className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
                        {room.title}
                    </h3>
                </Link>

                <ul className="flex flex-wrap gap-x-3 gap-y-2">
                    {room.facilities.map((a,index) => (
                        <li
                            key={index}
                            className="flex items-center gap-2 text-sm text-foreground/70"
                        >
                            <span className="w-1.5 h-1.5 text-sm rounded-full bg-primary/80" />
                            {a.name}
                        </li>
                    ))}
                </ul>

                {/* Price + Button */}
                <div className="flex items-center justify-between mt-auto pt-3">
                    <div>
                        <span className="text-primary font-semibold text-xl ">
                            {room.price}
                        </span>
                        <span className="text-primary text-]xl ml-1">/ NIGHT</span>
                    </div>

                    <Button
                        className="bg-primary hover:bg-primary text-background rounded-full px-8 py-6 text-sm"
                        asChild
                    >
                        <Link href={`/hotelrooms/${room.slug}`}>Book Now</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default function RoomsPage() {
     const { data: banner } = useBanners();
     const searchParams = useSearchParams();
    const [categories, setCategories] = useState<string[]>(["ALL"]);
    const [activeCategory, setActiveCategory] = useState("ALL");
       const router = useRouter();

    const { data: rooms, isLoading } = useRooms();
    const { data: roomTypesData, isLoading: RoomTypesLoading } = useRoomTypes();

        useEffect(() => {
        const categoryQuery = searchParams.get("category");
        if (categoryQuery) {
            setActiveCategory(categoryQuery);
        }
    }, [searchParams]);

        useEffect(() => {
        if (roomTypesData?.length) {
            const roomCategories = roomTypesData.map(
                (type: any) => type.name.toUpperCase()
            );

            setCategories(["ALL", ...roomCategories]);
        }
    }, [roomTypesData]);

    useEffect(() => {
        if (roomTypesData?.length) {
            const roomCategories = roomTypesData.map(
                (type: any) => type.name.toUpperCase()
            );

            setCategories(["ALL", ...roomCategories]);
        }
    }, [roomTypesData]);

    const mappedRooms =
        (rooms as any)?.map((room: any) => {
            const image =
                room.images?.[0]?.image ||
                room.main_image ||
                "/placeholder.jpg"; // fallback prevents crash


            return {
                id: room.id,
                name: room.name || `Room ${room.room_number}`,
                price: Number(room.price),
                guests: room.capacity || 0,
                slug: room.slug || `room-${room.id}`,
                facilities: room.facilities || [],

                // room_type is OBJECT → use name safely
                type: room.room_type?.name || "Standard",

                // normalize category safely
                category: room.room_type?.name?.toUpperCase() || "SINGLE",

                image,
            };
        }) || [];

    const filteredRooms =
        activeCategory === "ALL"
            ? mappedRooms
            : mappedRooms.filter((room: { category: string; }) => room.category === activeCategory);

    if (isLoading || RoomTypesLoading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
                {/* Spinner */}
                <div className="w-10 h-10 border-4 border-background border-t-foreground rounded-full animate-spin"></div>

                {/* Text */}
                <p className="text-foreground/80 text-lg font-medium">
                    Loading rooms...
                </p>
            </div>
        );
    }


    return (
        <main className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative h-95 md:h-107.5 lg:h-122.5 overflow-hidden">
                <Image
                    src={getImageUrl(banner?.rooms_page) || "/goa_baech.jpg"}
                    alt="Rooms & Suites"
                    fill
                    priority
                    className="object-cover object-center"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-foreground/40 z-10" />

                {/* Heading */}
                <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 lg:px-16">
                    <h1 className="font-gill-sans text-3xl font-bold text-background md:text-4xl lg:text-5xl">
                        Rooms & Suites
                    </h1>
                </div>
            </section>

            {/* Content */}
            <section className="bg-background mx-auto px-6 lg:px-18 py-18 md:py-22">
                <div className="max-w-7xl mx-auto ">
                    <div className="flex items-center justify-center gap-3 mb-12 flex-wrap">
                        {categories.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveCategory(tab)}
                                className={cn(
                                    "px-6 py-4 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 border cursor-pointer",
                                    activeCategory === tab
                                        ? "bg-primary text-neutral-1 border-primary"
                                        : "bg-background text-neutral-7 border-background hover:border-primary hover:text-primary"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                </div>


                {/* Room Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredRooms.map((room: any) => (
                        <RoomCard key={room.id} room={room} />
                    ))}
                </div>

                {/* Empty State */}
                {filteredRooms.length === 0 && (
                    <div className="text-center py-20 text-foreground/20">
                        No rooms available in this category.
                    </div>
                )}
            </section>
        </main>
    );
}