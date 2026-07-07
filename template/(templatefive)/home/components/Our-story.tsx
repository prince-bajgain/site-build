"use client";

import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

export default function OurStorySection() {
  const { about_us } = useAppSelector((state) => state.websiteContent);

  return (
    <section className="w-full container mx-auto px-4 py-12 sm:py-20 lg:py-20">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-10">
        <p className="text-base tracking-[0.25em] uppercase text-accent/50 font-medium mb-3">
          {about_us?.banner_title}
        </p>
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-light text-accent tracking-tight"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          Our Story
        </h2>
      </div>

      {/* Image */}
      <div className="relative w-full h-85 sm:h-105 lg:h-130 mb-10 overflow-hidden">
        <Image
          src={getImageUrl(about_us?.section_img ?? "")}
          fill
          unoptimized
          alt={about_us?.title1 || ""}
          className="object-cover grayscale"
        />
        <div className="absolute inset-0 bg-primary/20" />
      </div>

      {/* Body text */}
      <div className="flex flex-col gap-5">
        <p className="text-sm sm:text-base text-accent/50 leading-relaxed text-center"
          dangerouslySetInnerHTML={{
            __html: about_us?.title2 || "",
          }}>
          {/* {about_us?.title2} */}
        </p>
      </div>
    </section>
  );
}
