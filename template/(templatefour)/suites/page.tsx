"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRooms, useRoomTypes } from "@/hooks/public/room";
import { getImageUrl } from "@/utils/getImageUrl";
import { useBanners } from "@/hooks/public/banner";
import { useSearchParams } from "next/navigation";
import ContactSection from "../landing/component/ContactSection";
import { RoomsSkeleton } from "@/components/(public)/loader/Room";
import Pagination from "@/components/common/pagination";

type MappedRoom = {
    id: number;
    name: string;
    price: number;
    capacity: number;
    room_number: string;
    type: string;
    slug: string;
    category: string;
    image: string;
    facilities: { id?: number; name: string }[];
};



function RoomCard({ room }: { room: MappedRoom }) {
    return (
        <div className="bg-background mb-10 rounded-2xl overflow-hidden flex flex-col group shadow-lg">
            {/* Image — clickable */}
            <Link
                href={`/hotelrooms/${room.slug}`}
                className="relative w-full aspect-4/3 overflow-hidden block"
            >
                <Image
                    src={getImageUrl(room.image)}
                    alt={room.name || "Room Image"}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                />
            </Link>

            {/* Content */}
            <div className="p-4 flex flex-col gap-3 flex-1">
                <Link href={`/hotelrooms/${room.slug}`}>
                    <h3 className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
                        {room.name}
                    </h3>
                </Link>

                <ul className="flex flex-wrap gap-x-3 gap-y-2">
                    {room.facilities?.map((facility) => (
                        <li
                            key={facility.id}
                            className="flex items-center gap-2 text-sm text-foreground/70"
                        >
                            <span className="w-1.5 h-1.5 text-sm rounded-full bg-primary/80" />
                            {facility.name}
                        </li>
                    ))}
                </ul>

                {/* Price + Button */}
                <div className="flex items-center justify-between mt-auto pt-3">
                    <div>
                        <span className="text-primary font-semibold text-xl">
                            {room.price}
                        </span>
                        <span className="text-primary text-xl ml-1">/ NIGHT</span>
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

    const [page, setPage] = useState(1)
    const { data: roomResponse, isLoading, isFetching } = useRooms(undefined, page)

    const { data: roomTypesData, isLoading: roomTypesLoading } = useRoomTypes();

    useEffect(() => {
        const categoryQuery = searchParams.get("category");
        if (categoryQuery) setActiveCategory(categoryQuery);
    }, [searchParams]);

    useEffect(() => {
        if (roomTypesData?.length) {
            const roomCategories = roomTypesData.map((type: any) =>
                type.name.toUpperCase()
            );
            setCategories(["ALL", ...roomCategories]);
        }
    }, [roomTypesData]);

    const roomList = roomResponse?.results ?? []
    const totalPages = roomResponse?.totalPages ?? 0

    const mappedRooms: MappedRoom[] = roomList.map((room: any) => {
        const image =
            room.room_image?.[0]?.image || room.main_image || "/placeholder.jpg";
        const facilities = room.facilities ?? room.room_type?.facilities ?? [];

        return {
            id: room.id,
            name: room.name || `Room ${room.room_number}`,
            price: Number(room.price),
            capacity: room.capacity || 0,
            room_number: room.room_number,
            type: room.room_type?.name || "Standard",
            slug: room.slug,
            category: room.room_type?.name?.toUpperCase() || "SINGLE",
            image,
            facilities,
        };
    });

    const filteredRooms =
        activeCategory === "ALL"
            ? mappedRooms
            : mappedRooms.filter((room) => room.category === activeCategory);

    if (isLoading || roomTypesLoading) {
        return <RoomsSkeleton />;
    }

    return (
        <main className="bg-background">
            {/* Hero Section */}
            <section className="relative h-95 md:h-107.5 lg:h-122.5 overflow-hidden">
                <Image
                    src={getImageUrl(banner?.rooms_page) || "/goa_baech.jpg"}
                    alt="Rooms & Suites"
                    fill
                    priority
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-foreground/40 z-10" />
                <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 lg:px-16">
                    <h1 className="font-gill-sans text-3xl font-bold text-background md:text-4xl lg:text-5xl">
                        Rooms & Suites
                    </h1>
                </div>
            </section>

            {/* Content */}
            <section className="bg-background mx-auto px-6 lg:px-18">
                <div className="max-w-7xl mx-auto py-10">
                    <div className="flex items-center justify-center gap-3 mb-12 flex-wrap">
                        {categories.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveCategory(tab)}
                                className={cn(
                                    "px-6 py-4 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 border cursor-pointer",
                                    activeCategory === tab
                                        ? "bg-primary text-neutral-1 border-black"
                                        : "bg-background text-neutral-7 border-black hover:border-primary hover:text-primary"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Room Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-2">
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
                        filteredRooms.map((room) => (
                            <RoomCard key={room.id} room={room} />
                        ))
                    )}
                </div>

                {/* Empty State */}
                {filteredRooms.length === 0 && (
                    <div className="col-span-full flex items-center justify-center min-h-32">
                        <p
                            className="text-lg font-light text-black"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                            No rooms available
                        </p>
                    </div>
                )}

                {totalPages > 1 && (
                    <div className="mt-4 p-2 border-t border-gray-200 flex items-center justify-center">
                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            onPageChange={(p) => {
                                setPage(p)
                                window.scrollTo({ top: 0, behavior: "smooth" })
                            }}
                        />
                    </div>
                )}

            </section>
            <ContactSection />
        </main>
    );
}