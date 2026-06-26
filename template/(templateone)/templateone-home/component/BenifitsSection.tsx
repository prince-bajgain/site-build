"use client";

import { useAppSelector } from "@/store/hooks";


export default function BenefitsSection() {
  const { benefits: reduxBenefits } = useAppSelector(
    (state) => state.websiteContent,
  );

  const benefits =
    reduxBenefits?.length > 0
      ? (reduxBenefits as Array<{ title: string; description: string }>)
      : [];

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-1 lg:px-2">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-[14px] font-bold tracking-[0.22em] uppercase mb-5 text-primary">
            Benefits
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-primary-12 mb-4 leading-tight"
          >
            What makes us different
          </h2>
          <span className="block w-16 h-0.5 bg-primary" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits?.length > 0 ? (
            benefits.slice(0, 6).map((benefit: any) => (
              <div
                key={benefit.id}
                className="border border-foreground bg-background p-8"
              >
                <h3
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-xl md:text-2xl font-bold text-primary mb-5 leading-snug"
                >
                  {benefit.name}
                </h3>
                <p className="text-[14px] leading-[1.85] text-primary" dangerouslySetInnerHTML={{
                  __html: benefit.description || "",
                }}>
                  {/* {benefit.description} */}
                </p>
              </div>
            ))
          ) : (
            <div className="col-span-full">
              <div className="col-span-full text-lg text-center text-primary/80 font-light tracking-wide py-10">
                No Benefits Available
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}