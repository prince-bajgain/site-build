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
  const { data: banner, isLoading } = useBanners();

  const imageSrc = getImageUrl(banner?.[bannerKey] ?? null);

  const alignmentClasses = {
    left: "justify-start text-left",
    center: "justify-center text-center",
    right: "justify-end text-right",
  };

  const fontStyle = {
    fontFamily: "Arial, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
  };

  if (isLoading) {
    return (
      <section className="relative w-full h-[45vh] min-h-70 md:h-[60vh] overflow-hidden bg-slate-200 animate-pulse">
        <div
          className={`container relative z-10 h-full flex ${alignmentClasses[align]} items-end`}
        >
          <div className="pb-8 md:pb-30">
            <div className="h-12 bg-slate-300 rounded-md w-48 md:w-80" />
          </div>
        </div>
      </section>
    );
  }


  return (
    <section className="relative w-full h-[45vh] min-h-70 md:h-[60vh] overflow-hidden">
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
          <div className="w-full h-full bg-accent" />
        )}
        <div className="absolute inset-0 bg-accent/50" />
      </div>

      <div
        className={`container relative z-10 h-full flex ${alignmentClasses[align]} items-end`}
      >
        <div className="pb-8 md:pb-30">
          <h1
            className="text-[36px] sm:text-[40px] md:text-[48px] lg:text-[64px] font-bold text-white tracking-tight leading-none"
            style={fontStyle}
          >
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
