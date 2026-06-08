"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";
import { useAppDispatch } from "@/store/hooks";
import { fetchRoomContent } from "@/store/features/template/room-content-slice";
import { Room, RoomFacilityItem } from "@/schema/public/room";
import Pagination from "@/components/common/pagination";



interface RoomCardProps {
    room: Room;
    facilityItems?: RoomFacilityItem[];
}

function RoomCard({ room, facilityItems = [] }: RoomCardProps) {
    const roomTypeName = typeof room.room_type === "object" ? room.room_type.name : "Standard Room";

    {/* Room Facilities Data*/ }
    const roomFacilities = room.facilities
        ?.map((facilityId) => facilityItems.find((f) => f.id === facilityId))
        .filter(Boolean)
        .map((f) => f?.name)
        .slice(0, 6);

    const router = useRouter();
    return (
        <div className="flex flex-col group border border-gray-100 shadow-xl  cursor-pointer"
            onClick={() => router.push(`/hotelrooms/${room.slug}`)}
        >
            {/* Image */}
            <div
                className="relative overflow-hidden"
                style={{ height: "350px" }}
            >
                <Image
                    src={room.main_image || ""}
                    alt={room.name}
                    fill
                    unoptimized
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
                    {roomFacilities?.map((amenity, index) => (
                        <span
                            key={index}
                            className="flex items-center text-sm text-neutral-500"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                            {amenity}

                            {index < roomFacilities.length - 1 && (
                                <span className="mx-2 text-neutral-300">|</span>
                            )}
                        </span>
                    ))}
                </div>

                {/* Price */}
                <p className="mt-6 text-light-4 text-[18px] tracking-wide font-medium"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    FROM ${room.price}/night
                </p>
            </div>
        </div>
    );
}

const Retreats = () => {
    const [activeRoomTypeId, setActiveRoomTypeId] = useState<number | null>(null);
    const dispatch = useAppDispatch();

    const {
        roomData = [],
        roomTypes = [],
        facilityItems = [],
        currentPage,
        totalPages,
    } = useCommonRoomPageData();

    const allRoomTypes = [
        { id: null, name: "All" },
        ...roomTypes,
    ];

    // Handle page changes
    const handlePageChange = (newPage: number) => {
        dispatch(
            fetchRoomContent({
                roomTypeId: activeRoomTypeId || undefined,
                page: newPage,
            })
        );
    };

    // Fetch initial data on mount
    useEffect(() => {
        dispatch(fetchRoomContent({ roomTypeId: activeRoomTypeId || undefined, page: 1 }));
    }, [activeRoomTypeId, dispatch]);

    return (
        <div>
            {/* ─── Hero Section ─── */}
            <section className="relative h-107.5 md:h-107.5 lg:h-135 overflow-hidden">
                {/* Background Image */}
                <Image
                    src="/public/hotel-image.jpg"
                    alt="Rooms & Suites - Hotel Darbar"
                    fill
                    unoptimized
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

            <main className="bg-neutral-2 min-h-screen">
                {/* ─── Filter Tabs ─── */}
                <div className="pt-12 pb-0">
                    <div className="flex items-center justify-center gap-10 px-6 flex-wrap">
                        {allRoomTypes.map((cat) => (
                            <button
                                key={cat.id ?? "all"}
                                onClick={() => setActiveRoomTypeId(cat.id)}
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                className={`text-[18px] tracking-wide pb-1 transition-colors duration-200 cursor-pointer ${activeRoomTypeId === cat.id
                                        ? "text-light-4 font-medium"
                                        : "text-neutral-8 hover:text-light-4"
                                    }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                    {/* Decorative red SVG underline */}
                    <div className="mt-3 w-full overflow-hidden flex items-center justify-center">
                        <Image src="/line.png" unoptimized alt="line" width={1200} height={18} />
                    </div>
                </div>

                {/* ─── Rooms Grid ─── */}
                <div className="max-w-7xl mx-auto  py-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                        {roomData.map((room: Room) => (
                            <RoomCard key={room.id} room={room} facilityItems={facilityItems} />
                        ))}
                    </div>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-center border-t border-foreground/20 pt-8">
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                        />
                    </div>
                )}
            </main>
        </div>
    );
};

export default Retreats;