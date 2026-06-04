"use client";

import { useState } from "react";
import Image from "next/image";
import { useAppSelector } from "@/store/hooks";
import {
  selectGalleries,
  selectCategories,
  selectGalleryStatus,
} from "@/store/features/template/gallery-slice";

const defaultCategories = ["All", "Rooms", "Restaurant & Bar", "Facilities"];

const defaultImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    category: "Rooms",
    alt: "Luxury Room",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    category: "Rooms",
    alt: "Deluxe Room",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
    category: "Rooms",
    alt: "Suite",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    category: "Restaurant & Bar",
    alt: "Fine Dining",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    category: "Restaurant & Bar",
    alt: "Restaurant Interior",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    category: "Facilities",
    alt: "Spa",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    category: "Facilities",
    alt: "Pool",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    category: "Facilities",
    alt: "Gym",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    category: "Rooms",
    alt: "Hotel Lobby",
  },
];

const Photos = () => {
  const [active, setActive] = useState("All");

  const galleries = useAppSelector(selectGalleries) || [];
  const categoriesList = useAppSelector(selectCategories) || [];
  const status = useAppSelector(selectGalleryStatus);

  // Map galleries to category names based on category IDs
  const categoryMap: { [key: number]: string } = {};
  categoriesList.forEach((cat: any) => {
    categoryMap[cat.id] = cat.name;
  });

  // Decide categories to display
  const displayCategories =
    categoriesList.length > 0
      ? ["All", ...categoriesList.map((cat: any) => cat.name)]
      : defaultCategories;

  // Transform dynamic galleries or use defaultImages as fallback
  const displayImages =
    galleries.length > 0
      ? galleries.map((gallery: any) => ({
          id: gallery.id,
          src: gallery.image,
          category: categoryMap[gallery.category] || "Facilities",
          alt: gallery.name,
        }))
      : defaultImages;

  // Filter images by active category
  const filtered =
    active === "All"
      ? displayImages
      : displayImages.filter(
          (img) => img.category.toLowerCase() === active.toLowerCase()
        );

  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-[430px] md:h-[430px] lg:h-[540px] overflow-hidden">
        {/* Background Image */}
        <Image
          src="/public/hotel-image.jpg"
          alt="About Us - Hotel Darbar"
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
          className="flex items-center justify-center gap-10 px-6 flex-wrap"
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

        {/* Decorative red SVG underline */}
        <div className="mt-3 w-full overflow-hidden flex items-center justify-center">
          <Image src="/line.png" alt="line" width={1200} height={18} />
        </div>
      </div>

      {/* ─── Image Grid ─── */}
      <main className="bg-neutral-1 min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {status === "loading" && galleries.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-neutral-8 text-lg">Loading gallery...</p>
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
                  alt={img.alt}
                  fill
                  className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-400" />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Photos;