"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useRooms, useRoomTypes } from "@/hooks/public/room";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import { Room } from "@/schema/public/room";
import ContactSection from "../landing/component/ContactSection";
import Pagination from "@/components/common/pagination";


function RoomCard({ room }: { room: Room }) {
    const router = useRouter();
    return (
        <div className="flex flex-col group border border-gray-100 shadow-xl  cursor-pointer"
            onClick={() => router.push(`/hotelrooms/${room.slug}`)}
        >
            {/* Image */}
            <div
                className="relative overflow-hidden"
                style={{ height: "450px" }}
            >
                <Image
                    src={getImageUrl(room.image)}
                    alt={room.name}
                    fill
                    className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                />
            </div>

            {/* Content */}
            <div className="pt-5 pb-6  px-4">
                <h3
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-neutral-11 text-3xl font-light mb-3"
                >
                    {room.name}
                </h3>

                <div className="flex flex-wrap items-center gap-0">
                    {room.facilities?.map((facility: any, index) => (
                        <span
                            key={index}
                            className="flex items-center text-sm text-neutral-500"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                            {facility.name}

                            {index < room.facilities.length - 1 && (
                                <span className="mx-2 text-neutral-300">|</span>
                            )}
                        </span>
                    ))}
                </div>

                {/* Price */}
                <p className="mt-6 text-light-4 text-[18px] tracking-wide font-medium"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Rs {room.price.toLocaleString()}/Night
                </p>
            </div>
        </div>
    );
}

const Retreats = () => {
    const { data: banner } = useBanners();
    const searchParams = useSearchParams();
    const [categories, setCategories] = useState<string[]>(["ALL"]);
    const [activeCategory, setActiveCategory] = useState(searchParams.get("category") || "ALL");
    const router = useRouter();

    const [page, setPage] = useState(1)
    const { data: roomResponse, isLoading, isFetching } = useRooms(undefined, page)
    const roomList = roomResponse?.results ?? []
    const totalPages = roomResponse?.totalPages ?? 0
    const { data: roomTypesData, isLoading: RoomTypesLoading } = useRoomTypes();

    useEffect(() => {
        if (roomTypesData?.length) {
            const roomCategories = roomTypesData.map(
                (type: any) => type.name.toUpperCase()
            );

            setCategories(["ALL", ...roomCategories]);
        }
    }, [roomTypesData]);

    useEffect(() => {
        const categoryQuery = searchParams.get("category");
        if (categoryQuery) {
            setActiveCategory(categoryQuery);
        }
    }, [searchParams]);



    const mappedRooms = roomList.map((room: any) => {
        const image =
            room.room_image?.[0]?.image ||
            room.main_image ||
            "/placeholder.jpg";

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
            facilities: room.facilities || []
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
        <div>
            {/* ─── Hero Section ─── */}
            <section className="relative h-107.5 md:h-107.5 lg:h-135 overflow-hidden">
                {/* Background Image */}
                <Image
                    src={getImageUrl(banner?.rooms_page) || "/public/hotel-image.jpg"}
                    alt="Rooms & Suites - Hotel Darbar"
                    fill
                    priority
                    className="object-cover object-center"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/35 z-10" />

                {/* Heading */}
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 lg:px-16">
                    <h1
                        className="text-4xl font-bold text-neutral-1 md:text-5xl lg:text-7xl"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                        Rooms & Suites
                    </h1>
                </div>
            </section>

            <main className="bg-neutral-2 ">
                {/* ─── Filter Tabs ─── */}
                <div className="pt-12 pb-0">
                    <div className="flex items-center justify-center gap-10 px-6 lg:px-10 flex-wrap">
                        {categories.map((cat, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    setActiveCategory(cat)
                                    setPage(1)
                                }}
                                className={`text-[18px] tracking-wide pb-1 transition-colors duration-200 cursor-pointer ${activeCategory === cat
                                    ? "text-light-4 font-medium"
                                    : "text-neutral-8 hover:text-light-4"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    {/* Decorative red SVG underline */}
                    <div className="mt-3 w-full overflow-hidden flex items-center justify-center">
                        <Image src="/Line.png" alt="line" width={1200} height={18} />
                    </div>
                </div>

                {/* ─── Rooms Grid ─── */}
                <div className="max-w-7xl mx-auto px-6 lg:px-10  py-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                        {filteredRooms.length > 0 ? (
                            filteredRooms.map((room: any, index: number) => (
                                <RoomCard key={index} room={room} />
                            ))
                        ) : (
                            isFetching ? (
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
                                <div
                                    className='col-span-full text-lg text-center text-neutral-11 font-light tracking-wide py-10'
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                    No Rooms Available
                                </div>
                            )
                        )}
                    </div>

                    {/* Pagination */}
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
                </div>
            </main>
            <ContactSection />
        </div>
    );
};

export default Retreats;