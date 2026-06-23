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
    <div className="bg-foreground flex flex-col group cursor-pointer overflow-hidden">
      {/* Image */}
      <div className="relative overflow-hidden aspect-video lg:aspect-auto h-100 lg:h-125">
        <Image
          src={facility.image}
          alt={facility.name}
          unoptimized
          fill
          className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      <div className="px-6 py-6">
        <h3
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-2xl md:text-4xl font-light text-background mb-3 leading-snug"
          dangerouslySetInnerHTML={{
            __html: facility?.name || "",
          }}>
          {/* {facility.name} */}
        </h3>
        <p className={` ${inter.className}text-[12px] md:text-[16px] text-background/80 leading-[1.85]`}
          dangerouslySetInnerHTML={{
            __html: facility?.description || "",
          }}>
          {/* {facility.description} */}
        </p>
      </div>
    </div>
  );
}

const Facility = () => {
  const { data: banner } = useBanners();
  const { facilities = [] } = useCommonFacilitiesPageData();

  return (
    <div className="bg-himalyan-2 min-h-screen ">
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

        <div className="absolute inset-0 bg-foreground/45" />

        <div className="absolute inset-0 flex items-center px-5 lg:px-10 pt-40">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-background/80 text-4xl md:text-7xl font-semibold tracking-wide"
          >
            Facilities
          </h1>
        </div>
      </section>

      {/* ─── Facilities Section ─── */}
      <main className="bg-background min-h-screen ">
        <div className="max-w-7xl mx-auto py-16">
          <div className="border border-background p-4 lg:p-5 bg-background">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
              {facilities && facilities.length > 0 ? (
                facilities.map((facility) => (
                  <FacilityCard key={facility.id} facility={facility} />
                ))
              ) : (
                <div className="col-span-full flex items-center justify-center py-20 min-h-56">
                  <div className="flex items-center justify-center py-20 min-h-56">
                    <p className="text-lg text-[#6F6357] font-light sm:text-lg"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      No facilities available
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Facility;
