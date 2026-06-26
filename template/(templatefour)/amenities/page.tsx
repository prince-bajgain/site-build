"use client";

import { useBanners } from "@/hooks/public/banner";
import { useFacilitiesPage } from "@/hooks/public/facilities";
import { useCommonFacilitiesPageData } from "@/hooks/public/useCommonFaclitiesPageData";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";
import { useEffect } from "react";
import ContactSection from "../landing/component/ContactSection";

const facilities = [
  {
    id: 1,
    name: "Spa & Wellness",
    description:
      "Our award-winning spa offers a sanctuary of calm with a 20m heated pool, vitality pool, sauna, steam room, and experience showers. Choose from over 50 treatments using products from La Prairie and Aromatherapy Associates.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900&q=80",
  },
  {
    id: 2,
    name: "Fitness Center",
    description: "State-of-the-art equipment with personal trainers available around the clock to help you meet your wellness goals.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
  },
  {
    id: 3,
    name: "Grand Ballroom",
    description: "Stunning venue for events, weddings, and galas accommodating up to 500 guests in timeless elegance.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
  },
  {
    id: 4,
    name: "Garden Courtyard",
    description: "A tranquil open-air retreat surrounded by lush botanical gardens — the perfect place to unwind.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  },
  {
    id: 5,
    name: "Rooftop Pool",
    description: "Infinity pool with panoramic city views, heated and open year-round for guests of all ages.",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
  },
  {
    id: 6,
    name: "Fine Dining",
    description: "Michelin-starred restaurant serving contemporary European cuisine crafted from the finest seasonal ingredients.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
  },
];

function FacilityCard({ facility }: { facility: (typeof facilities)[number] }) {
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
      <div className="absolute inset-0 bg-linear-to-t from-foreground/75 via-foreground/10 to-transparent transition-opacity duration-400 group-hover:opacity-0" />

      <div className="absolute inset-0 bg-linear-to-t from-foreground/90 via-foreground/50 to-foreground/10 opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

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

export default function FacilitiesPage() {
  const { data: banner } = useBanners();
  const { data: facilities = [] } = useFacilitiesPage();

  useEffect(() => {
    console.log("Facilities Data:", facilities);
  });
  return (
    <div className="bg-background">

      <section className="relative h-[360px] md:h-[420px] lg:h-[490px] overflow-hidden">
        <Image
          src={getImageUrl(banner?.facilities_page) || "/goa_baech.jpg"}
          alt="Facilities — Easy Stay Hotel"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-foreground/38 z-10" />
        <div className="absolute inset-0 z-20 flex items-center px-6 lg:px-16">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-background text-5xl md:text-6xl lg:text-7xl font-light"
          >
            Facilities
          </h1>
        </div>
      </section>

      {/* ─── Facilities Grid ─── */}
      <section className="px-6 lg:px-16 py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            style={{ gridAutoRows: "320px" }}
          >
            {
              facilities.length === 0 ? (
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
      <ContactSection />
    </div>
  );
}