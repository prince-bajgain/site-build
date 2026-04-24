"use client";

import { useEffect, useState } from "react";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";
import { categories, GalleryCategory } from "./types/types";
import { useGalleries } from "@/hooks/public/gallery";
import { Gallery } from "@/schema/public/gallery";

const GalleryPage = () => {
    const [activeCategory, setActiveCategory] =
        useState<GalleryCategory>("ALL");

    const { data, isLoading } = useGalleries();
    const galleries = data?.data ?? [];

    const [minLoading, setMinLoading] = useState(true);

    useEffect(() => {
        if (!isLoading) {
            const timer = setTimeout(() => {
                setMinLoading(false);
            }, 3000);

            return () => clearTimeout(timer);
        } else {
            setMinLoading(true);
        }
    }, [isLoading]);

    const filtered =
        activeCategory === "ALL"
            ? galleries
            : galleries.filter((img: any) => img.category === activeCategory);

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
                                className={`px-5 py-2 border border-[#8F6B09]/10 text-xs font-semibold tracking-widest transition-colors duration-200 ${activeCategory === cat
                                        ? "bg-[#C9960C] text-white"
                                        : "bg-transparent text-[#15395B] hover:bg-[#C9960C]/10"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Loading Skeleton */}
                    {isLoading || minLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div
                                    key={i}
                                    className="w-full aspect-4/3 bg-gray-200 animate-pulse"
                                />
                            ))}
                        </div>
                    ) : (
                        /* Image Grid */
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {filtered.map((image: Gallery) => (
                                <div
                                    key={image.id}
                                    className="relative w-full aspect-4/3 overflow-hidden group"
                                >
                                    <Image
                                        src={image.images}
                                        alt={image.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                            ))}
                        </div>
                    )}

                </Container>
            </section>
        </div>
    );
};

export default GalleryPage;