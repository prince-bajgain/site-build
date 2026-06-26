"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import {
  useGalleries,
  useGalleriesByCategory,
  useGetGalleryCategories,
} from "@/hooks/public/gallery";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import ContactSection from "../temptwo-home/component/ContactSection";

const inter = Inter({ subsets: ["latin"] });

export default function Gallery() {
  const { data: banner } = useBanners();

  const [activeCategory, setActiveCategory] = useState("ALL");

  const isAll = activeCategory === "ALL";

  // Gallery data
  const { data: allData, isLoading: isLoadingAll } = useGalleries();

  const { data: categoryData, isLoading: isLoadingCategory } =
    useGalleriesByCategory(activeCategory);

  const galleries = isAll
    ? allData ?? []
    : categoryData?.data?.data ?? [];

  const isLoading = isAll ? isLoadingAll : isLoadingCategory;

  // Categories
  const { data: galleryCategories = [] } = useGetGalleryCategories();

  const categories = useMemo(
    () => [
      { name: "ALL", slug: "ALL" },
      ...galleryCategories.map((cat) => ({
        name: cat.name,
        slug: cat.slug,
      })),
    ],
    [galleryCategories]
  );

  return (
    <div className="bg-background mb-20">
      {/* HERO */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src={getImageUrl(banner?.gallery_page) || "/placeholder.jpg"}
          alt="Gallery"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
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
      <section className="max-w-7xl mx-auto py-12 px-5 lg:px-0">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`${inter.className} px-5 py-2 cursor-pointer text-sm tracking-[0.15em] uppercase border transition-all duration-300 ${
                activeCategory === cat.slug
                  ? "bg-foreground text-white border-foreground"
                  : "bg-transparent text-foreground/40 border-foreground/40 hover:border-foreground hover:text-foreground"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* GALLERY GRID */}
      <section className="max-w-7xl mx-auto px-5 lg:px-0">
        <div className="relative min-h-56">
          {/* Loading Overlay */}
          {isLoading && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-background/70 backdrop-blur-sm">
              <p className="text-[#857668] text-lg">Loading gallery...</p>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && galleries.length === 0 ? (
            <div className="flex items-center justify-center min-h-72">
              <p
                className="text-lg sm:text-xl text-[#6F6357] font-light"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                No Gallery Images Available
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleries.map((img) => (
                <div
                  key={img.id}
                  className="relative w-full h-72 overflow-hidden group cursor-pointer"
                >
                  <Image
                    src={getImageUrl(img.image) || "/placeholder.jpg"}
                    alt={img.name || "Gallery image"}
                    fill
                    unoptimized
                    sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* <ContactSection /> */}
    </div>
  );
}