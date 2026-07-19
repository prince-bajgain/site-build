"use client";

import Image from "next/image";
import { useState } from "react";
import { useCommonGalleryPageData } from "@/hooks/public/useCommonGalleryPageData";
import { getImageUrl } from "@/utils/getImageUrl";
import PageHeroSection from "../components/PageHeroSection";

export default function GalleryPage() {
  const [active, setActive] = useState("all");
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const { galleryList = [], galleryCategoriesList = [], galleryStatus } =
    useCommonGalleryPageData();

  const isLoading = galleryStatus === "loading";

  const filters = [
    { label: "All", value: "all" },
    ...galleryCategoriesList.map((cat: any) => ({
      label: cat.name,
      value: cat.id.toString(),
    })),
  ];

  const images = galleryList.map((item: any) => ({
    src: getImageUrl(item.image),
    alt: item.name || "Gallery image",
    category: item.category?.toString(),
  }));

  const filtered =
    active === "all" ? images : images.filter((img: any) => img.category === active);

  const openLightbox = (src: string) => {
    setLightboxSrc(src);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxSrc(null);
    document.body.style.overflow = "";
  };

      const fontStyle = {
        fontFamily: "Arial, sans-serif",
        fontWeight: 400,
        fontStyle: "normal",
    };

  return (
    <>
      <PageHeroSection title="Gallery" align="center" bannerKey="gallery_page" />

      <main className="bg-white min-h-screen">
        <div className="container py-16">
          <div
            className="flex items-center gap-3 overflow-x-auto pb-3 mb-8 md:justify-center"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {isLoading ? (
              [1, 2, 3, 4].map((i) => (
                <div key={i} className="h-10 bg-slate-200 rounded-lg w-24 shrink-0 animate-pulse" />
              ))
            ) : (
              filters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setActive(f.value)}
                  className={`px-5 py-2.5 text-sm font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer rounded-lg shrink-0 ${
                    active === f.value
                      ? "bg-secondary text-white shadow-sm"
                      : "text-accent/60 hover:text-slate-600 hover:bg-accent/5"
                  }`}
                  style={fontStyle}
                >
                  {f.label}
                </button>
              ))
            )}
          </div>

          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="w-full aspect-[4/2.5] bg-slate-200 rounded-xl animate-pulse"
                />
              ))}
            </div>
          )}

          {!isLoading && filtered.length === 0 && (
            <div className="py-24 text-center text-slate-400 text-sm tracking-widest uppercase">
              No images available
            </div>
          )}

          {!isLoading && filtered.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((img: any, i: number) => (
                <div
                  key={i}
                  className="group relative w-full aspect-[4/2.5] rounded-xl overflow-hidden cursor-zoom-in shadow-sm border border-slate-100/50"
                  onClick={() => openLightbox(img.src)}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/10" />
                </div>
              ))}
            </div>
          )}

        </div>
      </main>

      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            className="absolute right-5 top-5 z-50 rounded-lg flex h-10 w-10 items-center cursor-pointer justify-center border border-white/30 text-white transition-colors hover:border-white hover:bg-white/10"
            aria-label="Close"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          <div
            className="relative max-h-[90vh] max-w-[90vw] rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxSrc}
              alt="Gallery preview"
              unoptimized
              width={1400}
              height={900}
              className="max-h-[90vh] w-auto max-w-full object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </>
  );
}
