"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/store/store";
import { 
    fetchGalleries, 
    fetchGalleryCategories,
    selectGalleries,
    selectCategories,
    selectGalleryStatus
} from "@/store/features/template/gallery-slice";

const Photos = () => {
    const dispatch = useDispatch<AppDispatch>();
    const [active, setActive] = useState("All");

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

    // Add "All" to categories for filtering
    const displayCategories = ["All", ...categories.map((cat: any) => cat.name)];

    // Filter galleries by active category
    const filtered = active === "All"
        ? galleries
        : galleries.filter((gallery: any) => {
            const galleryCategory = categoryMap[gallery.category];
            return galleryCategory === active;
        });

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
            <div className="pt-14 pb-0 bg-neutral-2">
                <div className="flex items-center justify-center gap-10 px-6 flex-wrap"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {displayCategories.map((cat) => (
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

            {/* ─── Image Grid ─── */}
            <main className="bg-neutral-1 min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                {status === "loading" ? (
                    <div className="flex items-center justify-center min-h-screen">
                        <p className="text-neutral-8 text-lg">Loading gallery...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filtered.map((gallery: any) => (
                            <div
                                key={gallery.id}
                                className="relative overflow-hidden group cursor-pointer"
                                style={{ height: "430px" }}
                            >
                                <Image
                                    src={gallery.image}
                                    alt={gallery.name}
                                    fill
                                    className="object-cover object-center transition-transform  duration-700 ease-in-out group-hover:scale-105"
                                />

                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-400" />
                            </div>
                        ))}
                    </div>
                )}
            </main>

        </div>

    );
};

export default Photos;