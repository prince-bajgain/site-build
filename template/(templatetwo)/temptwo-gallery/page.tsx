"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import {
  useGalleries,
  useGalleriesByCategory,
  useGetGalleryCategories,
} from "@/hooks/public/gallery";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import Pagination from "@/components/common/pagination";

const inter = Inter({ subsets: ["latin"] });

export default function Gallery() {
  const { data: banner } = useBanners();

  const [activeCategory, setActiveCategory] = useState("ALL");
  const [page, setPage] = useState(1);

  // This ref now wraps BOTH the filter buttons and the grid,
  // so scrolling to it keeps the category name visible instead
  // of jumping straight to the images.
  const galleryRef = useRef<HTMLDivElement>(null);

  const isAll = activeCategory === "ALL";

  // Gallery data
  const { data: allData, isLoading: isLoadingAll } = useGalleries(page);

  const { data: categoryData, isLoading: isLoadingCategory } =
    useGalleriesByCategory(activeCategory, page);

  const galleries = isAll
    ? (allData?.results ?? allData?.data?.results ?? [])
    : (categoryData?.data?.data ?? []);

  const isLoading = isAll ? isLoadingAll : isLoadingCategory;

  const PAGE_SIZE = 10;

  const totalPages = isAll
    ? Math.ceil((allData?.count ?? 0) / PAGE_SIZE)
    : (categoryData?.data?.total_pages ?? 0);

  // Categories
  const { data: galleryCategories = [] } = useGetGalleryCategories();

  const categories = [
    { name: "ALL", slug: "ALL" },
    ...galleryCategories.map((cat) => ({ name: cat.name, slug: cat.slug })),
  ];

  // Small helper so we don't repeat the scroll call everywhere.
  const scrollToGallery = () => {
    galleryRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };


  return (
    <>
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

        <div className="absolute inset-0 bg-primary/20" />

        <div className="container absolute inset-0 flex items-center ">
          <h1
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-white text-4xl md:text-7xl font-semibold tracking-wide"
          >
            Gallery
          </h1>
        </div>
      </section>

      {/* FILTER BUTTONS + GALLERY GRID share one ref/container now */}
      <div ref={galleryRef}>
        <section className="container mx-auto py-15 ">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => {
                  setActiveCategory(cat.slug);
                  setPage(1); // Reset to page 1 on category change
                  scrollToGallery();
                }}
                className={`${inter.className} px-5 py-2.5 cursor-pointer text-sm tracking-[0.15em] uppercase border transition-all duration-300 ${
                  activeCategory === cat.slug
                    ? "bg-secondary text-white"
                    : "bg-transparent text-accent border-secondary/20 hover:bg-secondary hover:text-white hover:border-accent"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </section>

        {/* GALLERY GRID */}
        <section className="container mx-auto pb-16">
          <div className="relative min-h-56">
            {/* Loading Overlay */}
            {isLoading && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-accent/70 backdrop-blur-sm">
                <p className="text-accent text-lg">Loading gallery...</p>
              </div>
            )}

            {/* Empty State */}
            {!isLoading && galleries.length === 0 ? (
              <div className="flex items-center justify-center min-h-72">
                <p
                  className="text-lg sm:text-xl text-accent font-light"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  No Gallery Images Available
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-2">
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

            {/* Pagination */}
            <div className="mt-4 p-2 border-t border-gray-200 flex items-center justify-center">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={(newPage) => {
                  setPage(newPage);
                  scrollToGallery();
                }}
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}