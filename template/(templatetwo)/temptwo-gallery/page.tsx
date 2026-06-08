"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import { useCommonGalleryPageData } from "@/hooks/public/useCommonGalleryPageData";

const inter = Inter({ subsets: ["latin"] });

export default function Gallery() {
  const [active, setActive] = useState("ALL");

  const {
    galleryList,
    galleryCategoriesList,
    galleryStatus,
    error,
  } = useCommonGalleryPageData();

  const galleries = galleryList ?? [];
  const categoriesList = galleryCategoriesList ?? [];
  const status = galleryStatus;

  const categoryMap: Record<number, string> = {};
  categoriesList.forEach((cat) => {
    categoryMap[cat.id] = cat.name?.toUpperCase().trim();
  });

  const categories = [
    "ALL",
    ...Array.from(
      new Set(
        categoriesList
          .map((cat) => cat.name?.toUpperCase().trim())
          .filter(Boolean)
      )
    ),
  ];


  const displayImages = galleries.map((g) => ({
    id: g.id,
    src: g.image,
    alt: g.name,
    category: categoryMap[g.category] || "UNCATEGORIZED",
  }));

  const filtered =
    active === "ALL"
      ? displayImages
      : displayImages.filter(
        (img) =>
          img.category?.toUpperCase().trim() ===
          active.toUpperCase().trim()
      );

  return (
    <div className="bg-himalyan-2 min-h-screen">

      {/* HERO */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80"
          alt="Rooms & Suites"
          fill
          unoptimized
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
      <div className="max-w-7xl mx-auto py-12">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`${inter.className} px-5 py-2 text-sm tracking-[0.15em] uppercase border transition ${active === cat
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
      <div className="max-w-7xl mx-auto min-h-56">
        {status === "loading" && galleries.length === 0 ? (
          <div className="flex items-center justify-center min-h-56">
            <p className="text-[#857668] text-lg">Loading gallery...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.length > 0 ? (
              filtered.map((img) => (
                <div
                  key={img.id}
                  className="relative overflow-hidden group w-full h-72 cursor-pointer"
                >
                  <Image
                    src={img.src}
                    alt={img.alt || "gallery image"}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              ))
            ) : (
              <div className="col-span-full flex items-center justify-center min-h-51">
                <p className="text-lg text-[#6F6357] font-light sm:text-lg"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  No Gallery Images available
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
