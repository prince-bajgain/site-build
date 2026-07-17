"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function AccomodationSection() {
    const router = useRouter();
    const { room_types, status } = useAppSelector((state) => state.websiteContent);

    const fontStyle = {
        fontFamily: "Arial, sans-serif",
        fontWeight: 400,
        fontStyle: "normal",
    };

    const handleExplore = (roomName: string) => {
        router.push(
            `/hotelrooms?category=${encodeURIComponent(roomName.toUpperCase())}`
        );
    };

    const isLoading = status === "loading";
    const hasRooms = !isLoading && room_types.length > 0;

    return (
        <section className="w-full py-16" style={fontStyle}>
            <div className="container mx-auto">
                <div className="text-center mb-12 sm:mb-16" style={fontStyle}>
                    <span
                        className="text-xs sm:text-sm font-bold tracking-widest text-secondary uppercase mb-3"
                        style={fontStyle}
                    >
                        Accommodations
                    </span>
                    <h2
                        className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-tight text-accent"

                        style={fontStyle}
                    >
                        Rooms &amp; Suites
                    </h2>
                </div>

                {isLoading && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="bg-white rounded-[24px] overflow-hidden border border-slate-100 shadow-sm animate-pulse"
                            >
                                <div className="h-[240px] w-full bg-slate-200" />
                                <div className="p-6 sm:p-8 space-y-4">
                                    <div className="h-6 bg-slate-200 rounded w-2/3" />
                                    <div className="h-4 bg-slate-100 rounded w-1/2" />
                                    <div className="h-10 bg-slate-200 rounded w-1/3 pt-6" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {status === "succeeded" && room_types.length === 0 && (
                    <div className="flex items-center justify-center h-48 text-slate-400 text-sm uppercase tracking-widest">
                        No rooms available
                    </div>
                )}

                {hasRooms && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {room_types.map((room) => (
                            <div
                                key={room.id}
                                onClick={() => handleExplore(room.name)}
                                className="bg-white rounded-2xl shadow-sm border border-slate-100/80 overflow-hidden flex flex-col group cursor-pointer hover:shadow-md transition-all duration-300"
                            >
                                <div className="relative w-full h-64 overflow-hidden bg-slate-100 shrink-0">
                                    {room.image ? (
                                        <Image
                                            src={getImageUrl(room.image)}
                                            alt={room.name}
                                            fill
                                            unoptimized
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-slate-200" />
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-black/0 to-black/0 pointer-events-none" />
                                </div>

                                <div className="p-6 flex flex-col flex-grow justify-between gap-4" style={fontStyle}>
                                    <div className="space-y-3">
                                        <h3 className="text-3xl font-semibold tracking-tight text-slate-800" style={fontStyle}>
                                            {room.name}
                                        </h3>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto" style={fontStyle}>
                                        <span className="text-base sm:text-lg font-bold text-secondary uppercase" style={fontStyle}>
                                            Rs. {room.starting_price.toLocaleString()}/NIGHT
                                        </span>
                                        <Button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleExplore(room.name);
                                            }}
                                            className="px-4 lg:px-5 py-3 h-auto rounded-md text-white font-semibold bg-secondary hover:opacity-95 transition-all text-sm shrink-0"
                                            style={fontStyle}
                                        >
                                            Explore Rooms
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </section>
    );
}
