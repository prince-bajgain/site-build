"use client";

import { useCoreValues } from "@/hooks/public/about";

function CoreValuesEmptyState() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-10">
      {/* Skeleton shimmer cards */}
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="flex gap-0 border-l-2 border-foreground/20 pl-7 py-2 animate-pulse"
          style={{ animationDelay: `${i * 120}ms` }}
        >
          <div className="w-full">
            <div className="h-5.5 bg-background rounded-sm mb-3 w-2/5" />
            <div className="space-y-2">
              <div className="h-3.25 bg-background rounded-sm w-full" />
              <div className="h-3.25 bg-background rounded-sm w-11/12" />
              <div className="h-3.25 bg-background rounded-sm w-4/5" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function CoreValuesNoContent() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      {/* Decorative rule */}
      <div className="flex items-center gap-4 mb-10">
        <span className="block w-12 h-px bg-foreground/30" />
        <span className="block w-1.5 h-1.5 rounded-full bg-foreground/40" />
        <span className="block w-12 h-px bg-foreground/30" />
      </div>

      <p
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        className="text-[32px] font-light text-foreground/40 leading-snug mb-4"
      >
        No Core Values Found
      </p>

      <div className="flex items-center gap-4 mt-10">
        <span className="block w-12 h-px bg-foreground/30" />
        <span className="block w-1.5 h-1.5 rounded-full bg-foreground/40" />
        <span className="block w-12 h-px bg-foreground/30" />
      </div>
    </div>
  );
}

export default function CoreValuesSection() {
  const { data: coreValues = [], isLoading } = useCoreValues();

  return (
    <section className="bg-background min-h-screen px-6 lg:px-16 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-foreground mb-5">
            What We Believe
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-[42px] lg:text-[54px] font-light text-foreground leading-tight"
          >
            Our Core Values
          </h2>
        </div>

        {/* Values Grid — loading / empty / populated */}
        {isLoading ? (
          <CoreValuesEmptyState />
        ) : coreValues.length === 0 ? (
          <CoreValuesNoContent />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-10">
            {coreValues.map((value) => (
              <div
                key={value.id}
                className="flex gap-0 border-l-2 border-foreground pl-7 py-2"
              >
                <div>
                  <h3
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-[22px] font-light text-foreground mb-3 leading-snug"
                    dangerouslySetInnerHTML={{
                      __html: value.name || "",
                    }}>
                    {/* {value.name} */}
                  </h3>
                  <p className="text-[14px] leading-[1.85] text-foreground/25 max-w-120"
                    dangerouslySetInnerHTML={{
                      __html: value.description || "",
                    }}>
                    {/* {value.description} */}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}