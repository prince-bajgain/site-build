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
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  
  // Track the image currently opened in the pop-out modal
  const [selectedImage, setSelectedImage] = useState<Gallery | null>(null);

  // Block body scroll when modal is active
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup function to reset body scroll if component unmounts unexpectedly
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedImage]);

  // galleries
  const isAll = activeCategory === "ALL";
  const { data: allData, isLoading: isLoadingAll } = useGalleries();
  const { data: categoryData, isLoading: isLoadingCategory } = useGalleriesByCategory(activeCategory);

  const galleries = isAll
    ? (allData ?? [])
    : (categoryData?.data?.data ?? []);

  const isLoading = isAll ? isLoadingAll : isLoadingCategory;

  // categories
  const { data: galleryCategories = [] } = useGetGalleryCategories();

  // dynamic categories
  const categories = [
    { name: "ALL", slug: "ALL" },
    ...galleryCategories.map((cat) => ({ name: cat.name, slug: cat.slug })),
  ];

  // filtered list (already filtered by server or "ALL")
  const filtered = galleries;

  if (isLoading) return <div>Loading ...</div>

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
                  onClick={() => setSelectedImage(image)} // Open modal on click
                  className="relative w-full aspect-4/3 overflow-hidden group cursor-pointer"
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

      {/* Lightbox Pop-out Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md transition-opacity duration-300"
          onClick={() => setSelectedImage(null)} // Close when clicking the background
        >
          {/* Close Button */}
          <button 
            className="absolute top-6 right-6 text-white text-3xl font-light hover:text-gray-300 transition-colors z-50 cursor-pointer focus:outline-none"
            onClick={() => setSelectedImage(null)}
          >
            &times;
          </button>

          {/* Image Container */}
          <div 
            className="relative max-w-5xl max-h-[85vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the image area
          >
            <div className="relative w-full h-full max-h-[80vh] aspect-4/3 md:aspect-auto">
              <Image
                src={getImageUrl(selectedImage.image)}
                alt={selectedImage.name || "Expanded view"}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            
            {/* Optional Caption */}
            {selectedImage.name && (
              <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white/90 text-sm tracking-wide bg-black/40 px-4 py-1 rounded-full pointer-events-none">
                {selectedImage.name}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;