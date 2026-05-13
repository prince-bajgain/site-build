"use client";

import Image from "next/image";

const facilities = [
  {
    id: 1,
    title: "SPA & WELLNESS",
    description:
      "Our award-winning spa offers a sanctuary of calm with a 20m heated pool, vitality pool, sauna, steam room, and experience showers. Choose from over 50 treatments using products from La Prairie and Aromatherapy Associates.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900&q=80",
  },
  {
    id: 2,
    title: "LUXURY POOL",
    description:
      "Enjoy our premium heated pool with relaxing lounge areas and breathtaking ambiance for a memorable experience.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900&q=80",
  },
  {
    id: 3,
    title: "FITNESS CENTER",
    description:
      "State-of-the-art equipment with personal trainers available around the clock to help you achieve your wellness goals during your stay.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=80",
  },
  {
    id: 4,
    title: "GRAND BALLROOM",
    description:
      "Stunning venue for events, weddings, and galas accommodating up to 500 guests in timeless elegance and sophistication.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900&q=80",
  },
  {
    id: 5,
    title: "ROOFTOP POOL",
    description:
      "Infinity pool with panoramic city views, heated and open year-round for the exclusive use of hotel guests.",
    image:
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=900&q=80",
  },
  {
    id: 6,
    title: "FINE DINING",
    description:
      "Michelin-starred restaurant serving contemporary European cuisine crafted from the finest seasonal ingredients sourced locally.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80",
  },
];

function FacilityCard({
  facility,
}: {
  facility: (typeof facilities)[number];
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
          alt={facility.title}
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
        >
          {facility.title}
        </h3>

        <p
          className="text-sm text-neutral-9 leading-[1.85]"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {facility.description}
        </p>
      </div>
    </div>
  );
}

export default function AmenitiesPage() {
  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-[430px] md:h-[430px] lg:h-[540px] overflow-hidden">
        {/* Background Image */}
        <Image
          src="/public/hotel-image.jpg"
          alt="Amenities - Hotel Darbar"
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
      <main className="bg-white min-h-screen py-16">
        <div className="max-w-7xl mx-auto ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {facilities.map((facility) => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}