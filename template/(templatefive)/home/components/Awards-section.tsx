"use client";

import { LiaAwardSolid } from "react-icons/lia";

const awards = [
  { icon: LiaAwardSolid, label: "Forbes Five Star" },
  { icon: LiaAwardSolid, label: "Michelin Excellence" },
  { icon: LiaAwardSolid, label: "AAA Five Diamond" },
  { icon: LiaAwardSolid, label: "World Luxury Hotel" },
  { icon: LiaAwardSolid, label: "Condé Nast Traveler" },
  { icon: LiaAwardSolid, label: "Travel + Leisure" },
  { icon: LiaAwardSolid, label: "TripAdvisor Elite" },
  { icon: LiaAwardSolid, label: "Leading Hotels" },
];

export default function AwardsSection() {
  return (
    <section className="w-full bg-[#f9f9f7] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
            AWARDS
          </p>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Awards and Recognition
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8">
          {awards.map(({ icon: Icon, label }, i) => {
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
                <Icon className="w-12 h-12" strokeWidth={1.25} />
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
