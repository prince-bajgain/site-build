"use client";

import Image from "next/image";
import { CheckCircle, X, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

import { RoomDetailSchema } from "@/schema/public/room";
import z from "zod";
import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { getRoomBySlug } from "@/services/public/room.api";
import { getImageUrl } from "@/utils/getImageUrl";

type RoomDetail = z.infer<typeof RoomDetailSchema>;

interface RoomCardProps {
  slug: string;
}

export default function RoomDetails({ slug }: RoomCardProps) {
  const router = useRouter();

  const [room, setRoom] = useState<RoomDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setLoading(true);
        const res = await getRoomBySlug(slug);
        setRoom(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchRoom();
  }, [slug]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
  };

  const goPrev = useCallback((images: string[]) => {
    setLightboxIndex((prev) => (prev - 1 + images.length) % images.length);
  }, []);

  const goNext = useCallback((images: string[]) => {
    setLightboxIndex((prev) => (prev + 1) % images.length);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    if (!lightboxOpen || !room) return;

    const images =
      room.room_image && room.room_image.length > 0
        ? room.room_image.map((img: any) => getImageUrl(img?.image || img))
        : [getImageUrl(room.main_image)];

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev(images);
      if (e.key === "ArrowRight") goNext(images);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxOpen, room, goPrev, goNext]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen pt-20">
        <p className="text-2xl text-neutral-500">Room not found.</p>
      </div>
    );
  }

  const images =
    room.room_image && room.room_image.length > 0
      ? room.room_image.map((img: any) => getImageUrl(img?.image || img))
      : [getImageUrl(room.main_image)];

  const mainImage = getImageUrl(room.main_image) || room.room_image?.[0].image;

  const galleryImages =
    images.length >= 3
      ? images
      : [
        images[0] || mainImage,
        images[1] || images[0] || mainImage,
        images[2] || images[0] || mainImage,
      ];

  const category =
    typeof room.room_type === "object" ? room.room_type?.name : "ROOM";

  return (
    <div className="bg-background">
      {/* ── Gallery Section ── */}
      <section className="py-30 md:py-35 lg:py-40 -mb-20">
        <div className="container max-auto">
          <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] gap-3">

            {/* Main image */}
            <div
              className="relative h-62.5 md:h-100 lg:h-112.5 overflow-hidden group cursor-pointer"
              onClick={() => openLightbox(0)}
            >
              <Image
                src={galleryImages[0]}
                alt={room.name}
                unoptimized
                fill
                className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-xs font-bold tracking-[0.2em] uppercase bg-black/50 px-4 py-2">
                  View Photo
                </span>
              </div>
            </div>

            {/* Thumbnail column */}
            <div className="hidden md:grid grid-rows-2 gap-3 h-62.5 md:h-100 lg:h-112.5">
              {galleryImages.slice(1, 3).map((img, idx) => (
                <div
                  key={idx}
                  className="relative h-full overflow-hidden group cursor-pointer"
                  onClick={() => openLightbox(idx + 1)}
                >
                  <Image
                    src={img}
                    alt=""
                    unoptimized
                    fill
                    className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-xs font-bold tracking-[0.2em] uppercase bg-black/50 px-4 py-2">
                      View Photo
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── Details Section ── */}
      <section className="pb-8">
        <div className="container max-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h1
                className="text-2xl md:text-3xl font-bold text-[#0D243A] mb-4"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {room.name}
              </h1>

              <div className="flex flex-wrap items-center gap-2 text-[15px] font-light text-[#0D243A]">
                <span className="pr-1">{room.capacity} Guests</span>
                <span>•</span>
                <span className="capitalize">{room.room_type?.name}</span>
              </div>

              {/* Facilities */}
              <div className="mt-6">
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Facilities
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-2 gap-x-4">
                  {room.facilities?.map((facility, index) => (
                    <div key={index} className="flex items-center gap-2 group">
                      <div className="w-10 h-10 flex items-center justify-center">
                        <CheckCircle size={16} className="text-[#D3A938]" />
                      </div>
                      <span className="text-[15px] font-medium text-[#0D243A]">
                        {facility.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-neutral-1 border border-[#E9EAEB] p-8">
                <div className="mb-8">
                  <p className="text-xs font-bold tracking-[0.2em] text-primary-12 uppercase mb-2">
                    Total Price
                  </p>
                  <span
                    className="text-3xl font-bold text-primary italic"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    Rs {room.price.toLocaleString()}/night
                  </span>
                </div>

                <div className="space-y-4 pt-6">
                  <Link
                    href={`/hotelrooms/${slug}/booking`}
                    className="block w-full text-center bg-secondary text-accent py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-primary/90 transition-all duration-300 cursor-pointer"
                  >
                    Book Now
                  </Link>
                  <button
                    className="w-full font-bold border border-secondary text-secondary py-4 text-xs tracking-[0.2em] uppercase hover:bg-primary hover:text-accent transition-all duration-300 cursor-pointer"
                    onClick={() => router.push(`/contact`)}
                  >
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Lightbox ── */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            className="absolute top-4 right-4 z-10 text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors duration-200"
            onClick={closeLightbox}
            aria-label="Close"
          >
            <X size={24} />
          </button>

          {/* Counter */}
          <p className="absolute top-5 left-1/2 -translate-x-1/2 text-white/70 text-sm tracking-widest">
            {lightboxIndex + 1} / {galleryImages.length}
          </p>

          {/* Prev button */}
          {galleryImages.length > 1 && (
            <button
              className="absolute left-4 z-10 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors duration-200"
              onClick={(e) => {
                e.stopPropagation();
                goPrev(galleryImages);
              }}
              aria-label="Previous"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          {/* Image */}
          <div
            className="relative w-full max-w-4xl max-h-[85vh] mx-16 aspect-4/3"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[lightboxIndex]}
              alt={`${room.name} — photo ${lightboxIndex + 1}`}
              unoptimized
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Next button */}
          {galleryImages.length > 1 && (
            <button
              className="absolute right-4 z-10 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors duration-200"
              onClick={(e) => {
                e.stopPropagation();
                goNext(galleryImages);
              }}
              aria-label="Next"
            >
              <ChevronRight size={28} />
            </button>
          )}

          {/* Thumbnail strip */}
          {galleryImages.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(idx);
                  }}
                  className={`relative w-14 h-10 overflow-hidden border-2 transition-all duration-200 ${idx === lightboxIndex
                      ? "border-[#D3A938] opacity-100"
                      : "border-white/30 opacity-50 hover:opacity-80"
                    }`}
                >
                  <Image src={img} alt="" unoptimized fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}