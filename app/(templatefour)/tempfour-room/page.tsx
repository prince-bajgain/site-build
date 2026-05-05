"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const tabs = ["ALL", "DELUXE ROOM", "PREMIUM SUITE", "PRESIDENTIAL VILLA"];

const rooms = [
    {
        id: 1,
        title: "Standard Room",
        category: "DELUXE ROOM",
        price: "$1,700",
        image:
            "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        amenities: [
            "Wifi",
            "Hair dryer",
            "Wardrobe",
            "Air Conditioning",
            "Hot Shower",
        ],
    },
    {
        id: 2,
        title: "Standard Room",
        category: "DELUXE ROOM",
        price: "$1,700",
        image:
            "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
        amenities: [
            "Wifi",
            "Hair dryer",
            "Wardrobe",
            "Air Conditioning",
            "Hot Shower",
        ],
    },
    {
        id: 3,
        title: "Premium Suite",
        category: "PREMIUM SUITE",
        price: "$2,500",
        image:
            "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        amenities: [
            "Wifi",
            "Hair dryer",
            "Wardrobe",
            "Air Conditioning",
            "Hot Shower",
        ],
    },
    {
        id: 4,
        title: "Luxury Room",
        category: "DELUXE ROOM",
        price: "$1,900",
        image:
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
        amenities: [
            "Wifi",
            "Hair dryer",
            "Wardrobe",
            "Air Conditioning",
            "Hot Shower",
        ],
    },
    {
        id: 5,
        title: "Executive Suite",
        category: "PREMIUM SUITE",
        price: "$3,200",
        image:
            "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80",
        amenities: [
            "Wifi",
            "Hair dryer",
            "Wardrobe",
            "Air Conditioning",
            "Hot Shower",
        ],
    },
    {
        id: 6,
        title: "Presidential Villa",
        category: "PRESIDENTIAL VILLA",
        price: "$5,500",
        image:
            "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
        amenities: [
            "Wifi",
            "Hair dryer",
            "Wardrobe",
            "Air Conditioning",
            "Hot Shower",
        ],
    },
];


function RoomCard({ room }: { room: (typeof rooms)[0] }) {
    return (
        <div className="bg-white rounded-sm overflow-hidden flex flex-col group">
            {/* Image — clickable */}
            <Link href={`/tempfour-room/${room.id}`} className="relative w-full aspect-4/3 overflow-hidden block">
                <Image
                    src={room.image}
                    alt={room.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                />
            </Link>

            {/* Content */}
            <div className="p-4 flex flex-col gap-3 flex-1">
                <Link href={`/tempfour-room/${room.id}`}>
                    <h3 className="text-lg font-semibold text-neutral-11 hover:text-[#D4680A] transition-colors">
                        {room.title}
                    </h3>
                </Link>

                <ul className="flex flex-wrap gap-x-3 gap-y-2">
                    {room.amenities.map((a) => (
                        <li
                            key={a}
                            className="flex items-center gap-2 text-sm text-neutral-700"
                        >
                            <span className="w-1.5 h-1.5 text-sm rounded-full bg-[#D4680A]/80" />
                            {a}
                        </li>
                    ))}
                </ul>

                {/* Price + Button */}
                <div className="flex items-center justify-between mt-auto pt-3">
                    <div>
                        <span className="text-[#D4680A] font-semibold text-base">
                            {room.price}
                        </span>
                        <span className="text-neutral-400 text-xs ml-1">/ NIGHT</span>
                    </div>

                    <Button
                        className="bg-[#D4680A] hover:bg-[#b85a08] text-white rounded-full px-6"
                        asChild
                    >
                        <Link href={`/tempfour-room/${room.id}`}>Book Now</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default function RoomsPage() {
    const [activeTab, setActiveTab] = useState("ALL");

    const filteredRooms =
        activeTab === "ALL"
            ? rooms
            : rooms.filter((room) => room.category === activeTab);

    return (
        <main className="min-h-screen bg-[#FBF0E7]">
            {/* Hero Section */}
            <section className="relative h-[340px] md:h-[400px] lg:h-[440px] overflow-hidden">
                <Image
                    src="/public/about-banner.png"
                    alt="Rooms & Suites"
                    fill
                    priority
                    className="object-cover object-center"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 z-10" />

                {/* Heading */}
                <div className="absolute inset-0 z-20 flex items-center px-6 lg:px-16">
                    <h1 className="text-white text-3xl md:text-5xl font-bold">
                        Rooms & Suites
                    </h1>
                </div>
            </section>

            {/* Content */}
            <section className="bg-[#FBF0E7] mx-auto px-6 lg:px-16 py-16 md:py-20">
                <div className="max-w-[1200px] ">
                    <div className="flex items-center justify-center gap-3 mb-12">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 border cursor-pointer",
                                    activeTab === tab
                                        ? "bg-[#D4680A] text-neutral-1 border-[#D4680A]"
                                        : "bg-white text-neutral-7 border-neutral-200 hover:border-[#D4680A] hover:text-[#D4680A]"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                </div>


                {/* Room Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredRooms.map((room) => (
                        <RoomCard key={room.id} room={room} />
                    ))}
                </div>

                {/* Empty State */}
                {filteredRooms.length === 0 && (
                    <div className="text-center py-20 text-neutral-400">
                        No rooms available in this category.
                    </div>
                )}
            </section>
        </main>
    );
}