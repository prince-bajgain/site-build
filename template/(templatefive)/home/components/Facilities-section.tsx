"use client";

import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";
import {
  Wifi,
  Waves,
  UtensilsCrossed,
  Dumbbell,
  Heart,
  Car,
  Wind,
  Coffee,
} from "lucide-react";



export default function FacilitiesSection() {

  const { facilities_home_page } = useAppSelector((state) => state.websiteContent);
  return (
    <section className="w-full bg-[#f9f9f7] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
            World Class
          </p>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Facilities
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8">
          {facilities_home_page && facilities_home_page.length > 0 ? (
            facilities_home_page?.slice(0, 8).map((faclities: any, index: number) => {
              const isLastCol = (index + 1) % 4 === 0;
              const isLastColMobile = (index + 1) % 2 === 0;

              return (
                <div
                  key={faclities?.id}
                  className={`
                  flex flex-col items-center justify-center gap-5 py-12 px-6
                  border-gray-200
                  ${!isLastColMobile ? "border-r-2" : ""}
                  ${!isLastCol ? "lg:border-r-2" : "lg:border-r-0"}
                  ${isLastColMobile ? "border-r-0" : ""}
                `}
                >
                  <Image
                    src={getImageUrl(faclities.image)}
                    alt={faclities.name}
                    width={80}
                    height={80}
                    unoptimized
                    className="text-primary mb-2"
                  />
                  <span className="text-[20px] text-gray-700 font-light tracking-wide text-center"
                    dangerouslySetInnerHTML={{
                      __html: faclities.name || "",
                    }}>
                    {/* {faclities.name} */}
                  </span>
                </div>
              )
            })
          ) : (
            <div className="col-span-full text-lg text-black text-center  font-light tracking-wide py-10">
              No Facilities Available
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
