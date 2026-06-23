"use client";

import { useEffect, useState, Suspense } from "react";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";
import Link from "next/link";
import { useRooms, useRoomTypes } from "@/hooks/public/room";
import { BACKEND_URL } from "@/apiConfig/backendURL";
import { useRouter, useSearchParams } from "next/navigation";
import { Room } from "@/schema/public/room";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";


const RoomsContent = () => {
    const { data: banner } = useBanners();
    const searchParams = useSearchParams();
    const [categories, setCategories] = useState<string[]>(["ALL"]);
    const [activeCategory, setActiveCategory] = useState(searchParams.get("category") || "ALL");
    const router = useRouter();

    useEffect(() => {
        const categoryQuery = searchParams.get("category");
        if (categoryQuery) {
            setActiveCategory(categoryQuery);
        }
    }, [searchParams]);

    const { data: rooms, isLoading } = useRooms();
    const { data: roomTypesData, isLoading: RoomTypesLoading } = useRoomTypes();

    useEffect(() => {
        if (roomTypesData?.length) {
            const roomCategories = roomTypesData.map(
                (type: any) => type.name.toUpperCase()
            );

            setCategories(["ALL", ...roomCategories]);
        }
    }, [roomTypesData]);

    const roomList = (rooms as any)?.results ?? rooms ?? [];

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
            <PageBanner
                image={getImageUrl(banner?.rooms_page) || "/about-banner.png"}
                title="Rooms & Suites"
                name="bannerImage"
            />

            <section className="bg-background py-14 min-h-screen">
                <Container>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
                        {categories.map((cat: any) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 cursor-pointer border border-foreground/90 text-xs font-semibold tracking-widest ${activeCategory === cat
                                    ? "bg-primary text-background"
                                    : "hover:text-background text-foreground hover:bg-foreground/90"
                                    }`
                                }
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Empty State */}
                    {filteredRooms.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">

                            {/* Icon */}
                            <div className="w-14 h-14 flex items-center justify-center bg-foreground/90 text-primary text-2xl">
                                🛏️
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-semibold text-foreground/70">
                                No rooms found
                            </h3>

                            {/* Description */}
                            <p className="text-sm text-foreground/20 max-w-sm">
                                We couldn’t find any rooms in this category. Try selecting a different type or check back later.
                            </p>

                            <button
                                onClick={() => setActiveCategory("ALL")}
                                className="mt-2 px-5 py-2 bg-primary text-background text-sm rounded-md hover:bg-primary transition"
                            >
                                View All Rooms
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredRooms.map((room: Room) => (
                                <div key={room.id} className="bg-background shadow-sm">
                                    {/* Image */}
                                    <div className="relative w-full aspect-4/3" onClick={() => router.push(`/hotelrooms/${room.slug}`)}>
                                        <Image
                                            src={getImageUrl(room.image)}
                                            alt={room.name}
                                            fill
                                            className="object-cover object-center transition-transform duration-700 cursor-pointer ease-in-out group-hover:scale-90"
                                            sizes="(max-width: 728px) 100vw, 23vw"
                                        />

                                        <div className="absolute bottom-3 left-3">
                                            <span className="text-[15px] text-primary font-semibold ">
                                                $ {room.price}/Night
                                            </span>
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="flex justify-between px-4 py-3">
                                        <div>
                                            <h5 className="text-[20px] font-bold"
                                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                                dangerouslySetInnerHTML={{
                                                    __html: room.name || "",
                                                }}>
                                                {/* {room.name} */}
                                            </h5>
                                            <p className="text-[17px] font-medium mt-1"
                                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                                dangerouslySetInnerHTML={{
                                                    __html: room.capacity || "",
                                                }}>
                                                {/* {room.capacity} Guest · {room.slug} */}
                                            </p>
                                        </div>

                                        <Link
                                            href={`/hotelrooms/${room.slug}`}
                                            className="bg-primary self-center  font-medium text-background text-[16px] px-4 py-2"
                                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                        >
                                            Book Now
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                </Container>
            </section>
        </div>
    );
};

const RoomsAndSuites = () => {
    return (
        <Suspense
            fallback={
                <div className="flex flex-col items-center justify-center py-20 space-y-4">
                    <div className="w-10 h-10 border-4 border-background border-t-foreground rounded-full animate-spin"></div>
                    <p className="text-foreground/80 text-lg font-medium">
                        Loading rooms...
                    </p>
                </div>
            }
        >
            <RoomsContent />
        </Suspense>
    );
};

export default RoomsAndSuites;