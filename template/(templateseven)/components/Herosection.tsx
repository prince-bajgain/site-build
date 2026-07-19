"use client";

import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  const { header_and_hero, status } = useAppSelector(
    (state) => state.websiteContent
  );

  const heroTitle = header_and_hero?.title || "";
  const heroSubtitle = header_and_hero?.sub_title || "";
  const backgroundImage = header_and_hero?.background_image || "";
  const imageUrl = getImageUrl(backgroundImage);

  const fontStyle = {
    fontFamily: "Arial, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
  };


  return (
    <section 
      className="relative w-full min-h-screen bg-secondary/5 overflow-hidden pb-20 pt-36 lg:pt-52 lg:pb-28"
      style={fontStyle}
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 text-left" style={fontStyle}>
            <h1 
              className="text-4xl sm:text-5xl lg:text-[64px] max-w-2xl font-bold text-accent tracking-tight leading-[1.1]"
              style={fontStyle}
            >
              {heroTitle}
            </h1>
            
            <p 
              className="text-accent/60 text-base sm:text-lg leading-relaxed max-w-2xl"
              style={fontStyle}
            >
              {heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full" style={fontStyle}>
              <Link
                href="/hotelrooms"
                className="w-full sm:w-auto text-center px-8 py-3 lg:py-4 rounded-md text-white font-semibold shadow-md transition-all hover:opacity-95 text-sm bg-secondary"
                style={fontStyle}
              >
                Explore Rooms
              </Link>
              
              <Link
                href="/gallery"
                className="w-full sm:w-auto text-center px-8 py-3 lg:py-4 rounded-md border border-secondary text-secondary font-semibold shadow-sm transition-all text-sm hover:bg-secondary/5"
                style={fontStyle}
              >
                View Gallery
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative pr-2">
            <div className="relative w-full aspect-4/4 lg:aspect-4/3 max-w-xl mx-auto lg:ml-auto">
              <div 
                className="absolute inset-0 translate-x-2 translate-y-2 md:translate-x-3 md:translate-y-3 rounded-[16px] md:rounded-[24px] z-0 bg-secondary -mt-2 right-1" 
              />              
              <div className="relative z-10 w-full h-full rounded-[16px] md:rounded-[24px] overflow-hidden shadow-lg border border-background/50 bg-white">
                {backgroundImage ? (
                  <Image
                    src={imageUrl}
                    alt={heroTitle}
                    fill
                    className="object-cover"
                    priority
                    unoptimized
                  />
                ) : (
                  <div className="w-full h-full bg-accent/20" />
                )}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
