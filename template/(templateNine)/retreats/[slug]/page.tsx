"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
    Waves,
    Dumbbell,
    CircleParking,
    AirVent,
    ShieldCheck,
    Wine,
} from "lucide-react";

/* ─── Static room data (mirrors the listing page) ─── */
const rooms = [
    {
        id: 1,
        name: "Standard Room",
        slug: "standard-room-101",
        guests: 2,
        type: "Standard Room",
        price: 5000,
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
        guests: 2,
        type: "Standard Room",
        price: 5000,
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
        guests: 2,
        type: "Standard Room",
        price: 5000,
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
        guests: 2,
        type: "Deluxe Room",
        price: 8000,
        category: "Deluxe Room",
        image:
            "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
        amenities: ["Wifi", "Hair dryer", "Mini Bar", "City View", "Bathtub"],
    },
    {
        id: 5,
        name: "Deluxe Room",
        slug: "deluxe-room-202",
        guests: 2,
        type: "Deluxe Room",
        price: 8000,
        category: "Deluxe Room",
        image:
            "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
        amenities: ["Wifi", "Hair dryer", "Mini Bar", "City View", "Bathtub"],
    },
    {
        id: 6,
        name: "Deluxe Room",
        slug: "deluxe-room-203",
        guests: 3,
        type: "Deluxe Room",
        price: 10000,
        category: "Deluxe Room",
        image:
            "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80",
        amenities: ["Wifi", "Hair dryer", "Mini Bar", "City View", "Bathtub"],
    },
];

/* ─── Facilities with icons ─── */
const facilities = [
    { label: "Infinity Pool", icon: Waves },
    { label: "Private Gym", icon: Dumbbell },
    { label: "Underground Parking", icon: CircleParking },
    { label: "Central Cooling", icon: AirVent },
    { label: "24/7 Security", icon: ShieldCheck },
    { label: "Wine Cellar", icon: Wine },
];

export default function RoomDetailPage({ slug }: { slug: string }) {
    const router = useRouter();
    const room = rooms.find((r) => r.slug === slug);

    if (!room) {
        return (
            <div className="min-h-screen pt-20">
                <p
                    className="text-2xl text-neutral-500"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    Room not found.
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-1 mx-auto max-w-7xl py-10 lg:pt-24">
            <div className="flex flex-col lg:flex-row">
                
                <div className="relative w-full lg:w-1/2 h-100 sm:h-125 lg:h-screen lg:sticky lg:top-0">
                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-black/30 rounded-none"></div>
                    <Image
                        src={room.image}
                        alt={room.name}
                        fill
                        priority
                        className="object-cover object-center rounded-none"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                </div>

                {/* ───  Room Details ─── */}
                <div className="w-full lg:w-1/2 px-8 md:px-14 lg:px-16 py-10 lg:py-16 flex flex-col justify-center">
                    
                    <h1
                        className="text-4xl md:text-5xl font-light text-neutral-900 mb-2"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                        {room.name}
                    </h1>

                    <p
                        className="text-base text-neutral-500 mb-10"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                        {room.guests} Guest &middot; {room.type}
                    </p>

                    
                    <h2
                        className="text-2xl font-light text-neutral-800 mb-6"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                        Facilities
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-5 gap-x-6 mb-12">
                        {facilities.map(({ label, icon: Icon }) => (
                            <div
                                key={label}
                                className="flex items-center gap-3 text-neutral-600"
                            >
                                <Icon size={22} strokeWidth={1.5} />
                                <span
                                    className="text-sm"
                                    style={{
                                        fontFamily: "'Cormorant Garamond', serif",
                                    }}
                                >
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>

                    <hr className="border-neutral-200 mb-8" />

                    <div>
                        <p
                            className="text-xs tracking-[0.15em] uppercase text-neutral-400 mb-2"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                            Total Price
                        </p>
                        <p
                            className="text-3xl md:text-4xl font-light text-neutral-900 mb-8"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                            Rs {room.price.toLocaleString()}/Night
                        </p>

                      
                        <button
                            className="w-full py-4 bg-light-4 hover:bg-red-800 text-neutral-1 text-[12px] tracking-[0.2em] uppercase font-light transition-colors duration-200 cursor-pointer mb-4"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            onClick={() => { router.push(`/hotelrooms/${room.slug}/booking`); }}
                        >
                            Book Now
                        </button>

                       
                        <button
                            className="w-full py-4 border border-light-4 text-light-4 hover:bg-red-50 text-[12px] tracking-[0.2em] uppercase font-light transition-colors duration-200 cursor-pointer"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                            Contact Us
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}