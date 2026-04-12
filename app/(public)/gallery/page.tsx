"use client";

import { useState } from "react";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";

type GalleryCategory = "ALL" | "ROOMS" | "RESTAURANT & BAR" | "FACILITIES";

type GalleryImage = {
    src: string;
    alt: string;
    category: Exclude<GalleryCategory, "ALL">;
};

const categories: GalleryCategory[] = ["ALL", "ROOMS", "RESTAURANT & BAR", "FACILITIES"];

const galleryImages: GalleryImage[] = [
    { src: "/public/about-banner.png", alt: "Room view 1", category: "ROOMS" },
    { src: "/public/about-banner.png", alt: "Room view 2", category: "ROOMS" },
    { src: "/public/about-banner.png", alt: "Room view 3", category: "ROOMS" },
    { src: "/public/about-banner.png", alt: "Room view 4", category: "ROOMS" },
    { src: "/public/about-banner.png", alt: "Restaurant view 1", category: "RESTAURANT & BAR" },
    { src: "/public/about-banner.png", alt: "Restaurant view 2", category: "RESTAURANT & BAR" },
    { src: "/public/about-banner.png", alt: "Facilities view 1", category: "FACILITIES" },
    { src: "/public/about-banner.png", alt: "Facilities view 2", category: "FACILITIES" },
    { src: "/public/about-banner.png", alt: "Facilities view 3", category: "FACILITIES" },
];

const GalleryPage = () => {
    const [activeCategory, setActiveCategory] = useState<GalleryCategory>("ALL");

    const filtered =
        activeCategory === "ALL"
            ? galleryImages
            : galleryImages.filter((img) => img.category === activeCategory);

    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image="/public/about-banner.png"
                title="Gallery"
                name=""
            />

            {/* Gallery Section */}
            <section className="bg-[#FDF8EE] py-14">
                <Container>
                    {/* Filter Tabs */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 border border-[#8F6B09]/10 text-xs font-semibold tracking-widest transition-colors duration-200 ${
                                    activeCategory === cat
                                        ? "bg-[#C9960C] text-white"
                                        : "bg-transparent text-[#15395B] hover:bg-[#C9960C]/10"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Image Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filtered.map((image, index) => (
                            <div
                                key={index}
                                className="relative w-full md:w-1/1.5 h-[250px] overflow-hidden group"
                            >
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    fill
                                    unoptimized
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </div>
    );
};

export default GalleryPage;