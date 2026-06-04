"use client";

import { useState } from "react";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";
import Link from "next/link";
import { useRooms } from "@/hooks/public/room";

const categories = ["ALL", "SINGLE", "SUITE"];

const RoomsAndSuites = () => {
    const [activeCategory, setActiveCategory] = useState("ALL");

    const { data: rooms, isLoading, error } = useRooms();


    const mappedRooms =
        rooms?.map((room) => ({
            id: room.id,
            name: `Room ${room.room_number}`,
            price: Number(room.price_per_night),
            guests: room.max_occupancy || 0,
            type: room.room_type || "Standard",
            category: room.room_type?.toUpperCase() || "SINGLE",
            image: room.images?.[0]?.image
        })) || [];

    const filteredRooms =
        activeCategory === "ALL"
            ? mappedRooms
            : mappedRooms.filter((room) => room.category === activeCategory);

    if (isLoading) {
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

    // if (error) {
    //     return (
    //         <div className="flex flex-col items-center justify-center py-20 space-y-4">
    //             {/* Error Icon */}
    //             <div className="w-12 h-12 flex items-center justify-center bg-red-100 text-red-500 rounded-full text-xl font-bold">
    //                 !
    //             </div>

    //             {/* Error Text */}
    //             <p className="text-red-500 text-lg font-semibold">
    //                 {(error as Error).message || "Something went wrong"}
    //             </p>

    //             {/* Retry Button */}
    //             <button
    //                 onClick={() => window.location.reload()}
    //                 className="px-5 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
    //             >
    //                 Retry
    //             </button>
    //         </div>
    //     );
    // }

    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image="/public/about-banner.png"
                title="Rooms & Suites"
                name=""
            />

            <section className="bg-background py-14 min-h-screen">
                <Container>
                    {/* Filter Tabs */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 border border-foreground/90 text-xs font-semibold tracking-widest ${activeCategory === cat
                                    ? "bg-primary text-background"
                                    : "text-foreground/70 hover:bg-foreground/90"
                                    }`}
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

                            {/* Action */}
                            <button
                                onClick={() => setActiveCategory("ALL")}
                                className="mt-2 px-5 py-2 bg-primary text-background text-sm rounded-md hover:bg-primary transition"
                            >
                                View All Rooms
                            </button>
                        </div>
                    ) : (
                        // Rooms Grid
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredRooms.map((room) => (
                                <div key={room.id} className="bg-background shadow-sm">
                                    {/* Image */}
                                    <div className="relative w-full aspect-4/3">
                                        <Image
                                            src={room.image}
                                            alt={room.name}
                                            fill
                                            className="object-cover"
                                        />

                                        <div className="absolute bottom-3 left-3">
                                            <span className="text-[10px] font-bold uppercase">
                                                From Rs {room.price}/Night
                                            </span>
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="flex justify-between px-4 py-3">
                                        <div>
                                            <h5 className="text-lg font-bold">{room.name}</h5>
                                            <p className="text-xs mt-1">
                                                {room.guests} Guest · {room.type}
                                            </p>
                                        </div>

                                        <Link
                                            href={`/hotelrooms/${room.id}`}
                                            className="bg-primary text-background text-[10px] px-4 py-2"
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

export default RoomsAndSuites;