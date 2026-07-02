"use client";

import { useState } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Pagination from "@/components/common/pagination";
import type { Room, RoomFacilityItem } from "@/schema/public/room";
import { useEffect } from "react";
import { useRooms, useRoomTypes } from "@/hooks/public/room";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import ContactSection from "../temptwo-home/component/ContactSection";
import { RoomsSkeleton } from "@/components/template-four/Skeleton/Room";

const inter = Inter({ subsets: ["latin"] });

interface RoomCardProps {
    room: Room;
    facilityItems?: RoomFacilityItem[];
}

function RoomCard({ room, facilityItems = [] }: RoomCardProps) {
    const router = useRouter();

    return (
        <div
            className="flex flex-col bg-foreground p-3 overflow-hidden group cursor-pointer"
            onClick={() => router.push(`/hotelrooms/${room.slug}`)}
        >
            {/* Image */}
            <div className="relative overflow-hidden h-70 w-full">
                <Image
                    src={getImageUrl(room.image) || "/placeholder.jpg"}
                    alt={room.name}
                    fill
                    className="object-cover object-center transition-transform duration-700 cursor-pointer ease-in-out group-hover:scale-105"
                    sizes="(max-width: 728px) 100vw, 23vw"
                />
            </div>

            <div className="px-5 pt-5 pb-3">
                <div className="flex items-start justify-between gap-4 mb-1">
                    <h3
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-3xl font-light text-primary"
                    >
                        {room.name}
                    </h3>
                    <span className="text-sm md:text-lg font-light text-primary whitespace-nowrap mt-1">
                        ${room.price}/night
                    </span>
                </div>

                <p
                    className="text-sm md:text-[18px] font-light text-primary/80 mb-4"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    {room.capacity} Guests <span className="mx-1.5">·</span> {room.slug}
                </p>
            </div>

            <Link
                href={`/hotelrooms/${room.slug}`}
                className={`${inter.className} bg-primary hover:bg-primary/90 text-accent text-center text-xs tracking-[0.2em] uppercase py-4 transition-colors duration-200 cursor-pointer inline-flex items-center justify-center`}
            >
                Book Now
            </Link>
        </div>
    );
}

export default function RoomsSuites() {
    const { data: banner } = useBanners();
    const searchParams = useSearchParams();
    const [page, setPage] = useState(1);
    const [categories, setCategories] = useState<string[]>(["ALL"]);
    const [activeCategory, setActiveCategory] = useState("ALL");

    const { data: roomResponse, isLoading, isFetching } = useRooms(undefined, page);
    const { data: roomTypesData, isLoading: RoomTypesLoading } = useRoomTypes();

    const roomList = roomResponse?.results ?? [];
    const totalPages = roomResponse?.totalPages ?? 0;

    useEffect(() => {
        if (roomTypesData?.length) {
            const roomCategories = roomTypesData.map((type: any) => type.name.toUpperCase());
            setCategories(["ALL", ...roomCategories]);
        }
    }, [roomTypesData]);

    useEffect(() => {
        const categoryQuery = searchParams.get("category");
        if (categoryQuery) setActiveCategory(categoryQuery);
    }, [searchParams]);

    // Reset to page 1 when category changes
    useEffect(() => {
        setPage(1);
    }, [activeCategory]);

    const mappedRooms = roomList.map((room: any) => ({
        id: room.id,
        name: room.name || `Room ${room.room_number}`,
        price: Number(room.price),
        capacity: room.capacity || 0,
        room_number: room.room_number,
        type: room.room_type?.name || "Standard",
        slug: room.slug,
        category: room.room_type?.name?.toUpperCase() || "SINGLE",
        image: room.room_image?.[0]?.image || room.main_image || "/",
    }));

    const filteredRooms =
        activeCategory === "ALL"
            ? mappedRooms
            : mappedRooms.filter((room: { category: string }) => room.category === activeCategory);

    if (isLoading || RoomTypesLoading) return <RoomsSkeleton />;

    return (

        <div className="bg-accent">
            {/* Hero */}
            <section className="relative w-full h-80 md:h-125 overflow-hidden">
                <Image
                    src={getImageUrl(banner?.rooms_page)}
                    alt="Rooms & Suites"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-primary/20" />
                <div className="absolute inset-0 flex items-center  pt-40">
                    <h1
                        style={{ fontFamily: "var(--font-playfair)" }}
                        className="text-accent text-4xl md:text-7xl px-4 lg:px-8 font-semibold tracking-wide"
                    >
                        Rooms & Suites
                    </h1>
                </div>
            </section>

            {/* Rooms Section */}
            <main className="bg-accent min-h-screen px-4 lg:px-8 py-12">
                <div className="max-w-7xl mx-auto px-4 lg:px-8">

                    {/* Filter Buttons */}
                    <div className="flex items-center gap-3 flex-wrap mb-10">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`${inter.className} px-5 py-2.5 text-[14px] tracking-[0.15em] uppercase border transition-all duration-200 cursor-pointer ${activeCategory === category
                                        ? "bg-primary text-accent border-primary"
                                        : "bg-transparent text-primary border-primary/20 hover:bg-primary hover:text-accent hover:border-primary"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        {isFetching && filteredRooms.length > 0 ? (
                            Array.from({ length: 3 }).map((_, i) => (
                                <div key={i} className="flex flex-col bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                                    <div className="h-48 w-full bg-gray-200 animate-pulse" />
                                    <div className="p-4 space-y-3">
                                        <div className="h-6 w-3/4 bg-gray-200 animate-pulse rounded" />
                                        <div className="h-4 w-1/2 bg-gray-200 animate-pulse rounded" />
                                        <div className="h-4 w-1/3 bg-gray-200 animate-pulse rounded" />
                                    </div>
                                </div>
                            ))
                        ) : (
                            filteredRooms.map((room: Room) => (
                                <RoomCard key={room.id} room={room} />
                            ))
                        )}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="mt-4 p-2 border-t border-gray-200 flex items-center justify-center">
                            <Pagination
                                currentPage={page}
                                totalPages={totalPages}
                                onPageChange={(p) => {
                                    setPage(p);
                                    window.scrollTo({ top: 0, behavior: "smooth" });
                                }}
                            />
                        </div>
                    )}
                </div>


            </main>
            <ContactSection />
        </div>
    );
}