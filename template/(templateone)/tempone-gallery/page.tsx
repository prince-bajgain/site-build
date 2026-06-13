"use client";

import { useEffect, useState } from "react";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";

import {
  useGalleries,
  useGalleriesByCategory,
  useGetGalleryCategories,
} from "@/hooks/public/gallery";

import { Gallery } from "@/schema/public/gallery";
import { GallerySkeleton } from "@/components/(public)/loader/gallery";
import { BACKEND_URL } from "@/apiConfig/backendURL";
import { useBanners } from "@/hooks/public/banner";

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

const GalleryPage = () => {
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

  // filtered list (already filtered by server or "ALL")
  const filtered = galleries;

  if(isLoading) return <div>Loading ...</div>

  return (
    <div>
      {/* Hero Banner */}
      <PageBanner
        image={banner?.gallery_page || "/public/about-banner.png"}
        title="Gallery"
        name=""
      />

      {/* Gallery Section */}
      <section className="bg-background py-14">
        <Container>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-5 py-2 border border-foreground/10 text-xs font-semibold tracking-widest transition-colors duration-200 cursor-pointer ${activeCategory === cat.slug
                  ? "bg-primary text-background"
                  : "bg-transparent text-foreground/90 hover:text-background hover:bg-foreground/80"
                  }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Loading Skeleton */}
          {isLoading ? (
            <GallerySkeleton />
          ) : (
            /* Image Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((image: Gallery) => (
                <div
                  key={image.id}
                  className="relative w-full aspect-4/3 overflow-hidden group"
                >
                  <Image
                    src={getImageUrl(image.image)}
                    alt={image.name || ""}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
};

export default GalleryPage;