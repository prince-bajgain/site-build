"use client";

import Image from "next/image";
import { useCommonFacilitiesPageData } from "@/hooks/public/useCommonFaclitiesPageData";
import { getImageUrl } from "@/utils/getImageUrl";
import PageHeroSection from "../components/PageHeroSection";

export default function FacilitiesPage() {
  const { facilities = [], status } = useCommonFacilitiesPageData();
  const isLoading = status === "loading";

  return (
    <>
      <PageHeroSection title="Facilities" bannerKey="facilities_page" />

      <main className="bg-white min-h-screen">
        <div className="container py-10 lg:py-14">

          {isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="w-full aspect-[4/3] bg-zinc-200 mb-4" />
                  <div className="h-5 bg-zinc-200 rounded w-1/2 mb-3" />
                  <div className="h-3 bg-zinc-100 rounded w-full mb-2" />
                  <div className="h-3 bg-zinc-100 rounded w-4/5" />
                </div>
              ))}
            </div>
          )}

          {!isLoading && facilities.length === 0 && (
            <div className="py-24 text-center text-accent/20 text-sm tracking-widest uppercase">
              No facilities available
            </div>
          )}

          {!isLoading && facilities.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
              {facilities.map((item: any, index: number) => (
                <div key={item.id ?? index} className="group flex flex-col">
                  <div className="relative w-full aspect-[4/3] overflow-hidden mb-4">
                    <Image
                      src={getImageUrl(item.image)}
                      alt={item.name}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <h3
                    className="text-base sm:text-lg font-bold tracking-wide uppercase text-secondary mb-2"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {item.name}
                  </h3>

                  {item.description && (
                    <p
                      className="text-sm text-accent/50 leading-relaxed"
                      style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

        </div>
      </main>
    </>
  );
}
