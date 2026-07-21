"use client";

import HotelFacilitiesSectionSkeleton from "@/components/template-five/skeleton/HotelFacilities";
import { useCommonFacilitiesPageData } from "@/hooks/public/useCommonFaclitiesPageData";
import Image from "next/image";

type Facility = {
  number: string;
  title: string;
  description: string;
  image: string;
};

export default function  HotelFacilitiesSection() {
  const { facilities: apiFacilities = [], status } =
    useCommonFacilitiesPageData();

    if (status === "loading") {
      return <HotelFacilitiesSectionSkeleton />
    }

  const facilities: Facility[] = apiFacilities.map(
    (item, index) => ({
      number: String(index + 1).padStart(2, "0"),
      title: item.name,
      description: item.description,
      image: item.image,
    })
  );

  return (
    <section className="w-full px-6 py-12 lg:py-16">
      <div className="mx-auto container ">
        <div className="flex flex-col divide-y divide-accent/30">

          {facilities && facilities.length > 0 ? (
            facilities.map((facility, index) => (
              <div
                key={facility.number}
                className={`grid grid-cols-1 gap-8 py-12 first:pt-0 last:pb-0 sm:grid-cols-2 sm:gap-12 items-center ${index % 2 === 0 ? "sm:pl-20" : ""
                  }`}
              >
                <div className="relative aspect-4/3 w-full overflow-hidden">
                  <Image
                    src={facility.image}
                    fill
                    unoptimized
                    alt={facility.title}
                    className="object-cover grayscale cursor-pointer transition-all duration-500 hover:grayscale-0"
                  />
                </div>

                <div className="flex flex-col justify-center gap-3">
                  <span
                    className="text-3xl italic text-accent/60"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {facility.number}
                  </span>

                  <h3
                    className="text-2xl lg:text-3xl font-medium text-accent"
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      letterSpacing: "-0.01em",
                    }}
                    dangerouslySetInnerHTML={{
                      __html: facility.title || "",
                    }}
                  >
                    {/* {facility.title} */}
                  </h3>

                  <p
                    className="text-sm lg:text-base font-light leading-relaxed text-accent/60"
                    style={{ fontFamily: "var(--font-manrope)" }}
                    dangerouslySetInnerHTML={{
                      __html: facility.description || "",
                    }}
                  >
                    {/* {facility.description} */}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="flex items-center justify-center py-20">
              <p className="text-lg text-accent/60 font-light"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                No facilities available.
              </p>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}