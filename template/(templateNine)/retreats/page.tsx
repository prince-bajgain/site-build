"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const categories = ["All", "Standard Room", "Deluxe Room", "Suites"];

const rooms = [
    {
        id: 1,
        name: "Standard Room",
        slug: "standard-room-101",
        price: "FROM $1500/NIGHT",
        category: "Standard Room",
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
        name: "Standard Room",
        slug: "standard-room-102",
        price: "FROM $1500/NIGHT",
        category: "Standard Room",
        image:
            "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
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
        name: "Standard Room",
        slug: "standard-room-103",
        price: "FROM $1500/NIGHT",
        category: "Standard Room",
        image:
            "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80",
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
        name: "Deluxe Room",
        slug: "deluxe-room-201",
        price: "FROM $1500/NIGHT",
        category: "Deluxe Room",
        image:
            "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
        amenities: ["Wifi", "Hair dryer", "Mini Bar", "City View", "Bathtub"],
    },
    {
        id: 5,
        name: "Deluxe Room",
        slug: "deluxe-room-202",
        price: "FROM $1500/NIGHT",
        category: "Deluxe Room",
        image:
            "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
        amenities: ["Wifi", "Hair dryer", "Mini Bar", "City View", "Bathtub"],
    },
    {
        id: 6,
        name: "Deluxe Room",
        slug: "deluxe-room-203",
        price: "FROM $1500/NIGHT",
        category: "Deluxe Room",
        image:
            "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80",
        amenities: ["Wifi", "Hair dryer", "Mini Bar", "City View", "Bathtub"],
    },
];

function RoomCard({ room }: { room: (typeof rooms)[number] }) {
    const router = useRouter();
    return (
        <div className="flex flex-col group border border-gray-100 shadow-xl  cursor-pointer"
            onClick={() => router.push(`/hotelrooms/${room.slug}`)}
        >
            {/* Image */}
            <div
                className="relative overflow-hidden"
                style={{ height: "468px" }}
            >
                <Image
                    src={room.image}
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
                    {room.amenities.map((amenity, index) => (
                        <span
                            key={amenity}
                            className="flex items-center text-sm text-neutral-500"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                            {amenity}

                            {index < room.amenities.length - 1 && (
                                <span className="mx-2 text-neutral-300">|</span>
                            )}
                        </span>
                    ))}
                </div>

                {/* Price */}
                <p className="mt-6 text-light-4 text-[18px] tracking-wide font-medium"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {room.price}
                </p>
            </div>
        </div>
    );
}

const Retreats = () => {
    const [active, setActive] = useState("All");

    const filtered =
        active === "All"
            ? rooms
            : rooms.filter((r) => r.category === active);

    return (
        <div>
            {/* ─── Hero Section ─── */}
            <section className="relative h-107.5 md:h-107.5 lg:h-135 overflow-hidden">
                {/* Background Image */}
                <Image
                    src="/public/hotel-image.jpg"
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
            
            <main className="bg-neutral-2 min-h-screen">
                {/* ─── Filter Tabs ─── */}
                <div className="pt-12 pb-0">
                    <div className="flex items-center justify-center gap-10 px-6 flex-wrap">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActive(cat)}
                                className={`text-[18px] tracking-wide pb-1 transition-colors duration-200 cursor-pointer ${active === cat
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
                        <Image src="/line.png" alt="line" width={1200} height={18} />
                    </div>
                </div>

                {/* ─── Rooms Grid ─── */}
                <div className="max-w-7xl mx-auto  py-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                        {filtered.map((room) => (
                            <RoomCard key={room.slug} room={room} />
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Retreats;