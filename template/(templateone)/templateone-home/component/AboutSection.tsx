"use client"

import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";

const AboutSection = () => {

  const { about_us } = useAppSelector((state) => state.websiteContent);

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-1 lg:px-2">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">

          {/* ─── Text Section ─── */}
          <div className="flex-1">
            {/* Label */}
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-2">
              {about_us?.banner_title}
            </p>

            {/* Heading + underline */}
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-4xl md:text-5xl font-light text-foregrounnd mb-3 leading-tight"
            >
              Our Story
            </h2>
            <span className="block w-16 h-0.5 bg-primary mb-8" />

            {/* Body */}
            <p className="text-foreground leading-[1.9] text-sm md:text-[15px]"
              dangerouslySetInnerHTML={{
                __html: about_us?.title1 || "",
              }}>
            </p>
            {/* <p className="text-foreground leading-[1.9] text-sm md:text-[15px] mt-5">
              {about_us?.title1}
            </p> */}
          </div>

          {/* ─── Image Section ─── */}
          <div className="shrink-0 w-full md:w-auto">
            <div className="relative w-full md:w-140 h-75 md:h-95 lg:h-100 overflow-hidden">
              <Image
                src={getImageUrl(about_us?.section_img ?? "")}
                alt={about_us?.title1 || ""}
                fill
                unoptimized
                className="object-cover object-center"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;