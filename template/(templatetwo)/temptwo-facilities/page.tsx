"use client";

import Image from "next/image";
import { Inter } from "next/font/google";
import { useCommonFacilitiesPageData } from "@/hooks/public/useCommonFaclitiesPageData";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import ContactSection from "../temptwo-home/component/ContactSection";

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
    <div className="bg-accent p-6 flex flex-col group cursor-pointer border-r border-b border-primary/20 transition-all duration-300">
      {/* Image */}
      <div className="relative overflow-hidden aspect-video lg:aspect-auto h-100 lg:h-125">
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
          className="text-2xl md:text-3xl font-light text-primary mb-3 leading-snug"
          dangerouslySetInnerHTML={{
            __html: facility?.name || "",
          }}>
          {/* {facility.name} */}
        </h3>
        <p className={`${inter.className} text-[14px] text-primary/70 leading-[1.85]`}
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
    <div className="bg-accent">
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

        <div className="absolute inset-0 flex items-center px-5 lg:px-10 pt-40">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-accent text-4xl md:text-7xl font-semibold tracking-wide"
          >
            Facilities
          </h1>
        </div>
      </section>

      {/* ─── Facilities Section ─── */}
      <main className="bg-accent">
        <div className="max-w-7xl mx-auto py-16 px-5 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-primary/20 bg-accent">
            {facilities && facilities.length > 0 ? (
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
      </main>
       <ContactSection />
    </div>
  );
};

export default Facility;
