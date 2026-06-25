"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import { useGalleries, useGalleriesByCategory, useGetGalleryCategories } from "@/hooks/public/gallery";
import { BACKEND_URL } from "@/apiConfig/backendURL";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";

const inter = Inter({ subsets: ["latin"] });

export default function Gallery() {
  const { data: banner } = useBanners();
  const [activeCategory, setActiveCategory] =
    useState<string>("ALL");

  // galleries
  const isAll = activeCategory === "ALL";
  const { data: allData, isLoading: isLoadingAll } = useGalleries();
  const { data: categoryData, isLoading: isLoadingCategory } = useGalleriesByCategory(activeCategory);


  const galleries = isAll
    ? (allData ?? [])
    : (categoryData?.data?.data ?? []);

  const isLoading = isAll ? isLoadingAll : isLoadingCategory;

  // categories
  const { data: galleryCategories = [] } =
    useGetGalleryCategories();

  // dynamic categories
  const categories = [
    { name: "ALL", slug: "ALL" },
    ...galleryCategories.map((cat) => ({ name: cat.name, slug: cat.slug })),
  ];

  const filtered = galleries;

  {/* GRID */ }
  <div className="max-w-7xl mx-auto min-h-56 relative">
    {isLoading && (
      <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/60 backdrop-blur-sm">
        <p>Loading...</p>
      </div>
    )}

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.length > 0 ? (
        filtered.map((img) => (
          <div
            key={img.id}
            className="relative overflow-hidden group w-full h-72 cursor-pointer"
          >
            <Image
              src={getImageUrl(img.image)}
              alt={img.name || "gallery image"}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
        ))
      ) : (
        <div className="col-span-full flex items-center justify-center min-h-51">
          <p>No Gallery Images available</p>
        </div>
      )}
    </div>
  </div>



  return (
    <div className="bg-background mb-20 ">

      {/* HERO */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src={getImageUrl(banner?.gallery_page) || "/placeholder.jpg"}
          alt="Rooms & Suites"
          fill
          unoptimized
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-foreground/45" />

        <div className="absolute inset-0 flex items-center px-5 lg:px-10">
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
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`${inter.className} px-5 py-2 cursor-pointer text-sm tracking-[0.15em] uppercase border transition ${activeCategory === cat.slug
                ? "bg-foreground text-white border-foreground"
                : "bg-transparent text-foreground/30 border-foreground/40 hover:border-foreground"
                }`}
            >
              {cat.name}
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
                    src={getImageUrl(img.image) || "/placeholder.jpg"}
                    alt={img.name || "gallery image"}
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
