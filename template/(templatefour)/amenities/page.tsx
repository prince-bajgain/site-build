"use client";

import { useBanners } from "@/hooks/public/banner";
import { useFacilitiesPage } from "@/hooks/public/facilities";
import { Facility } from "@/schema/public/facilities";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";



function FacilityCard({ facility }: { facility: Facility }) {
  return (
    <div className="relative overflow-hidden rounded-2xl group cursor-pointer h-full">
      {/* Background Image */}
      <Image
        src={facility.image}
        alt={facility.name || "facility image"}
        fill
        className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
        sizes="(max-width: 768px) 23vw, 33vw"
      />


      <div className="absolute inset-0 flex flex-col justify-end p-6 transition-opacity duration-300 group-hover:opacity-0">
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-background text-xl font-light tracking-wide"
          dangerouslySetInnerHTML={{
            __html: facility.name || "",
          }}>
          {/* {facility.name} */}
        </h3>
      </div>

      {/* Hover state — name + description */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-background text-xl font-light tracking-wide mb-3"
          dangerouslySetInnerHTML={{
            __html: facility.name || "",
          }}>
        </h3>
        <p className="text-background/85 text-sm leading-relaxed line-clamp-4"
          dangerouslySetInnerHTML={{
            __html: facility.description || "",
          }}>
          {/* {facility.description} */}
        </p>
      </div>
    </div>
  );
}

function FacilityCardSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-2xl h-full bg-black/5 animate-pulse">
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <div className="h-6 w-3/5 rounded bg-black/10" />
      </div>
    </div>
  );
}

export default function FacilitiesPage() {
  const { data: banner } = useBanners();
  const { data: facilities = [], isLoading } = useFacilitiesPage();

  return (
    <div className="bg-background">

      <section className="relative h-90 md:h-105 lg:h-122.5 overflow-hidden">
        <Image
          src={getImageUrl(banner?.facilities_page)}
          alt=""
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/38 z-10" />
        <div className="container absolute inset-0 z-20 flex items-center">
          <h1
            className="text-background text-5xl md:text-6xl lg:text-7xl font-light"
          >
            Facilities
          </h1>
        </div>
      </section>

      {/* ─── Facilities Grid ─── */}
      <section className="py-16 md:py-16">
        <div className="container mx-auto">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            style={{ gridAutoRows: "320px" }}
          >
            {
              isLoading ? (
                Array.from({ length: 6 }).map((_, index) => (
                  <FacilityCardSkeleton key={index} />
                ))
              ) : facilities.length === 0 ? (
                <div className="col-span-full flex items-center justify-center min-h-32">
                  <p
                    className="text-lg font-light text-black"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    No facilities available
                  </p>
                </div>
              ) : (
                facilities.map((facility) => (
                  <FacilityCard key={facility.id} facility={facility} />
                ))
              )}
          </div>
        </div>
      </section>
    </div>
  );
}