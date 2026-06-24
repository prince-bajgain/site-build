"use client";

import { useAppSelector } from "@/store/hooks";

type Benefit = {
  id: string;
  number: string;
  title: string;
  description: string;
};

type BenefitsSectionProps = {
  eyebrow?: string;
  heading?: string;
};

export default function BenefitsSection({
  eyebrow = "Benefits",
  heading = "What makes us different",
}: BenefitsSectionProps) {

  const { benefits: reduxBenefits } = useAppSelector(
    (state) => state.websiteContent,
  );

  const benefits =
    reduxBenefits?.length > 0
      ? (reduxBenefits as Array<{ title: string; description: string }>)
      : [];

  return (
    <section className="w-full min-h-125 bg-black py-8 sm:py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="mb-16 flex flex-col items-center text-center sm:mb-20">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-gray-500">
            {eyebrow}
          </p>
          <h2
            className="text-2xl font-light tracking-tight text-white sm:text-3xl lg:text-4xl xl:text-5xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2">
          {benefits && benefits.length > 0 ? (
            benefits.map((benefit: any) => (
              <div
                key={benefit.id}
                className="flex flex-col gap-4 py-3 last:border-b-0 sm:py-6 lg:pr-24"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="italic text-xl text-gray-500"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {benefit.id}
                  </span>

                  <h3
                    className="text-xl font-light text-white sm:text-2xl"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                    dangerouslySetInnerHTML={{
                      __html: benefit.name || "",
                    }}
                  >
                    {/* {benefit.name} */}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-gray-400 sm:text-base"
                  dangerouslySetInnerHTML={{
                    __html: benefit.description || "",
                  }}
                >
                  {/* {benefit.description} */}
                </p>

                <div className="mt-2 h-px bg-gray-800" />
              </div>
            ))
          ) : (
            <div className="col-span-full flex min-h-50 items-center justify-center">
              <p className="text-lg text-gray-400 sm:text-lg"
                style={{ fontFamily: "var(--font-cormorant)" }}>
                No core values available
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

