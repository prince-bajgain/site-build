"use client";

import Image from "next/image";


const facilities = [
  {
    id: 1,
    title: "Spa & Wellness",
    description:
      "Our award-winning spa offers a sanctuary of calm with a 20m heated pool, vitality pool, sauna, steam room, and experience showers. Choose from over 50 treatments using products from La Prairie and Aromatherapy Associates.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900&q=80",
    featured: true,
  },
  {
    id: 2,
    title: "Fitness Center",
    description: "State-of-the-art equipment with personal trainers available.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    featured: false,
  },
  {
    id: 3,
    title: "Grand Ballroom",
    description: "Stunning venue for events, weddings, and galas up to 500 guests.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
    featured: false,
  },
  {
    id: 4,
    title: "Garden Courtyard",
    description: "A tranquil open-air retreat surrounded by lush botanical gardens.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    featured: false,
  },
  {
    id: 5,
    title: "Rooftop Pool",
    description: "Infinity pool with panoramic city views, open year-round.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    featured: false,
  },
  {
    id: 6,
    title: "Fine Dining",
    description: "Michelin-starred restaurant serving contemporary European cuisine.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    featured: false,
  },
];

function FacilityCard({
  facility,
}: {
  facility: (typeof facilities)[number];
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg group cursor-pointer ${
        facility.featured ? "row-span-1" : ""
      }`}
    >
      {/* Background Image */}
      <Image
        src={facility.image}
        alt={facility.title}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 33vw"
      />

      {/* Gradient overlay — always visible at bottom */}
      <div
        className={`absolute inset-0 ${
          facility.featured
            ? "bg-linear-to-t from-black/80 via-black/30 to-transparent"
            : "bg-linear-to-t from-black/70 via-black/10 to-transparent"
        }`}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
        {facility.featured && (
          <p className="text-white/80 text-[0.78rem] leading-relaxed mb-3 line-clamp-4">
            {facility.description}
          </p>
        )}
        <h3 className="text-white font-gill-sans font-semibold text-base md:text-lg tracking-wide">
          {facility.title}
        </h3>
      </div>
    </div>
  );
}

export default function FacilitiesPage() {
  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-[340px] md:h-[400px] lg:h-[440px] overflow-hidden">
        <Image
          src="/public/about-banner.png"
          alt="Facilities — Easy Stay Hotel"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/35 z-10" />
        <div className="absolute inset-0 z-20 flex items-start justify-center flex-col px-6 lg:px-16">
          <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold font-gill-sans">
            Facilities
          </h1>
        </div>
      </section>

      {/* ─── Facilities Grid ─── */}
      <section className="bg-[#FAF3EC] mx-auto px-6 lg:px-16 py-16 md:py-20">
        <div className="max-w-[1200px] ">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[340px]">
            {facilities.map((facility) => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
