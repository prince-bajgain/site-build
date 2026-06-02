"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/store/store";
import { 
    fetchGalleries, 
    fetchGalleryCategories,
    selectGalleries,
    selectCategories,
    selectGalleryStatus
} from "@/store/features/template/gallery-slice";

type GalleryImage = {
  src: string;
  alt: string;
  category: "rooms" | "restaurant" | "facilities";
  aspectRatio?: "tall" | "wide" | "square";
};

type GallerySectionProps = {
  images?: GalleryImage[];
};

const defaultImages: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&auto=format&fit=crop&q=80",
    alt: "Deluxe Room",
    category: "rooms",
    aspectRatio: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&auto=format&fit=crop&q=80",
    alt: "Restaurant",
    category: "restaurant",
    aspectRatio: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&auto=format&fit=crop&q=80",
    alt: "Spa",
    category: "facilities",
    aspectRatio: "square",
  },
  {
    src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&auto=format&fit=crop&q=80",
    alt: "Suite",
    category: "rooms",
    aspectRatio: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80",
    alt: "Gym",
    category: "facilities",
    aspectRatio: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&auto=format&fit=crop&q=80",
    alt: "Bar",
    category: "restaurant",
    aspectRatio: "square",
  },
  {
    src: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&auto=format&fit=crop&q=80",
    alt: "Deluxe",
    category: "rooms",
    aspectRatio: "square",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&auto=format&fit=crop&q=80",
    alt: "Dining",
    category: "restaurant",
    aspectRatio: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&auto=format&fit=crop&q=80",
    alt: "Ballroom",
    category: "facilities",
    aspectRatio: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&auto=format&fit=crop&q=80",
    alt: "Standard Room",
    category: "rooms",
    aspectRatio: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&auto=format&fit=crop&q=80",
    alt: "Cocktails",
    category: "restaurant",
    aspectRatio: "square",
  },
  {
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&auto=format&fit=crop&q=80",
    alt: "Pool",
    category: "facilities",
    aspectRatio: "tall",
  },
];

const aspectMap = {
  tall: "aspect-[3/4]",
  wide: "aspect-[4/3]",
  square: "aspect-square",
};

const filters = [
  { label: "All", value: "all" },
  { label: "Rooms", value: "rooms" },
  { label: "Restaurant & Bar", value: "restaurant" },
  { label: "Facilities", value: "facilities" },
] as const;

type FilterValue = "all" | GalleryImage["category"];

// Category name to type mapping
const categoryNameToType: { [key: string]: "rooms" | "restaurant" | "facilities" } = {
  "Rooms": "rooms",
  "rooms": "rooms",
  "Restaurant & Bar": "restaurant",
  "restaurant": "restaurant",
  "Facilities": "facilities",
  "facilities": "facilities",
};

export default function GallerySection({
  images = defaultImages,
}: GallerySectionProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [active, setActive] = useState<FilterValue>("all");
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  // Redux selectors
  const galleries = useSelector((state: RootState) => selectGalleries(state));
  const categories = useSelector((state: RootState) => selectCategories(state));
  const status = useSelector((state: RootState) => selectGalleryStatus(state));

  // Fetch data on mount
  useEffect(() => {
    dispatch(fetchGalleries());
    dispatch(fetchGalleryCategories());
  }, [dispatch]);

  // Map galleries to category names based on category IDs
  const categoryMap: { [key: number]: string } = {};
  categories.forEach((cat: any) => {
    categoryMap[cat.id] = cat.name;
  });

  // Transform gallery data to match GalleryImage format
  const transformedImages: GalleryImage[] = galleries.length > 0 
    ? galleries.map((gallery: any, index: number) => {
        const categoryName = categoryMap[gallery.category] || "Facilities";
        const categoryType = categoryNameToType[categoryName] || "facilities";
        const aspectRatios: ("tall" | "wide" | "square")[] = ["wide", "tall", "square"];
        
        return {
          src: gallery.image,
          alt: gallery.name,
          category: categoryType,
          aspectRatio: aspectRatios[index % 3],
        };
      })
    : defaultImages;

  const filtered = transformedImages.filter(
    (img) => active === "all" || img.category === active,
  );

  const openLightbox = (img: GalleryImage) => {
    setLightbox(img);
  };

  const closeLightbox = () => {
    setLightbox(null);
    document.body.style.overflow = "";
  };

  return (
    <section className="w-full">
      <div className="flex flex-wrap justify-center gap-0.5 px-4 py-10 lg:py-14">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setActive(f.value as FilterValue)}
            className={`border px-5 py-2 text-xs md:text-sm font-medium uppercase tracking-[0.14em] transition-all duration-200
              ${
                active === f.value
                  ? "border-[#1a1a1a] bg-[#1a1a1a] text-white"
                  : "border-[#ccc] bg-transparent text-[#888] hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white"
              }`}
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {status === "loading" ? (
        <div className="flex items-center justify-center py-20">
          <p className="text-[#888] text-lg">Loading gallery...</p>
        </div>
      ) : (
        <>
          <div
            className="px-3 pb-3 gap-x-1.25 md:gap-x-2 *:mb-1.25 md:*:mb-2 lg:px-8"
            style={{ columns: "3 180px" }}
          >
            {filtered.map((img, i) => (
              <div
                key={i}
                className="group relative cursor-zoom-in overflow-hidden break-inside-avoid"
                onClick={() => openLightbox(img)}
              >
                <div
                  className={`relative w-full ${aspectMap[img.aspectRatio ?? "square"]}`}
                >
                  <Image
                    src={img.src}
                    fill
                    alt={img.alt}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/20" />
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p
              className="py-20 text-center text-xl font-light italic text-[#aaa]"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              No images in this category.
            </p>
          )}
        </>
      )}

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center border border-white/30 text-white transition-colors hover:border-white hover:bg-white/10"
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
              src={lightbox.src.replace("w=600", "w=1400")}
              alt={lightbox.alt}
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
      )}
    </section>
  );
}
