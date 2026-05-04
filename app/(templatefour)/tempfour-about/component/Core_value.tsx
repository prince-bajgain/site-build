"use client";

import Image from "next/image";

const coreValues = [
  {
    title: "Passion",
    description:
      "Every detail is perfected with passion, from the thread count of our linens to the arrangement of fresh flowers in every room.",
  },
  {
    title: "Integrity",
    description:
      "We honor the art of classic hospitality with unwavering integrity, earning the trust of our guests.",
  },
  {
    title: "Excellence",
    description:
      "Our pursuit of excellence is relentless — we don't settle until every guest's experience surpasses their expectations.",
  },
];


export default function WhatWeBelievePage() {
  return (
<section className="bg-neutral-1 mx-auto px-6 lg:px-16 py-16 md:py-20">
        <div className="max-w-[1200px] ">

        <div className="flex flex-col items-center mb-10">
          <p className="text-[13px] tracking-[0.25em] text-[#D4680A] uppercase mb-6 font-gill-sans">
            What We Believe
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-neutral-11 mb-3 font-gill-sans">
            Our Core Values
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {coreValues.map((value) => (
            <div
              key={value.title}
              className="flex gap-4 bg-white/60 rounded-none px-7 py-6 border-l border-[#D4680A]"
            >
              <div>
                <h3 className="font-playfair text-lg font-semibold text-neutral-11 mb-2 font-gill-sans">
                  {value.title}
                </h3>
                <p className="text-sm text-neutral-11 leading-relaxed font-gill-sans">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

  );
}