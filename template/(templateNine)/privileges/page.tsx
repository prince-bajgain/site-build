"use client";

import { useBanners } from "@/hooks/public/banner";
import { useCommonFacilitiesPageData } from "@/hooks/public/useCommonFaclitiesPageData";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";
import ContactSection from "../landing/component/ContactSection";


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
    <div className="flex flex-col border border-neutral-100 overflow-hidden">
      {/* Image */}
      <div
        className="relative w-full overflow-hidden cursor-pointer"
        style={{ height: "300px" }}
      >
        <Image
          src={facility.image}
          alt={facility.name}
          fill
          className="object-cover object-center transition-transform duration-700 ease-in-out hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Content */}
      <div className="p-6 bg-neutral-1 flex flex-col gap-3">
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-lg font-semibold tracking-widest text-neutral-11"
          dangerouslySetInnerHTML={{
            __html: facility.name || "",
          }}>
          {/* {facility.name} */}
        </h3>

        <p
          className="text-sm text-neutral-9 leading-[1.85]"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          dangerouslySetInnerHTML={{
            __html: facility.description || "",
          }}>
          {/* {facility.description} */}
        </p>
      </div>
    </div>
  );
}

export default function AmenitiesPage() {
  const { data: banner } = useBanners();
  const { facilities = [] } = useCommonFacilitiesPageData();

  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-107.5 md:h-107.5 lg:h-135 overflow-hidden">
        {/* Background Image */}
        <Image
          src={getImageUrl(banner?.facilities_page) || "/public/hotel-image.jpg"}
          alt="Amenities - Hotel Darbar"
          unoptimized
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/35 z-10" />

        {/* Heading */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 lg:px-16">
          <h1
            className="text-4xl font-bold text-neutral-1 md:text-5xl lg:text-7xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Amenities
          </h1>
        </div>
      </section>

      {/* ─── Facilities Grid ─── */}
      <main className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {facilities.length > 0 ? (
              facilities.map((facility) => (
                <FacilityCard key={facility.id} facility={facility} />
              ))
            ) : (
              <div
                className="col-span-full text-center text-neutral-500 py-10"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                No facilities available.
              </div>
            )}
          </div>
        </div>
      </main>
      <ContactSection/>
    </div>
  );
}