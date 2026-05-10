"use client";

import { useState } from "react";
import Image from "next/image";

const categories = ["All", "Rooms", "Restaurant & Bar", "Facilities"];

const images = [
    {
        id: 1,
        src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        category: "Rooms",
        alt: "Luxury Room",
    },
    {
        id: 2,
        src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
        category: "Rooms",
        alt: "Deluxe Room",
    },
    {
        id: 3,
        src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
        category: "Rooms",
        alt: "Suite",
    },
    {
        id: 4,
        src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
        category: "Restaurant & Bar",
        alt: "Fine Dining",
    },
    {
        id: 5,
        src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
        category: "Restaurant & Bar",
        alt: "Restaurant Interior",
    },
    {
        id: 6,
        src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
        category: "Facilities",
        alt: "Spa",
    },
    {
        id: 7,
        src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
        category: "Facilities",
        alt: "Pool",
    },
    {
        id: 8,
        src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
        category: "Facilities",
        alt: "Gym",
    },
    {
        id: 9,
        src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
        category: "Rooms",
        alt: "Hotel Lobby",
    },
];

const Photos = () => {
    const [active, setActive] = useState("All");

    const filtered =
        active === "All"
            ? images
            : images.filter((img) => img.category === active);

    return (
        <div>
            {/* ─── Hero Section ─── */}
            <section className="relative h-[430px] md:h-[430px] lg:h-[540px] overflow-hidden">
                {/* Background Image */}
                <Image
                    src="/public/hotel-image.jpg"
                    alt="About Us - Hotel Darbar"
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
                        Gallery
                    </h1>
                </div>
            </section>

            {/* ─── Filter Tabs ─── */}
            <div className="pt-14 pb-0 bg-white">
                <div className="flex items-center justify-center gap-10 px-6 flex-wrap">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActive(cat)}
                            className={`text-sm tracking-wide pb-1 transition-colors duration-200 cursor-pointer ${active === cat
                                    ? "text-red-700 font-medium"
                                    : "text-neutral-500 hover:text-neutral-800"
                                }`}
                            style={
                                active === cat
                                    ? { fontFamily: "'Cormorant Garamond', serif" }
                                    : {}
                            }
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Decorative red SVG underline */}
                <div className="mt-2 px-0 w-full overflow-hidden flex items-center justify-center">
                    <svg
                        viewBox="0 0 1400 18"
                        className="w-[80%] h-4"
                        fill="none"
                        preserveAspectRatio="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M0 10 C 200 3, 400 15, 700 8 C 900 3, 1100 14, 1400 7"
                            stroke="#cc2200"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            fill="none"
                        />
                    </svg>
                </div>
            </div>

            {/* ─── Image Grid ─── */}
            <main className="bg-neutral-1 min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filtered.map((img) => (
                        <div
                            key={img.id}
                            className="relative overflow-hidden group cursor-pointer"
                            style={{ height: "430px" }}
                        >
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className="object-cover object-center transition-transform  duration-700 ease-in-out group-hover:scale-105"
                            />

                            {/* Hover overlay */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-400" />
                        </div>
                    ))}
                </div>
            </main>

        </div>

    );
};

export default Photos;