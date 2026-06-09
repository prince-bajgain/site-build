"use client";

import { useEffect, useState } from "react";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";
import Link from "next/link";
import { useAppDispatch } from "@/store/hooks";
import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";
import { fetchRoomContent } from "@/store/features/template/room-content-slice";
import { Room, RoomFacilityItem } from "@/schema/public/room";
import Pagination from "@/components/common/pagination";
import { useRouter } from "next/navigation";

interface RoomCardProps {
    room: Room;
    facilityItems?: RoomFacilityItem[];
}

const RoomsAndSuites = ({ room }: RoomCardProps) => {

    const [activeRoomTypeId, setActiveRoomTypeId] = useState<number | null>(null);
    const dispatch = useAppDispatch();
    const router = useRouter();

    const {
        roomData = [],
        roomTypes = [],
        currentPage,
        totalPages,
    } = useCommonRoomPageData();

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

    // const roomTypeName = typeof room.room_type === "object" ? room.room_type.name : "Standard Room";

    return (
        <div>
            <PageBanner
                image="/public/about-banner.png"
                title="Rooms & Suites"
                name=""
            />

            <section className="bg-background py-14 min-h-screen">
                <Container>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
                        <button
                            onClick={() => setActiveRoomTypeId(null)}
                            className={`px-5 py-2 border border-foreground/90 text-xs font-semibold tracking-widest cursor-pointer ${activeRoomTypeId === null
                                ? "bg-primary text-background"
                                : "text-foreground/70 hover:bg-foreground/90"
                                }`}
                        >
                            ALL
                        </button>
                        {roomTypes.map((roomType) => (
                            <button
                                key={roomType.id}
                                onClick={() => setActiveRoomTypeId(roomType.id)}
                                className={`px-5 py-2 border border-foreground/90 text-xs font-semibold tracking-widest cursor-pointer ${activeRoomTypeId === roomType.id
                                    ? "bg-primary text-background"
                                    : "text-foreground/70 hover:bg-foreground/90"
                                    }`}
                            >
                                {roomType.name}
                            </button>
                        ))}
                    </div>

                    {/* Empty State */}
                    {roomData.length === 0 ? (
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
                                onClick={() => setActiveRoomTypeId(null)}
                                className="mt-2 px-5 py-2 bg-primary text-background text-sm rounded-md hover:bg-primary transition"
                            >
                                View All Rooms
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                            >
                            {roomData.map((room: Room) => {
                                return (
                                    <div key={room.id} className="bg-background shadow-sm">
                                        {/* Image */}
                                        <div className="relative w-full aspect-4/3" onClick={() => router.push(`/hotelrooms/${room.slug}`)}>
                                            <Image
                                                src={room.main_image || ""}
                                                alt={room.name || ""}
                                                unoptimized
                                                fill
                                                 className="object-cover object-center transition-transform duration-700 cursor-pointer ease-in-out group-hover:scale-105"
                                            />

                                            <div className="absolute bottom-3 left-3">
                                                <span className="text-[13px] text-[#D3A938] font-bold uppercase">
                                                    $ {room.price}/Night
                                                </span>
                                            </div>
                                        </div>

                                        {/* Info */}
                                        <div className="flex justify-between px-4 py-3">
                                            <div>
                                                <h5 className="text-lg font-bold">
                                                    Room {room.room_number}
                                                </h5>
                                                <p className="text-sm md:text-[15px] font-light mt-2 text-[#0D243A]">
                                                    {room.capacity} Guest ·{" "}
                                                    {room.name}
                                                </p>
                                            </div>

                                            <Link
                                                href={`/hotelrooms/${room.slug}`}
                                                className="bg-primary   text-[15px] font-light text-center text-background px-5 py-5  h-10 flex items-center justify-center cursor-pointer mt-3 hover:bg-primary/90 transition-all duration-200"
                                            >
                                                Book Now
                                            </Link>
                                        </div>
                                    </div>
                                )
                            }
                            )}
                        </div>
                    )}

                    {/* PAGINATION */}
                    {totalPages > 0 && (
                        <div className="flex items-center justify-center border-t border-foreground/20 pt-8">
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                            />
                        </div>
                    )}

                </Container>
            </section>
        </div>
    );
};

export default RoomsAndSuites;