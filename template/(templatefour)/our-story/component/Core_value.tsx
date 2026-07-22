"use client";

import { useCoreValues } from "@/hooks/public/about";

function CoreValueCardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <div
      className="flex flex-col items-start text-left border-l-2 border-secondary/20 pl-5 lg:pl-7 py-2 animate-pulse"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="max-w-md w-full">
        <div className="h-6 w-2/5 rounded-sm bg-accent/10 mb-3" />
        <div className="space-y-2 max-w-120">
          <div className="h-3.5 w-full rounded-sm bg-accent/10" />
          <div className="h-3.5 w-11/12 rounded-sm bg-accent/10" />
          <div className="h-3.5 w-4/5 rounded-sm bg-accent/10" />
        </div>
      </div>
    </div>
  );
}

function CoreValuesEmptyState() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 lg:px-6 lg:px-8 gap-y-10">
      {Array.from({ length: 4 }).map((_, i) => (
        <CoreValueCardSkeleton key={i} delay={i * 120} />
      ))}
    </div>
  );
}

function CoreValuesNoContent() {
  return (
    <div className="col-span-full flex items-center justify-center min-h-32">
      <p
        className="text-lg font-light text-black"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        No Core Values available
      </p>
    </div>
  );
}

export default function CoreValuesSection() {
  const { data: coreValues = [], isLoading } = useCoreValues();

  return (
    <section className="bg-background ">
      <div className="container mx-auto py-20 lg:py-24">

        {/* Header */}
        <div className="flex flex-col items-start lg:items-center mb-16 text-left lg:text-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-secondary  mb-5">
            What We Believe
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-[32px] sm:text-[42px] lg:text-[54px] font-light text-accent leading-tight"
          >
            Our Core Values
          </h2>
        </div>

        {isLoading ? (
          <CoreValuesEmptyState />
        ) : coreValues.length === 0 ? (
          <CoreValuesNoContent />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:px-6 lg:px-8 gap-y-10">
            {coreValues.map((value) => (
              <div
                key={value.id}
                className="flex flex-col items-start text-left border-l-2 border-secondary pl-5 lg:pl-7 py-2"
              >
                <div className="max-w-md">
                  <h3
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-[22px] font-light text-accent mb-3 leading-snug"
                    dangerouslySetInnerHTML={{
                      __html: value.name || "",
                    }}>
                    {/* {value.name} */}
                  </h3>
                  <p className="text-[14px] leading-[1.85] text-accent/70 max-w-120"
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