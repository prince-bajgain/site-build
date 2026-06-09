"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Container from "@/components/ui/container";
import { useAppSelector } from "@/store/hooks";
import {
  selectGalleries,
  selectCategories,
  selectGalleryStatus,
} from "@/store/features/template/gallery-slice";
import { BACKEND_URL } from "@/apiConfig/backendURL";
import { useGalleries, useGalleriesByCategory, useGetGalleryCategories } from "@/hooks/public/gallery";

const defaultTabs = ["ALL", "ROOMS", "RESTAURANT & BAR", "FACILITIES"] as const;
type Tab = string;

const allImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    alt: "Luxury room with pillows",
    category: "ROOMS",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    alt: "Hotel suite interior",
    category: "ROOMS",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    alt: "Cozy bedroom",
    category: "ROOMS",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    alt: "Restaurant dining",
    category: "RESTAURANT & BAR",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    alt: "Fine dining table",
    category: "RESTAURANT & BAR",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    alt: "Hotel pool",
    category: "FACILITIES",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    alt: "Spa facility",
    category: "FACILITIES",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    alt: "Hotel exterior",
    category: "ROOMS",
  },
];

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState<string | null>(null);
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
  
    if(isLoading) return <div>Loading ...</div>
  
    const getImageUrl = (path?: string | null) => {
      if (!path) return "/placeholder.jpg";
    
      if (path.startsWith("http://") || path.startsWith("https://")) {
        return path;
      }
      if (path.startsWith("/media/")) {
        return `${BACKEND_URL}${path}`;
      }
    
      return `${BACKEND_URL}/media/${path}`;
    };
  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-[380px] md:h-[430px] lg:h-[490px] overflow-hidden">
        <Image
          src="/goa_baech.jpg"
          alt="Gallery — Easy Stay Hotel"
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
      <main className="min-h-screen bg-background pb-20">
        <Container>
          <div className="pt-14">
            {/* Filter Tabs */}
            <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
              {categories.map((tab) => (
                <button
                  key={tab.slug}
                  onClick={() => setActiveCategory(tab.slug)}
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
            {status === "loading" && galleries.length === 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="animate-pulse rounded-lg bg-background h-52 sm:h-76 md:h-106"
                  />
                ))}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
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

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
                    </div>
                  ))}
                </div>

                {/* Empty state */}
                {filtered.length === 0 && (
                  <div className="text-center py-24 text-foreground/50 text-sm">
                    No images in this category yet.
                  </div>
                )}
              </>
            )}
          </div>
        </Container>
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
    </div>
  );
}