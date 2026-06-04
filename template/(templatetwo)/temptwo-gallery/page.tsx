"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import { useAppSelector } from "@/store/hooks";
import {
  selectGalleries,
  selectCategories,
  selectGalleryStatus,
} from "@/store/features/template/gallery-slice";

const inter = Inter({ subsets: ["latin"] });

const defaultCategories = ["ALL", "ROOMS", "RESTAURANT & BAR", "FACILITIES"];

const defaultImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80",
    category: "ROOMS",
    size: "large",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900",
    category: "ROOMS",
    size: "small",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=900",
    category: "ROOMS",
    size: "small",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900",
    category: "RESTAURANT & BAR",
    size: "small",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
    category: "RESTAURANT & BAR",
    size: "small",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900",
    category: "FACILITIES",
    size: "large",
  },
];

export default function Gallery() {
  const [active, setActive] = useState("ALL");

  const galleries = useAppSelector(selectGalleries) || [];
  const categoriesList = useAppSelector(selectCategories) || [];
  const status = useAppSelector(selectGalleryStatus);

  const categoryMap: { [key: number]: string } = {};
  categoriesList.forEach((cat) => {
    categoryMap[cat.id] = cat.name.toUpperCase();
  });

  const categories =
    categoriesList.length > 0
      ? ["ALL", ...categoriesList.map((cat) => cat.name.toUpperCase())]
      : defaultCategories;

  const displayImages =
    galleries.length > 0
      ? galleries.map((g) => ({
          id: g.id,
          src: g.image,
          alt: g.name,
          category: categoryMap[g.category] || "FACILITIES",
        }))
      : defaultImages;

  const filtered =
    active === "ALL"
      ? displayImages
      : displayImages.filter(
          (img) => img.category.toLowerCase() === active.toLowerCase()
        );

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
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`${inter.className} px-5 py-2 text-sm tracking-[0.15em] uppercase border transition
              ${
                active === cat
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
        {status === "loading" && galleries.length === 0 ? (
          <div className="flex items-center justify-center min-h-screen">
            <p className="text-[#857668] text-lg">Loading gallery...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((img) => (
              <div
                key={img.id}
                className="relative overflow-hidden group w-full h-72 cursor-pointer"
              >
                <Image
                  src={img.src}
                  alt={img.src || "gallery image"}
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