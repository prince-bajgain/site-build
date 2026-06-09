"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRooms, useRoomTypes } from "@/hooks/public/room";
import { BACKEND_URL } from "@/apiConfig/backendURL";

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
           {name:"Wifi"},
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
           {name:"Wifi"},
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
           {name:"Wifi"},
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
        amenities: [{ name: "Wifi" }, { name: "Hair dryer" }, { name: "Mini Bar" }, { name: "City View" }, { name: "Bathtub" }],
    },
    {
        id: 5,
        name: "Deluxe Room",
        slug: "deluxe-room-202",
        price: "FROM $1500/NIGHT",
        category: "Deluxe Room",
        image:
            "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
        amenities: [{ name: "Wifi" }, { name: "Hair dryer" }, { name: "Mini Bar" }, { name: "City View" }, { name: "Bathtub" }],
    },
    {
        id: 6,
        name: "Deluxe Room",
        slug: "deluxe-room-203",
        price: "FROM $1500/NIGHT",
        category: "Deluxe Room",
        image:
            "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80",
        amenities: [{ name: "Wifi" }, { name: "Hair dryer" }, { name: "Mini Bar" }, { name: "City View" }, { name: "Bathtub" }],
    },
];

const getImageUrl = (path?: string | null) => {
  if (!path) return "/placeholder.jpg";

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (path.startsWith("/media/")) {
    return `${BACKEND_URL}${path}`;
  }

  return `${BACKEND_URL}/media/${path}`;
};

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
                    src={getImageUrl(room.image)}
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
                            key={index}
                            className="flex items-center text-sm text-neutral-500"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                            {amenity.name}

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
    const [categories, setCategories] = useState<string[]>(["ALL"]);
        const [activeCategory, setActiveCategory] = useState("ALL");
    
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
    
        const mappedRooms =
            (rooms as any)?.map((room: any) => {
                const image =
                    room.images?.[0]?.image ||
                    room.main_image ||
                    "/placeholder.jpg"; // fallback prevents crash
    
    
                return {
                    id: room.id,
                    name: room.name || `Room ${room.room_number}`,
                    price: Number(room.price),
                    guests: room.capacity || 0,
                    amenities: room.facilities || [],
    
                    // room_type is OBJECT → use name safely
                    type: room.room_type?.name || "Standard",
    
                    // normalize category safely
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
                        {categories.map((cat,index) => (
                            <button
                                key={index}
                                onClick={() => setActiveCategory(cat)}
                                className={`text-[18px] tracking-wide pb-1 transition-colors duration-200 cursor-pointer ${activeCategory === cat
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
                        {filteredRooms.map((room: any,index: number) => (
                            <RoomCard key={index} room={room} />
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Retreats;