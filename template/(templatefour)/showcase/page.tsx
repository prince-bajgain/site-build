"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Container from "@/components/ui/container";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
    fetchGalleries,
    fetchGalleryCategories,
    selectGalleries,
    selectCategories,
    selectGalleryStatus,
} from "@/store/features/template/gallery-slice";

export default function GalleryPage() {
    const dispatch = useAppDispatch();
    const galleries = useAppSelector(selectGalleries) || [];
    const categories = useAppSelector(selectCategories) || [];
    const status = useAppSelector(selectGalleryStatus);

    const [activeTab, setActiveTab] = useState<number | "ALL">("ALL");
    const [lightbox, setLightbox] = useState<string | null>(null);

    useEffect(() => {
        dispatch(fetchGalleries());
        dispatch(fetchGalleryCategories());
    }, [dispatch]);

    const tabs = [
        { id: "ALL", name: "ALL" },
        ...categories.map((cat) => ({
            id: cat.id,
            name: cat.name.toUpperCase(),
        })),
    ];

    const displayed =
        activeTab === "ALL"
            ? galleries
            : galleries.filter((img) => img.category === activeTab);

    return (
        <div>
            {/* ─── Hero Section ─── */}
            <section className="relative h-[380px] md:h-[430px] lg:h-[490px] overflow-hidden">
                <Image
                    src="/goa_baech.jpg"
                    alt="Gallery — Easy Stay Hotel"
                    fill
                    priority
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/35 z-10" />
                <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 lg:px-16">
                    <h1 className="font-gill-sans text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                        Gallery
                    </h1>
                </div>
            </section>

            {/* ─── Gallery Content ─── */}
            <main className="min-h-screen bg-[#FAF3EC] pb-20">
                <Container>
                    <div className="pt-14">

                        {/* Filter Tabs */}
                        <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as number | "ALL")}
                                    className={cn(
                                        "px-6 py-4 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 border cursor-pointer",
                                        activeTab === tab.id
                                            ? "bg-[#D4680A] text-neutral-1 border-[#D4680A]"
                                            : "bg-white text-neutral-7 border-neutral-200 hover:border-[#D4680A] hover:text-[#D4680A]"
                                    )}
                                >
                                    {tab.name}
                                </button>
                            ))}
                        </div>

                        {/* Loading / Image Grid */}
                        {status === "loading" ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {[1, 2, 3, 4, 5, 6].map((i) => (
                                    <div key={i} className="animate-pulse rounded-lg bg-neutral-200 h-52 sm:h-76 md:h-106" />
                                ))}
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {displayed.map((img) => (
                                        <div
                                            key={img.id}
                                            onClick={() => setLightbox(img.image)}
                                            className="relative overflow-hidden rounded-lg cursor-pointer group bg-neutral-200 h-52 sm:h-76 md:h-106"
                                        >
                                            <Image
                                                src={img.image}
                                                alt={img.name}
                                                fill
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                sizes="(max-width: 768px) 50vw, 33vw"
                                            />

                                            {/* Hover overlay */}
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                                        </div>
                                    ))}
                                </div>

                                {/* Empty state */}
                                {displayed.length === 0 && (
                                    <div className="text-center py-24 text-neutral-400 text-sm">
                                        No images in this category yet.
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </Container>
            </main>

            {/* ─── Lightbox ─── */}
            {lightbox && (
                <div
                    className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
                    onClick={() => setLightbox(null)}
                >
                    <div
                        className="relative max-w-3xl w-full max-h-[90vh] rounded-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={lightbox}
                            alt="Gallery fullscreen"
                            width={1200}
                            height={800}
                            className="object-contain w-full h-full"
                        />
                    </div>
                    <button
                        onClick={() => setLightbox(null)}
                        className="absolute top-5 right-6 text-white text-3xl font-light hover:opacity-70 transition-opacity"
                        aria-label="Close lightbox"
                    >
                        ✕
                    </button>
                </div>
            )}
        </div>
    );
}