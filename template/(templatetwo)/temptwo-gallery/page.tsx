"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/store/store";
import { 
    fetchGalleries, 
    fetchGalleryCategories,
    selectGalleries,
    selectCategories,
    selectGalleryStatus
} from "@/store/features/template/gallery-slice";

const inter = Inter({ subsets: ["latin"] });

export default function Gallery() {
    const dispatch = useDispatch<AppDispatch>();
    const [active, setActive] = useState("ALL");

    // Redux selectors
    const galleries = useSelector((state: RootState) => selectGalleries(state));
    const categories = useSelector((state: RootState) => selectCategories(state));
    const status = useSelector((state: RootState) => selectGalleryStatus(state));

    // Fetch data on mount
    useEffect(() => {
        dispatch(fetchGalleries());
        dispatch(fetchGalleryCategories());
    }, [dispatch]);

    // Map galleries to category names based on category IDs
    const categoryMap: { [key: number]: string } = {};
    categories.forEach((cat: any) => {
        categoryMap[cat.id] = cat.name;
    });

    // Add "ALL" to categories for filtering
    const displayCategories = ["ALL", ...categories.map((cat: any) => cat.name)];

    // Filter galleries by active category
    const filtered = active === "ALL"
        ? galleries
        : galleries.filter((gallery: any) => {
            const galleryCategory = categoryMap[gallery.category];
            return galleryCategory === active;
        });

    return (
        <div className="bg-himalyan-2 min-h-screen">

            {/* HERO */}
            <section className="relative w-full h-80 md:h-125 overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80"
                    alt="Rooms & Suites"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="100vw"
                />

                <div className="absolute inset-0 bg-black/45" />

                <div className="absolute inset-0 flex items-center px-8 lg:px-16">
                    <h1
                        style={{ fontFamily: "var(--font-playfair)" }}
                        className="text-himalyan-2 text-4xl md:text-7xl font-semibold tracking-wide"
                    >
                        Gallery
                    </h1>
                </div>
            </section>

            {/* FILTER BUTTONS */}
            <div className="max-w-7xl mx-auto py-12 ">
                <div className="flex flex-wrap gap-3">
                    {displayCategories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActive(cat)}
                            className={`${inter.className} px-5 py-2 text-sm tracking-[0.15em] uppercase border transition
              ${active === cat
                                    ? "bg-[#463F37] text-white border-[#463F37]"
                                    : "bg-transparent text-[#857668] border-[#463F37]/40 hover:border-[#463F37]"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* GRID */}
            <div className="max-w-7xl mx-auto min-h-screen ">
                {status === "loading" ? (
                    <div className="flex items-center justify-center min-h-screen">
                        <p className="text-[#857668] text-lg">Loading gallery...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map((gallery: any) => (
                            <div
                                key={gallery.id}
                                className={`relative overflow-hidden group w-full h-72 cursor-pointer`}
                            >
                                <Image
                                    src={gallery.image}
                                    alt={gallery.name}
                                    fill
                                    unoptimized
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover transition duration-500 group-hover:scale-105"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}