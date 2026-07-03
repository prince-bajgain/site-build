"use client";

import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";

const AboutSection = () => {
  const { about_us } = useAppSelector((state) => state.websiteContent);

  return (
    <section className="bg-background py-16 md:py-20">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
          <div className="flex-1 lg:max-w-[45%]">
            <p className="text-sm font-bold tracking-widest uppercase text-secondary">
              {about_us?.banner_title}
            </p>

            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-4xl md:text-5xl font-light text-foreground leading-tight"
            >
              Our Story
            </h2>
            <span className="block w-16 h-0.5 bg-secondary mb-4" />
            <div
              className="text-foreground leading-[1.85] text-[15px] md:text-base text-justify"
              dangerouslySetInnerHTML={{
                __html: about_us?.title1 || "",
              }}
            />
          </div>
          <div className="shrink-0 w-full lg:w-auto lg:flex-1">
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