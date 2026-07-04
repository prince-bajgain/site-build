"use client";

import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

export const AboutSection = () => {
  const { about_us } = useAppSelector((state) => state.websiteContent);

  return (
    <section className="bg-background py-16 md:py-20 lg:py-24 px-6 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid grid-cols-1 gap-10 lg:mb-16 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col justify-start">
            <p
              className="mb-4 text-xs font-semibold font-georgia uppercase tracking-[0.2em] text-primary font-georgia">
              {about_us?.banner_title}
            </p>
            <h2
              // style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-[42px] md:text-[52px] font-light leading-[1.1] text-foreground font-gill-sans "
            >
              Our Story
            </h2>
          </div>

          {/* Right — Body Text */}
          <div className="flex flex-col justify-center space-y-6 text-[15px] leading-normal text-foreground"
            dangerouslySetInnerHTML={{
              __html: about_us?.title1 || "",
            }}>
            {/* {about_us?.title1} */}
          </div>
        </div>

        {/* Full-width Image */}
        <div className="relative w-full h-65 md:h-90 lg:h-115 overflow-hidden rounded-xl">
          <Image
            src={getImageUrl(about_us?.section_img ?? "")}
            alt="Easy Stay Hotel — interior"
            fill
            priority
            className="object-cover object-center"
          />
        </div>

      </div>
    </section>
  );
};