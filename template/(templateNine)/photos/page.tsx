"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import { X } from "lucide-react";
import Pagination from "@/components/common/pagination";
import { useGalleries, useGalleriesByCategory, useGetGalleryCategories } from "@/hooks/public/gallery";
import { Gallery } from "@/schema/public/gallery";

const Photos = () => {
  const { data: banner } = useBanners();
  const [active, setActive] = useState("ALL");
  const [page, setPage] = useState(1);

  const galleryRef = useRef<HTMLElement>(null);

  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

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

  // NEW: scroll only ever runs as a direct result of a user action (category
  // click or pagination click) — never as a side effect of data loading.
  // The old useEffect fired on initial mount too (isLoading: true -> false),
  // which caused the page to auto-scroll down right when it first loaded.
  const scrollToGallery = () => {
    galleryRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-107.5 md:h-107.5 lg:h-135 overflow-hidden">
        <Image
          src={getImageUrl(banner?.gallery_page) || "/public/hotel-image.jpg"}
          alt="Gallery"
          unoptimized
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-accent/35 z-10" />

        {/* Heading */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 lg:px-16">
          <h1
            className="text-4xl font-bold text-white md:text-5xl lg:text-7xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Gallery
          </h1>
        </div>
      </section>

      {/* ─── Filter Tabs ─── */}
      <div className="pt-14 pb-0 bg-background">
        <div
          className="flex items-center justify-center gap-10 px-6 lg:px-10 flex-wrap"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => {
                setActive(cat.slug);
                setPage(1);
                scrollToGallery();
              }}
              className={`text-[18px] tracking-wide pb-1 transition-colors duration-200 cursor-pointer ${active === cat.slug
                ? "text-secondary font-medium"
                : "text-accent hover:text-secondary"
                }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Decorative underline */}
        <div className="mt-3 w-full overflow-hidden flex items-center justify-center">
          <Image
            src="/Line.png"
            alt="line"
            unoptimized
            width={1200}
            height={18}
          />
        </div>
      </div>

      {/* ─── Image Grid ─── */}
      <main
        ref={galleryRef}
        className="bg-neutral-1 container mx-auto py-10"
      >
        {isLoading && galleries.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-accent/70 text-lg">
              Loading gallery...
            </p>
          </div>
        ) : galleries.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <p
              className="text-accent/70 text-lg"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              No gallery images found.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleries.map((img) => (
              <div
                key={img.id}
                className="relative overflow-hidden group cursor-pointer"
                style={{ height: "430px" }}
                onClick={() =>
                  setSelectedImage({
                    src: img.image,
                    alt: img.name || "Gallery Image",
                  })
                }
              >

                <Image
                  src={getImageUrl(img.image)}
                  alt={img.name || "Gallery Image"}
                  fill
                  unoptimized
                  className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/25 transition-colors duration-400" />
              </div>
            ))}
          </div>
        )}
      </main>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-accent/80 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-white backdrop-blur-sm transition hover:bg-accent/20"
              aria-label="Close image"
            >
              <X size={25} strokeWidth={2} />
            </button>

            <div className="relative w-full h-[80vh]">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                unoptimized
                className="object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="mt-4 p-2 border-t border-accent/35 flex items-center justify-center">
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
  );
};

export default Photos;