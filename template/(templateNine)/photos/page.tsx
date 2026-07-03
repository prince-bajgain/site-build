"use client";

import { useState } from "react";
import Image from "next/image";
import { useCommonGalleryPageData } from "@/hooks/public/useCommonGalleryPageData";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import ContactSection from "../landing/component/ContactSection";

const Photos = () => {
  const {data: banner} = useBanners();
  const [active, setActive] = useState("ALL");

  const {
    galleryList,
    galleryCategoriesList,
    galleryStatus,
  } = useCommonGalleryPageData();

  const galleries = galleryList ?? [];
  const categoriesList = galleryCategoriesList ?? [];
  const status = galleryStatus;

  const categoryMap: Record<number, string> = {};

  categoriesList.forEach((cat) => {
    categoryMap[cat.id] = cat.name?.trim().toUpperCase();
  });

  const displayCategories = [
    "ALL",
    ...Array.from(
      new Set(
        categoriesList
          .map((cat) => cat.name?.trim().toUpperCase())
          .filter(Boolean)
      )
    ),
  ];

  const displayImages = galleries.map((gallery) => ({
    id: gallery.id,
    src: gallery.image,
    category:
      categoryMap[gallery.category]?.trim().toUpperCase() ??
      "UNCATEGORIZED",
    alt: gallery.name,
  }));

  const filtered =
    active === "ALL"
      ? displayImages
      : displayImages.filter(
          (img) =>
            img.category.trim().toUpperCase() ===
            active.trim().toUpperCase()
        );

  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-107.5 md:h-107.5 lg:h-135 overflow-hidden">
        <Image
          src={getImageUrl(banner?.gallery_page) || "/public/hotel-image.jpg"}
          alt="About Us - Hotel Darbar"
          unoptimized
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/35 z-10" />

        {/* Heading */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 lg:px-16">
          <h1
            className="text-4xl font-bold text-neutral-1 md:text-5xl lg:text-7xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Gallery
          </h1>
        </div>
      </section>

      {/* ─── Filter Tabs ─── */}
      <div className="pt-14 pb-0 bg-neutral-2">
        <div
          className="flex items-center justify-center gap-10 px-6 lg:px-10 flex-wrap"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {displayCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`text-[18px] tracking-wide pb-1 transition-colors duration-200 cursor-pointer ${
                active === cat
                  ? "text-light-4 font-medium"
                  : "text-neutral-8 hover:text-light-4"
              }`}
            >
              {cat}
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
      <main className="bg-neutral-1 max-w-7xl mx-auto px-6 lg:px-10 py-10">
        {status === "loading" && galleries.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-neutral-8 text-lg">
              Loading gallery...
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <p
              className="text-neutral-8 text-lg"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              No gallery images found.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((img) => (
              <div
                key={img.id}
                className="relative overflow-hidden group cursor-pointer"
                style={{ height: "430px" }}
              >
                <Image
                  src={img.src}
                  alt={img.alt || "Gallery Image"}
                  fill
                  unoptimized
                  className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-400" />
              </div>
            ))}
          </div>
        )}
      </main>
      <ContactSection/>
    </div>
  );
};

export default Photos;