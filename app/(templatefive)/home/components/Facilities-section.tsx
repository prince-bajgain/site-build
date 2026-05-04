"use client";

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

const facilities = [
  { icon: Wifi, label: "Free WiFi" },
  { icon: Waves, label: "Swimming Pool" },
  { icon: UtensilsCrossed, label: "Restaurant" },
  { icon: Dumbbell, label: "GYM/Fitness Center" },
  { icon: Heart, label: "SPA" },
  { icon: Car, label: "Valet Parking" },
  { icon: Wind, label: "Air Conditioning" },
  { icon: Coffee, label: "Breakfast Included" },
];

export default function FacilitiesSection() {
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
          {facilities.map(({ icon: Icon, label }, i) => {
            const isLastCol = (i + 1) % 4 === 0;
            const isLastColMobile = (i + 1) % 2 === 0;

            return (
              <div
                key={label}
                className={`
                  flex flex-col items-center justify-center gap-5 py-12 px-6
                  border-gray-200
                  ${!isLastColMobile ? "border-r-2" : ""}
                  ${!isLastCol ? "lg:border-r-2" : "lg:border-r-0"}
                  ${isLastColMobile ? "border-r-0" : ""}
                `}
              >
                <Icon className="w-8 h-8 font-extrabold" strokeWidth={1.25} />
                <span className="text-base text-gray-700 font-light tracking-wide text-center">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
