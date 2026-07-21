"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useGalleries, useGalleriesByCategory, useGetGalleryCategories } from "@/hooks/public/gallery";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import Pagination from "@/components/common/pagination";
import { X } from "lucide-react";

export default function GalleryPage() {
  const { data: banner } = useBanners();
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [page, setPage] = useState(1);

  const galleryRef = useRef<HTMLElement>(null);

  // galleries
  const isAll = activeCategory === "ALL";
  const { data: allData, isLoading: isLoadingAll } = useGalleries(page);
  const { data: categoryData, isLoading: isLoadingCategory } = useGalleriesByCategory(activeCategory, page);

  const galleries = isAll
    ? (allData?.results ?? allData?.data?.results ?? [])
    : (categoryData?.data?.data ?? []);

  const isLoading = isAll ? isLoadingAll : isLoadingCategory;

  const PAGE_SIZE = 10;

  const totalPages = isAll
    ? Math.ceil((allData?.count ?? 0) / PAGE_SIZE)
    : (categoryData?.data?.total_pages ?? 0);

  const { data: galleryCategories = [], isLoading: isLoadingCategories } = useGetGalleryCategories();

  const categories = [
    { name: "ALL", slug: "ALL" },
    ...galleryCategories.map((cat) => ({ name: cat.name, slug: cat.slug })),
  ];

  const scrollToGallery = () => {
    galleryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCategoryChange = (slug: string) => {
    setActiveCategory(slug);
    setPage(1);
    scrollToGallery(); // only scrolls because the user clicked
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    scrollToGallery();
  };

  return (

    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-[380px] md:h-[430px] lg:h-[490px] overflow-hidden">
        <Image
          src={getImageUrl(banner?.gallery_page) || "/goa_baech.jpg"}
          alt=""
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/38 z-10" />
        <div className="container absolute inset-0 z-20 flex flex-col items-start justify-center">
          <h1 className="font-gill-sans text-3xl font-bold text-background md:text-4xl lg:text-5xl">
            Gallery
          </h1>
        </div>
      </section>

      {/* ─── Gallery Content ─── */}
      <main ref={galleryRef} className="bg-background">
        <div className="container mx-auto mb-3 ">
          <div className="pt-6">
            {/* Filter Tabs */}
            <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
              {isLoadingCategories ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-[44px] w-20 rounded-full bg-accent/10 animate-pulse"
                  />
                ))
              ) : (
                categories.map((tab) => (
                  <button
                    key={tab.slug}
                    onClick={() => handleCategoryChange(tab.slug)}
                    className={cn(
                      "px-6 py-4 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 border cursor-pointer",
                      activeCategory === tab.slug
                        ? "bg-secondary text-white border-accent/10"
                        : "bg-background text-accent border-accent/10 hover:border-secondary hover:text-secondary"
                    )}
                  >
                    {tab.name}
                  </button>
                ))
              )}
            </div>

            {/* Loading / Image Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="animate-pulse rounded-lg bg-accent/10 h-52 sm:h-76 md:h-106"
                  />
                ))}
              </div>
            ) : (
              <>
                <div
                  className={cn(
                    "grid grid-cols-1 sm:grid-cols-3 gap-4 transition-opacity duration-200",
                    isLoading ? "opacity-50" : "opacity-100"
                  )}
                >
                  {galleries.map((img) => (
                    <div
                      key={img.id}
                      onClick={() => setLightbox(img.image)}
                      className="relative overflow-hidden rounded-lg cursor-pointer group bg-background h-52 sm:h-76 md:h-106"
                    >
                      <Image
                        src={img.image ? getImageUrl(img.image) : "/placeholder.jpg"}
                        alt={img.name || "Gallery image"}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 transition-colors duration-300" />
                    </div>
                  ))}
                </div>

                {/* Empty state */}
                {galleries.length === 0 && (
                  <div className="col-span-full flex items-center justify-center min-h-62">
                    <p
                      className="text-lg font-light text-black"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      No Images Available
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      {/* ─── Lightbox ─── */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50  flex items-center justify-center p-4"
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
            className="absolute top-5 right-6 text-background hover:opacity-70 transition-opacity"
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>
        </div>
      )}

      {/* Pagination */}
      <div className="mt-4 p-2 border-t border-gray-200 flex items-center justify-center">
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}