"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Container from "@/components/ui/container";


const tabs = ["ALL", "ROOMS", "RESTAURANT & BAR", "FACILITIES"] as const;
type Tab = (typeof tabs)[number];

const allImages = [
    {
        id: 1,
        src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        alt: "Luxury room with pillows",
        category: "ROOMS" as Tab,
    },
    {
        id: 2,
        src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
        alt: "Hotel suite interior",
        category: "ROOMS" as Tab,
    },
    {
        id: 3,
        src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        alt: "Cozy bedroom",
        category: "ROOMS" as Tab,
    },
    {
        id: 4,
        src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
        alt: "Restaurant dining",
        category: "RESTAURANT & BAR" as Tab,
    },
    {
        id: 5,
        src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
        alt: "Fine dining table",
        category: "RESTAURANT & BAR" as Tab,
    },
    {
        id: 6,
        src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
        alt: "Hotel pool",
        category: "FACILITIES" as Tab,
    },
    {
        id: 7,
        src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
        alt: "Spa facility",
        category: "FACILITIES" as Tab,
    },
    {
        id: 8,
        src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
        alt: "Hotel exterior",
        category: "ROOMS" as Tab,
    },
];


export default function GalleryPage() {
    const [activeTab, setActiveTab] = useState<Tab>("ALL");
    const [lightbox, setLightbox] = useState<string | null>(null);

    const displayed =
        activeTab === "ALL"
            ? allImages
            : allImages.filter((img) => img.category === activeTab);

    return (
        <div>
            {/* ─── Hero Section ─── */}
            <section className="relative h-[340px] md:h-[400px] lg:h-[440px] overflow-hidden">
                <Image
                    src="/public/about-banner.png"
                    alt="Gallery — Easy Stay Hotel"
                    fill
                    priority
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/35 z-10" />
                <div className="absolute inset-0 z-20 flex items-start justify-center flex-col px-6 lg:px-16">
                    <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold font-gill-sans">
                        Gallery
                    </h1>
                </div>
            </section>

            {/* ─── Gallery Content ─── */}
            <main className="min-h-screen bg-[#FAF3EC] pb-20">
                <Container>
                    <div className="max-w-[960px] mx-auto px-6 pt-14">

                        {/* Filter Tabs */}
                        <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={cn(
                                        "px-5 py-1.5 rounded-full text-[0.72rem] font-semibold tracking-[0.12em] transition-all duration-200 border border-neutral-300",
                                        activeTab === tab
                                            ? "bg-[#D4680A] text-white border-[#D4680A] shadow-[0_2px_10px_rgba(212,104,10,0.35)]"
                                            : "bg-transparent text-neutral-7 hover:text-neutral-7 hover:border-neutral-7 cursor-pointer"
                                    )}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* Image Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {displayed.map((img) => (
                                <div
                                    key={img.id}
                                    onClick={() => setLightbox(img.src)}
                                    className="relative overflow-hidden rounded-lg cursor-pointer group bg-neutral-200"
                                    style={{ aspectRatio: "1/1" }}
                                >
                                    <Image
                                        src={img.src}
                                        alt={img.alt}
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