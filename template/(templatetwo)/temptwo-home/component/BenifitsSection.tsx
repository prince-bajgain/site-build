"use client"

import BenefitsSectionSkeleton from "@/components/temp-two/skeleton/Benifits";
import { useAppSelector } from "@/store/hooks";
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] })



export default function BenefitsSection() {
  const { benefits: reduxBenefits, status } = useAppSelector(
    (state) => state.websiteContent,
  );

  if (status === 'loading') {
    return <BenefitsSectionSkeleton />;
  }

  const benefits =
    reduxBenefits.length > 0
      ? (reduxBenefits as Array<{ title: string; description: string }>)
      : [];

  return (
    <section className="py-14 lg:py-16">
      <div className="container mx-auto">

        {/* Header */}
        <div className="flex flex-col items-start text-start mb-14">
          <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-accent mb-3 ">
            Benifits
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-accent mb-4 leading-tight"
          >
            What make us diffrent
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits?.length > 0 ? (
            benefits.slice(0, 6).map((benefit: any) => (
              <div
                key={benefit.id}
                className="border border-accent/20 bg-white p-7"
              >
                <h3
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-xl md:text-2xl font-medium text-accent mb-5 leading-snug"
                  dangerouslySetInnerHTML={{
                    __html: benefit?.name || "",
                  }}>
                  {/* {benefit.name} */}
                </h3>

                <p className={`${inter.className} text-[15px] leading-[1.85] text-accent/80`}
                  dangerouslySetInnerHTML={{
                    __html: benefit?.description || "",
                  }} >
                  {/* {benefit.description} */}
                </p>
              </div>
            ))
          ) : (
            <div className="col-span-full flex items-center justify-center min-h-42">
              <p
                className="text-lg font-light text-accent"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                No Benefits available
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
