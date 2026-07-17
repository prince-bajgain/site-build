"use client"
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

export default function HeroSection({ title }: { title?: string }) {
  const {data: banner} = useBanners();
  return (
    <section className="relative w-full h-85 sm:h-105 lg:h-163 mb-10 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={getImageUrl(title === "Rooms & Suites" ? banner?.rooms_page : title === "Facilities" ? banner?.facilities_page : title === "Gallery" ? banner?.gallery_page : title === "Restaurant & Menu" ? banner?.resturant_and_menu_page : title === "About Us" ? banner?.our_story_page : "/placeholder.jpg") || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1800&auto=format&fit=crop&q=80"}
          fill
          alt="Maison Sereno luxury interior"
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-accent/20" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-5">
        <h1
          className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-white tracking-tight leading-none mb-5"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          {title || "Welcome to Maison Sereno"}
        </h1>
      </div>

      <div className="absolute bottom-16 left-0 right-0 z-20 px-4 sm:px-8 lg:px-12"></div>
    </section>
  );
}
