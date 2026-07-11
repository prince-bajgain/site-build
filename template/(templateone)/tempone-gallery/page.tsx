"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import {
  useGalleries,
  useGalleriesByCategory,
  useGetGalleryCategories,
} from "@/hooks/public/gallery";

import { Gallery } from "@/schema/public/gallery";
import { GallerySkeleton } from "@/components/(public)/loader/gallery";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import Pagination from "@/components/common/pagination";


const GalleryPage = () => {
  const { data: banner } = useBanners();
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [page, setPage] = useState(1);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const galleryRef = useRef<HTMLElement>(null);

  // galleries
  const isAll = activeCategory === "ALL";
  const {
    data: allData,
    isLoading: isLoadingAll,
  } = useGalleries(page);

  const {
    data: categoryData,
    isLoading: isLoadingCategory,
  } = useGalleriesByCategory(activeCategory, page);

  const galleries: Gallery[] = isAll
    ? (allData?.results ?? allData?.data?.results ?? [])
    : (categoryData?.data?.data ?? []);

  const isLoading = isAll ? isLoadingAll : isLoadingCategory;

  const PAGE_SIZE = 10;

  const totalPages = isAll
    ? Math.ceil((allData?.count ?? 0) / PAGE_SIZE)
    : (categoryData?.data?.total_pages ?? 0);


  // categories
  const { data: galleryCategories = [] } = useGetGalleryCategories();

  const categories = [
    { name: "ALL", slug: "ALL" },
    ...galleryCategories.map((cat) => ({ name: cat.name, slug: cat.slug })),
  ];

  const selectedImage = selectedIndex !== null ? galleries[selectedIndex] : null;

  const openImage = (index: number) => setSelectedIndex(index);
  const closeImage = () => setSelectedIndex(null);

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev - 1 + galleries.length) % galleries.length : null
    );
  }, [galleries.length]);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % galleries.length : null
    );
  }, [galleries.length]);

  // Block body scroll when modal is active
  useEffect(() => {
    document.body.style.overflow = selectedImage ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [selectedImage]);

  // Keyboard navigation
  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeImage();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, goPrev, goNext]);

  useEffect(() => {
    if (!isLoading && galleries.length > 0) {
      galleryRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [page, activeCategory, isLoading]);

  return (
    <div>
      {/* Hero Banner */}
      <PageBanner
        image={banner?.gallery_page || "/public/about-banner.png"}
        title="Gallery"
        name=""
      />

      {/* Gallery Section */}
      <section
        ref={galleryRef}
        className="bg-background py-16 md:py-20">
        <Container>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => {
                  setActiveCategory(cat.slug);
                  setPage(1);
                  galleryRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className={`px-5 py-2 border border-secondary/20 text-xs font-semibold uppercase tracking-widest transition-colors duration-200 cursor-pointer ${activeCategory === cat.slug
                  ? "bg-secondary text-background"
                  : "bg-transparent text-secondary hover:text-accent hover:bg-background/80"
                  }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Grid */}
          {isLoading ? (
            <GallerySkeleton />
          ) : galleries.length === 0 ? (
            <p className="text-center text-background/50 py-10">
              No images found.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {galleries.map((image: Gallery, index: number) => (
                <div
                  key={image.id}
                  onClick={() => openImage(index)}
                  className="relative w-full aspect-4/3 overflow-hidden group cursor-pointer"
                >
                  <Image
                    src={getImageUrl(image.image)}
                    alt={image.name || ""}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={closeImage}
        >
          {/* Close */}
          <button
            className="absolute top-4 right-4 z-50 text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors duration-200 cursor-pointer"
            onClick={closeImage}
            aria-label="Close"
          >
            <X size={22} />
          </button>

          {/* Counter */}
          <p className="absolute top-5 left-1/2 -translate-x-1/2 text-white/70 text-xs tracking-widest z-50 pointer-events-none">
            {selectedIndex + 1} / {galleries.length}
          </p>

          {/* Prev */}
          <button
            className="absolute left-3 sm:left-5 z-50 text-white bg-white/10 hover:bg-white/25 rounded-full p-2 sm:p-3 transition-colors duration-200 cursor-pointer"
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            aria-label="Previous image"
          >
            <ChevronLeft size={26} />
          </button>

          {/* Image */}
          <div
            className="relative w-full max-w-4xl mx-14 sm:mx-20 max-h-[80vh] aspect-4/3"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={getImageUrl(selectedImage.image)}
              alt={selectedImage.name || "Gallery image"}
              fill
              unoptimized
              className="object-contain"
              priority
            />
          </div>

          {/* Next */}
          <button
            className="absolute right-3 sm:right-5 z-50 text-white bg-white/10 hover:bg-white/25 rounded-full p-2 sm:p-3 transition-colors duration-200 cursor-pointer"
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            aria-label="Next image"
          >
            <ChevronRight size={26} />
          </button>

          {/* Caption */}
          {selectedImage.name && (
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/80 text-xs sm:text-sm tracking-wide bg-black/50 px-4 py-1.5 rounded-full pointer-events-none whitespace-nowrap">
              {selectedImage.name}
            </p>
          )}
        </div>
      )}

      {/* Pagination */}
      <div className="mt-4 p-2 border-t border-gray-200 flex items-center justify-center">
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(newPage) => {
            setPage(newPage);

            galleryRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }}
        />
      </div>
    </div>
  );
};

export default GalleryPage;