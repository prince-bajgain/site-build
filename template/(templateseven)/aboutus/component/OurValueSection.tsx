"use client";

import React from "react";
import { useCoreValues } from "@/hooks/public/about";

export default function OurValueSection() {
  const { data: coreValuesData = [], isLoading } = useCoreValues();

  const fontStyle = {
    fontFamily: "Arial, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
  };

  const hasValues = coreValuesData && coreValuesData.length > 0;

  return (
    <section className="w-full bg-white py-16" style={fontStyle}>
      <div className="container mx-auto">

        {/* Centered Heading */}
        <div className="flex flex-col text-center mb-14">
          <div className="flex flex-col">
            <span
              className="text-xs sm:text-sm font-bold tracking-widest text-secondary uppercase mb-3"
              style={fontStyle}
            >
              What we Believe
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-tight text-accent"
              style={fontStyle}
            >
              Our Core Values
            </h2>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-x-6 lg:gap-y-6 mx-auto items-stretch animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="relative bg-white rounded-xl p-8 border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-center min-h-[140px]"
              >
                <div className="absolute -top-3.5 -left-3.5 z-10 w-9 h-9 rounded-lg bg-slate-200" />
                <div className="h-5 bg-slate-200 rounded w-1/3 mb-3" />
                <div className="space-y-2">
                  <div className="h-4 bg-slate-100 rounded w-5/6" />
                  <div className="h-4 bg-slate-100 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : !hasValues ? (
          <div className="text-center py-12 text-slate-400 text-sm uppercase tracking-widest" style={fontStyle}>
            No core values available yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-x-6 lg:gap-y-6 mx-auto items-stretch">
            {coreValuesData.map((value: any, idx: number) => (
              <div
                key={value.id ? `core-value-${value.id}` : `core-value-${idx}`}
                className="relative bg-white rounded-xl p-8 border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-center min-h-[140px]"
                style={fontStyle}
              >
                {/* Floating Index Badge */}
                <div className="absolute -top-3.5 -left-3.5 z-10 w-9 h-9 rounded-lg bg-secondary text-white font-bold flex items-center justify-center text-sm shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
                  {idx + 1}
                </div>

                <h3 className="text-xl font-semibold text-slate-800 mb-3" style={fontStyle}>
                  {value.name}
                </h3>
                <div
                  className="text-sm sm:text-base text-slate-500 font-light leading-relaxed [&_p]:mb-3 last:[&_p]:mb-0"
                  style={fontStyle}
                  dangerouslySetInnerHTML={{
                    __html: value.description || "",
                  }}
                />
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
