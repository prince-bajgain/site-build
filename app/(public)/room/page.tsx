"use client";

import { useState } from "react";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";
import Link from "next/link";

const categories = ["ALL", "DELUXE ROOM", "STANDARD ROOM", "ROYAL SUITES"];

const rooms = [
    {
        id: 1,
        name: "Room 202",
        guests: 2,
        type: "Standard Room",
        price: "$1,200",
        image: "/public/about-banner.png",
        category: "STANDARD ROOM",
    },
    {
        id: 2,
        name: "Room 202",
        guests: 2,
        type: "Standard Room",
        price: "$1,200",
        image: "/public/about-banner.png",
        category: "STANDARD ROOM",
    },
    {
        id: 3,
        name: "Room 202",
        guests: 2,
        type: "Standard Room",
        price: "$1,200",
        image: "/public/about-banner.png",
        category: "DELUXE ROOM",
    },
    {
        id: 4,
        name: "Room 202",
        guests: 2,
        type: "Standard Room",
        price: "$1,200",
        image: "/public/about-banner.png",
        category: "DELUXE ROOM",
    },
    {
        id: 5,
        name: "Room 202",
        guests: 2,
        type: "Standard Room",
        price: "$1,200",
        image: "/public/about-banner.png",
        category: "ROYAL SUITES",
    },
    {
        id: 6,
        name: "Room 202",
        guests: 2,
        type: "Standard Room",
        price: "$1,200",
        image: "/public/about-banner.png",
        category: "ROYAL SUITES",
    },
];

const RoomsAndSuites = () => {
    const [activeCategory, setActiveCategory] = useState("ALL");

    const filteredRooms =
        activeCategory === "ALL"
            ? rooms
            : rooms.filter((room) => room.category === activeCategory);

    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image="/public/about-banner.png"
                title="Rooms & Suites"
                name=""
            />

            {/* Rooms Section */}
            <section className="bg-[#FDF8EE] py-14">
                <Container>
                    {/* Filter Tabs */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 border border-[#8F6B09]/10 text-center text-xs font-semibold tracking-widest transition-colors duration-200 ${activeCategory === cat
                                        ? "bg-[#8F6B09] text-white"
                                        : "bg-transparent text-[#15395B] hover:bg-[#8F6B09]/10"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Room Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredRooms.map((room) => (
                            <div
                                key={room.id}
                                className="bg-white overflow-hidden shadow-sm"
                            >
                                {/* Room Image */}
                                <div className="relative w-full aspect-[4/3] overflow-hidden">
                                    <Image
                                        src={room.image}
                                        alt={room.name}
                                        fill
                                        unoptimized
                                        className="object-cover hover:scale-105 transition-transform duration-500"
                                    />
                                    {/* Price Badge */}
                                    <div className="absolute bottom-3 left-3 px-3 py-1">
                                        <span className="text-secondary-12 text-[10px] font-bold tracking-wider uppercase">
                                            From {room.price}/Night
                                        </span>
                                    </div>
                                </div>

                                {/* Room Info */}
                                <div className="flex items-center justify-between px-4 py-2">
                                    <div>
                                        <h5
                                            className="text-lg font-bold text-primary-12"
                                            style={{ fontFamily: "var(--font-cormorant)" }}
                                        >
                                            {room.name}
                                        </h5>
                                        <p className="text-xs text-primary-12 mt-1">
                                            {room.guests} Guest &nbsp;·&nbsp; {room.type}
                                        </p>
                                    </div>

                                    <Link
                                        href={`/rooms/${room.id}`}
                                        className="bg-[#C9960C] text-white text-[10px] font-bold tracking-widest uppercase px-4 py-2 hover:bg-[#a97d0a] transition-colors duration-200 whitespace-nowrap"
                                    >
                                        Book Now
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </div>
    );
};

export default RoomsAndSuites;