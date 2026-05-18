"use client";

import Image from "next/image";

type Facility = {
  number: string;
  title: string;
  description: string;
  image: string;
};

type FacilitiesSectionProps = {
  facilities?: Facility[];
};

const defaultFacilities: Facility[] = [
  {
    number: "01",
    title: "Spa & Wellness",
    description:
      "Our award-winning spa offers a sanctuary of calm with a 20m heated pool, vitality pool, sauna, steam room, and experience showers. Choose from over 50 treatments using products from La Prairie and Aromatherapy Associates.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80",
  },
  {
    number: "02",
    title: "Fitness Center",
    description:
      "Our award-winning spa offers a sanctuary of calm with a 20m heated pool, vitality pool, sauna, steam room, and experience showers. Choose from over 50 treatments using products from La Prairie and Aromatherapy Associates.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80",
  },
  {
    number: "03",
    title: "Grand Ballroom",
    description:
      "Our award-winning spa offers a sanctuary of calm with a 20m heated pool, vitality pool, sauna, steam room, and experience showers. Choose from over 50 treatments using products from La Prairie and Aromatherapy Associates.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&auto=format&fit=crop&q=80",
  },
];

export default function HotelFacilitiesSection({
  facilities = defaultFacilities,
}: FacilitiesSectionProps) {
  return (
    <section className="w-full bg-white px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col divide-y divide-[#e8e5e0]">
          {facilities.map((facility, index) => (
            <div
              key={facility.number}
              className={`grid grid-cols-1 gap-8 py-12 first:pt-0 last:pb-0 sm:grid-cols-2 sm:gap-12 items-center ${
                index % 2 === 0 ? "sm:pl-20" : ""
              }`}
            >
              <div className="relative aspect-4/3 w-full overflow-hidden">
                <Image
                  src={facility.image}
                  fill
                  alt={facility.title}
                  className="object-cover grayscale transition-all duration-500 hover:grayscale-0"
                />
              </div>

              <div className="flex flex-col justify-center gap-3">
                <span
                  className="text-3xl italic text-[#aaa]"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {facility.number}
                </span>

                <h3
                  className="text-2xl lg:text-3xl font-medium text-[#1a1a1a]"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {facility.title}
                </h3>

                <p
                  className="text-sm lg:text-base font-light leading-relaxed text-[#888]"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {facility.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
