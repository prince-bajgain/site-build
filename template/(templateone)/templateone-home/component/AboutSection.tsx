"use client"

import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";

const AboutSection = () => {

  const { about_us } = useAppSelector((state) => state.websiteContent);

  return (
    <section className="bg-accent py-16 md:py-20">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
          <div className="flex-1">
            <p className="text-sm font-bold tracking-widest uppercase text-secondary">
              {about_us?.banner_title}
            </p>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-4xl md:text-5xl font-light text-foregrounnd leading-tight"
            >
              Our Story
            </h2>
            <span className="block w-16 h-0.5 bg-secondary mb-4" />
            <p className="text-slate-600 leading-[1.9] text-sm md:text-[16px] text-justify"
              dangerouslySetInnerHTML={{
                __html: about_us?.title1 || "",
              }}>
            </p>
          </div>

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