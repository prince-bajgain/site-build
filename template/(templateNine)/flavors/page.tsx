"use client";

import { useState } from "react";
import Image from "next/image";

const categories = [
    "All",
    "Breakfast",
    "Lunch",
    "Dinner",
    "Deserts",
    "Beverages",
];

const menuItems = [
    { id: 1, name: "Cheese Pizza", price: "Rs 1030", category: "Lunch" },
    { id: 2, name: "Cheese Pizza", price: "Rs 1030", category: "Dinner" },
    { id: 3, name: "Cheese Pizza", price: "Rs 1030", category: "Lunch" },
    { id: 4, name: "Cheese Pizza", price: "Rs 1030", category: "Breakfast" },
    { id: 5, name: "Cheese Pizza", price: "Rs 1030", category: "Dinner" },
    { id: 6, name: "Cheese Pizza", price: "Rs 1030", category: "Lunch" },
    { id: 7, name: "Margherita Pizza", price: "Rs 1030", category: "Lunch" },
    { id: 8, name: "Pasta Carbonara", price: "Rs 1030", category: "Dinner" },
    { id: 9, name: "Caesar Salad", price: "Rs 1030", category: "Breakfast" },
    { id: 10, name: "Grilled Salmon", price: "Rs 1030", category: "Dinner" },
    { id: 11, name: "Chocolate Mousse", price: "Rs 1030", category: "Deserts" },
    { id: 12, name: "Fresh Lemonade", price: "Rs 1030", category: "Beverages" },
    { id: 13, name: "Club Sandwich", price: "Rs 1030", category: "Lunch" },
    { id: 14, name: "Tiramisu", price: "Rs 1030", category: "Deserts" },
    { id: 15, name: "Mango Smoothie", price: "Rs 1030", category: "Beverages" },
];

const Flavors = () => {
    const [active, setActive] = useState("All");

    const filtered =
        active === "All"
            ? menuItems
            : menuItems.filter((item) => item.category === active);

    return (
        <div>
            {/* ─── Hero Section ─── */}
            <section className="relative h-[430px] md:h-[430px] lg:h-[540px] overflow-hidden">
                {/* Background Image */}
                <Image
                    src="/public/hotel-image.jpg"
                    alt="Restaurant & Menu - Hotel Darbar"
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
                        Restaurant & Menu
                    </h1>
                </div>
            </section>

            {/* ─── Menu Section ─── */}
            <main className="bg-neutral-2 min-h-screen">
                {/* ─── Filter Tabs ─── */}
                <div className="pt-14 pb-0">
                    <div className="flex items-center justify-center gap-10 px-6 flex-wrap"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}>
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

                {/* ─── Menu Grid ─── */}
                <div className="max-w-7xl mx-auto py-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {filtered.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between border border-neutral-1 px-4 py-4 hover:bg-neutral-3 shadow-md transition-colors duration-200 cursor-pointer"
                            >
                                <span
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    className="text-neutral-11 text-[18px] font-medium"
                                >
                                    {item.name}
                                </span>

                                <span className="text-light-4 text-[18px] font-medium tracking-wide whitespace-nowrap ml-4"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                    {item.price}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Flavors;