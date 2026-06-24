"use client";

import Image from "next/image";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";

type BannerKey =
  | "our_story_page"
  | "rooms_page"
  | "facilities_page"
  | "gallery_page"
  | "contact_page"
  | "resturant_and_menu_page"
  | "booking_page"
  | "privacy_and_policy_page"
  | "terms_and_conditions_page";

interface PageHeroSectionProps {
  title: string;
  bannerKey?: BannerKey;
  align?: "left" | "center" | "right";
}
export default function PageHeroSection({
  title,
  bannerKey = "our_story_page",
  align = "left",
}: PageHeroSectionProps) {
  const { data: banner } = useBanners();

  const imageSrc = getImageUrl(banner?.[bannerKey] ?? null);

  const alignmentClasses = {
    left: "justify-start text-left",
    center: "justify-center text-center",
    right: "justify-end text-right",
  };

  return (
    <section className="relative w-full h-[45vh] min-h-[280px] md:h-[60vh] overflow-hidden">
      <div className="absolute inset-0 z-0">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={title}
            fill
            priority
            unoptimized
            className="object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-[#111625]" />
        )}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div
        className={`container relative z-10 h-full flex ${alignmentClasses[align]} items-end`}
      >
        <div className="pb-8 md:pb-30">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight uppercase leading-none"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
