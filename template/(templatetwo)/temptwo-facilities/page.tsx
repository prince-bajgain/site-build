"use client";

import Image from "next/image";
import { Inter } from "next/font/google";
import { useCommonFacilitiesPageData } from "@/hooks/public/useCommonFaclitiesPageData";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";

const inter = Inter({ subsets: ["latin"] });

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
    <div className="p-6 flex flex-col group cursor-pointer border border-secondary/20 transition-all duration-300">
      {/* Image */}
      <div className="relative overflow-hidden aspect-video lg:aspect-auto h-100 lg:h-125 mb-3">
        <Image
          src={getImageUrl(facility.image)}
          alt={facility.name}
          unoptimized
          fill
          className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      <div className="flex-1 flex flex-col">
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-2xl md:text-3xl font-light text-accent leading-snug"
          dangerouslySetInnerHTML={{
            __html: facility?.name || "",
          }}>
          {/* {facility.name} */}
        </h3>
        <p className={`${inter.className} text-[14px] text-accent/70 leading-[1.85]`}
          dangerouslySetInnerHTML={{
            __html: facility?.description || "",
          }}>
          {/* {facility.description} */}
        </p>
      </div>
    </div>
  );
}

function FacilityCardSkeleton() {
  return (
    <div className="p-6 flex flex-col border border-secondary/20 animate-pulse">
      {/* Image */}
      <div className="relative overflow-hidden aspect-video lg:aspect-auto h-100 lg:h-125 mb-3 bg-accent/10" />

      <div className="flex-1 flex flex-col gap-3">
        <div className="h-8 w-2/3 rounded bg-accent/10" />
        <div className="flex flex-col gap-2">
          <div className="h-3 w-full rounded bg-accent/10" />
          <div className="h-3 w-full rounded bg-accent/10" />
          <div className="h-3 w-4/5 rounded bg-accent/10" />
        </div>
      </div>
    </div>
  );
}

const Facility = () => {
  const { data: banner } = useBanners();
  const { facilities = [], status } = useCommonFacilitiesPageData();

  return (
    <>
      {/* ─── Hero Banner ─── */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src={getImageUrl(banner?.facilities_page) || "/placeholder.jpg"}
          alt="Facilities"
          fill
          unoptimized
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-primary/20" />

        <div className="container absolute inset-0 flex items-center pt-40">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-white text-4xl md:text-7xl font-semibold tracking-wide"
          >
            Facilities
          </h1>
        </div>
      </section>

      {/* ─── Facilities Section ─── */}
        <div className="container mx-auto py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-primary/20">
            {status === 'loading' ? (
              Array.from({ length: 4 }).map((_, index) => (
                <FacilityCardSkeleton key={index} />
              ))
            ) : facilities && facilities.length > 0 ? (
              facilities.map((facility) => (
                <FacilityCard key={facility.id} facility={facility} />
              ))
            ) : (
              <div className="col-span-full flex items-center justify-center min-h-32 bg-accent border-r border-b border-primary/20 py-20">
                  <p className="text-lg text-primary/60 font-light sm:text-lg"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    No facilities available
                  </p>
              </div>
            )}
          </div>
        </div>
    </>
  );
};

export default Facility;