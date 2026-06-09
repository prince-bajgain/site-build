"use client";

import { useCommonFacilitiesPageData } from "@/hooks/public/useCommonFaclitiesPageData";
import Image from "next/image";




function FacilityCard({
  facility,
}: {
  facility: {
    id: number;
    name: string;
    description: string;
    image: string;
  };
}) {
  return (
    <div className="relative overflow-hidden rounded-sm group cursor-pointer h-full">
      {/* Background Image */}
      <Image
        src={facility.image}
        alt={facility.name}
        fill
        className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
        sizes="(max-width: 768px) 23vw, 33vw"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent transition-opacity duration-400 group-hover:opacity-0" />

      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/10 opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

      <div className="absolute inset-0 flex flex-col justify-end p-6 transition-opacity duration-300 group-hover:opacity-0">
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-white text-xl font-light tracking-wide"
        >
          {facility.name}
        </h3>
      </div>

      {/* Hover state — title + description */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-white text-xl font-light tracking-wide mb-3"
        >
          {facility.name}
        </h3>
        <p className="text-white/85 text-sm leading-relaxed line-clamp-4">
          {facility.description}
        </p>
      </div>
    </div>
  );
}

export default function FacilitiesPage() {
  const { facilities = [] } = useCommonFacilitiesPageData();

  return (
    <div className="bg-[#FBF0E7]">

      <section className="relative h-90 md:h-105 lg:h-122.5 overflow-hidden">
        <Image
          src="/goa_baech.jpg"
          alt="Facilities — Easy Stay Hotel"
          fill
          unoptimized
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/38 z-10" />
        <div className="absolute inset-0 z-20 flex items-center px-6 lg:px-16">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-white text-5xl md:text-6xl lg:text-7xl font-light"
          >
            Facilities
          </h1>
        </div>
      </section>

      {/* ─── Facilities Grid ─── */}
      <section className="px-6 lg:px-16 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            style={{ gridAutoRows: "320px" }}
          >
            {facilities.length > 0 ? (
              facilities.map((facility) => (
                <FacilityCard key={facility.id} facility={facility} />
              ))
            ) : (
              <div className="col-span-full flex items-center justify-center py-20 min-h-56">
                <div className="flex items-center justify-center py-20 min-h-56">
                  <p
                    className="text-lg text-[#6F6357] font-light sm:text-lg"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    No facilities available
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}