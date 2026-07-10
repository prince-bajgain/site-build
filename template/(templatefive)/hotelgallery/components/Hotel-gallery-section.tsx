"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useGalleries, useGalleriesByCategory, useGetGalleryCategories } from "@/hooks/public/gallery";
import { Gallery } from "@/schema/public/gallery";
import Pagination from "@/components/common/pagination";

type GalleryImage = {
  src: string;
  alt: string;
  category: string;
  aspectRatio?: "tall" | "wide" | "square";
};

const aspectMap = {
  tall: "aspect-[3/4]",
  wide: "aspect-[4/3]",
  square: "aspect-square",
};

export default function GallerySection() {

  const [active, setActive] = useState("ALL");
  const [page, setPage] = useState(1);
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  const galleryRef = useRef<HTMLElement>(null);

  // galleries
  const isAll = active === "ALL";
  const {
    data: allData,
    isLoading: isLoadingAll,
  } = useGalleries(page);

  const {
    data: categoryData,
    isLoading: isLoadingCategory,
  } = useGalleriesByCategory(active, page);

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

  const handleCategoryChange = (slug: string) => {
    setActive(slug);
    setPage(1);
    galleryRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };



  const transformedImages: GalleryImage[] = galleries.map(
    (gallery: any, index: number) => {
      const aspectRatios: ("wide" | "tall" | "square")[] = [
        "wide",
        "tall",
        "square",
      ];

      return {
        src: gallery.image,
        alt: gallery.name,
        category: gallery.category?.toString(),
        aspectRatio: aspectRatios[index % 3],
      };
    }
  );

  const filtered = transformedImages.filter(
    (img) => active === "ALL" || img.category === active
  );

  const openLightbox = (img: GalleryImage) => {
    setLightbox(img);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightbox(null);
    document.body.style.overflow = "";
  };

    useEffect(() => {
      if (!isLoading && galleries.length > 0) {
        galleryRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, [page, active, isLoading]);

  return (
    <section
      ref={galleryRef}
      className="container w-full">
      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-0.5 py-10 lg:py-14">
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => handleCategoryChange(cat.slug)}
            className={`border px-5 py-2 text-xs md:text-sm font-medium cursor-pointer uppercase tracking-[0.14em] transition-all duration-200
      ${active === cat.slug
                ? "border-primary bg-primary text-white"
                : "border-primary/20 bg-transparent text-[#888] hover:border-primary hover:bg-primary hover:text-white"
              }`}
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {cat.name}
          </button>
        ))}

      </div>

      {/* Loading */}
      {
        active === "loading" && filtered.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-accent/60 text-lg">Loading gallery...</p>
          </div>
        ) : (
          <>
            {/* Masonry Grid */}
            <div
              className=" pb-3 gap-x-1.25 md:gap-x-2 *:mb-1.25 md:*:mb-2"
              style={{ columns: "3 180px" }}
            >
              {filtered.map((img, i) => (
                <div
                  key={i}
                  className="group relative cursor-zoom-in overflow-hidden break-inside-avoid"
                  onClick={() => openLightbox(img)}
                >
                  <div
                    className={`relative w-full ${aspectMap[img.aspectRatio ?? "square"]
                      }`}
                  >
                    <Image
                      src={img.src}
                      fill
                      alt={img.alt || "Gallery image"}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-primary/0 transition-all duration-300 group-hover:bg-primary/20" />
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filtered.length === 0 && (
              <p
                className="py-20 text-center text-xl font-light italic text-accent/60"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                No images available.
              </p>
            )}
          </>
        )
      }

      {/* Lightbox */}
      {
        lightbox && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary/90 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute right-5 top-5 flex h-10 w-10 items-center cursor-pointer justify-center border border-primary/30 text-white transition-colors hover:border-white hover:bg-primary/10"
              aria-label="Close"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M1 1l12 12M13 1L1 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div
              className="relative max-h-[90vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt || "Gallery image"}
                unoptimized
                width={1400}
                height={900}
                className="max-h-[90vh] w-full object-contain"
              />

              <p
                className="mt-3 text-center text-sm font-light tracking-[0.08em] text-white/60"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {lightbox.alt}
              </p>
            </div>
          </div>
        )
      }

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
    </section >
  );
}