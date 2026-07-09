"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useGalleries, useGalleriesByCategory, useGetGalleryCategories } from "@/hooks/public/gallery";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import Pagination from "@/components/common/pagination";

export default function GalleryPage() {
  const { data: banner } = useBanners();
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [page, setPage] = useState(1);

  // galleries
  const isAll = activeCategory === "ALL";
  const { data: allData, isLoading: isLoadingAll } = useGalleries(page);
  const { data: categoryData, isLoading: isLoadingCategory } = useGalleriesByCategory(activeCategory, page);

  const galleries = isAll
    ? (allData?.results ?? allData?.data?.results ?? [])
    : (categoryData?.data?.data ?? []);

  const isLoading = isAll ? isLoadingAll : isLoadingCategory;

  const currentPage = isAll
    ? (allData?.current_page ?? allData?.data?.current_page ?? 1)
    : (categoryData?.data?.current_page ?? 1);

  const totalPages = isAll
    ? (allData?.total_pages ?? allData?.data?.total_pages ?? 1)
    : (categoryData?.data?.total_pages ?? 1);

  // ── Cache last successfully loaded data so the grid doesn't unmount/blink
  // while a new category or page is fetching. We only replace what's on
  // screen once fresh data actually arrives.
  const [display, setDisplay] = useState({
    galleries,
    currentPage,
    totalPages,
  });

  useEffect(() => {
    if (!isLoading) {
      setDisplay({ galleries, currentPage, totalPages });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, galleries, currentPage, totalPages]);

  // categories
  const { data: galleryCategories = [] } = useGetGalleryCategories();

  const categories = [
    { name: "ALL", slug: "ALL" },
    ...galleryCategories.map((cat) => ({ name: cat.name, slug: cat.slug })),
  ];

  const filtered = display.galleries;
  const isInitialLoad = isLoading && display.galleries.length === 0;
  const showPagination = (display.totalPages ?? 1) > 1;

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
        <div className="absolute inset-0 bg-foreground/35 z-10" />
        <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 lg:px-16">
          <h1 className="font-gill-sans text-3xl font-bold text-background md:text-4xl lg:text-5xl">
            Gallery
          </h1>
        </div>
      </section>

      {/* ─── Gallery Content ─── */}
      <main className="bg-background">
        <div className="px-4 lg:px-7 max-w-7xl mx-auto mb-3 ">
          <div className="pt-6">
            {/* Filter Tabs */}
            <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
              {categories.map((tab) => (
                <button
                  key={tab.slug}
                  onClick={() => {
                    setActiveCategory(tab.slug);
                    setPage(1);
                  }}
                  className={cn(
                    "px-6 py-4 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 border cursor-pointer",
                    activeCategory === tab.slug
                      ? "bg-primary text-neutral-1 border-primary"
                      : "bg-background text-neutral-7 border-background hover:border-primary hover:text-primary"
                  )}
                >
                  {tab.name}
                </button>
              ))}
            </div>

            {/* Loading / Image Grid */}
            {isInitialLoad ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="animate-pulse rounded-lg bg-background h-52 sm:h-76 md:h-106"
                  />
                ))}
              </div>
            ) : (
              <>
                <div
                  className={cn(
                    "grid grid-cols-2 sm:grid-cols-3 gap-4 transition-opacity duration-200",
                    isLoading ? "opacity-50" : "opacity-100"
                  )}
                >
                  {filtered.map((img) => (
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
                      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
                    </div>
                  ))}
                </div>

                {/* Empty state */}
                {filtered.length === 0 && (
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
          className="fixed inset-0 z-50 bg-foreground/85 flex items-center justify-center p-4"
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
            className="absolute top-5 right-6 text-background text-3xl font-light hover:opacity-70 transition-opacity"
            aria-label="Close lightbox"
          >
            ✕
          </button>
        </div>
      )}

      {/* Pagination */}
      {showPagination && (
        <div className="flex items-center justify-center px-4 pb-10">
          <Pagination
            currentPage={display.currentPage}
            totalPages={display.totalPages}
            onPageChange={(val) => setPage(val)}
          />
        </div>
      )}
    </div>
  );
}