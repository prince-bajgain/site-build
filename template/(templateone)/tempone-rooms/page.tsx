"use client";

import { useEffect, useState, Suspense } from "react";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";
import Link from "next/link";
import { useRooms, useRoomTypes } from "@/hooks/public/room";
import { useRouter, useSearchParams } from "next/navigation";
import { Room } from "@/schema/public/room";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import ContactSection from "../templateone-home/component/ContactSection";
import { RoomsSkeleton } from "@/components/(public)/loader/Room";
import Pagination from "@/components/common/pagination";

const RoomsContent = () => {
    const { data: banner } = useBanners();
    const searchParams = useSearchParams();
    const [categories, setCategories] = useState<string[]>(["ALL"]);
    const [activeCategory, setActiveCategory] = useState(searchParams.get("category") || "ALL");
    const router = useRouter();

    useEffect(() => {
        const categoryQuery = searchParams.get("category");
        if (categoryQuery) setActiveCategory(categoryQuery);
    }, [searchParams]);

    const [page, setPage] = useState(1);

    // Reset to page 1 whenever the category filter changes
    useEffect(() => {
        setPage(1);
    }, [activeCategory]);

    const { data: roomResponse, isLoading, isFetching } = useRooms(undefined, page);

    const roomList = roomResponse?.results ?? [];
    const totalPages = roomResponse?.totalPages ?? 0;

    const { data: roomTypesData, isLoading: RoomTypesLoading } = useRoomTypes();

    useEffect(() => {
        if (roomTypesData?.length) {
            const roomCategories = roomTypesData.map((type: any) => type.name.toUpperCase());
            setCategories(["ALL", ...roomCategories]);
        }
    }, [roomTypesData]);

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
        };
    });

    const filteredRooms =
        activeCategory === "ALL"
            ? mappedRooms
            : mappedRooms.filter((room: { category: string }) => room.category === activeCategory);

    if (isLoading || RoomTypesLoading) {
        return <RoomsSkeleton />;
    }

    return (
        <div>
            <PageBanner
                image={getImageUrl(banner?.rooms_page) || "/about-banner.png"}
                title="Rooms & Suites"
                name="bannerImage"
            />

            <section className="bg-background py-16 md:py-20">
                <div className="container max-auto">
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
                        {categories.map((cat: any) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 cursor-pointer border border-background/90 text-xs font-semibold tracking-widest ${activeCategory === cat
                                    ? "bg-secondary text-background"
                                    : "hover:text-accent text-accent hover:bg-background/90"
                                    }`
                                }
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {filteredRooms.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                            <h3 className="text-xl font-semibold text-background/70">
                                No rooms found
                            </h3>
                            <p className="text-sm text-background/20 max-w-sm">
                                We couldn't find any rooms in this category. Try selecting a different type or check back later.
                            </p>

                            <button
                                onClick={() => setActiveCategory("ALL")}
                                className="mt-2 px-5 py-2 bg-primary text-background text-sm rounded-md hover:bg-primary transition"
                            >
                                View All Rooms
                            </button>
                        </div>
                    ) : (
                        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${isFetching ? "opacity-60 pointer-events-none" : ""}`}>
                            {filteredRooms.map((room: Room) => (
                                <div key={room.id} className="bg-background shadow-sm">
                                    <div className="relative w-full aspect-4/3 cursor-pointer" onClick={() => router.push(`/hotelrooms/${room.slug}`)}>
                                        <Image
                                            src={getImageUrl(room.image)}
                                            alt={room.name}
                                            fill
                                            className="object-cover object-center transition-transform duration-700 cursor-pointer ease-in-out group-hover:scale-90"
                                            sizes="(max-width: 728px) 100vw, 23vw"
                                        />
                                        <div className="absolute bottom-3 left-3 z-50">
                                            <span className="text-[15px] text-secondary font-semibold ">
                                                $ {room.price}/Night
                                            </span>
                                        </div>
                                        <div className="absolute inset-0 bg-primary/10" />
                                    </div>

                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:px-4 sm:py-3">
                                        <div className="px-4 pt-3 sm:p-0">
                                            <h5
                                                className="text-[20px] font-bold text-accent"
                                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                                dangerouslySetInnerHTML={{
                                                    __html: room.name || "",
                                                }}
                                            />
                                            <p
                                                className="text-[17px] font-medium mt-1 text-accent"
                                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                            >
                                                {room.capacity} Guest · {room.slug}
                                            </p>
                                        </div>
                                        <Link
                                            href={`/hotelrooms/${room.slug}`}
                                            className="bg-secondary w-full sm:w-auto sm:self-center font-semibold text-background text-[16px] text-center px-3 py-2 sm:py-2 mt-3 sm:mt-0"
                                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                        >
                                            Book Now
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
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
            </section>
            <ContactSection />
        </div>
    );
};

const RoomsAndSuites = () => {
    return (
        <Suspense fallback={<RoomsSkeleton />}>
            <RoomsContent />
        </Suspense>
    );
};

export default RoomsAndSuites;