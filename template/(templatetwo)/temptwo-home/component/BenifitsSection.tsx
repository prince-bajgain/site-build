"use client"

import { useAppSelector } from "@/store/hooks";
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] })



export default function BenefitsSection() {
  const { benefits: reduxBenefits } = useAppSelector(
    (state) => state.websiteContent,
  );

  const benefits =
    reduxBenefits.length > 0
      ? (reduxBenefits as Array<{ title: string; description: string }>)
      : [];

  return (
    <section className="bg-background py-14 lg:py-16">
      <div className="max-w-7xl mx-auto ">

        {/* Header */}
        <div className="flex flex-col items-start text-start mb-14">
          <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-foreground mb-3 ">
            Benifits
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-foreground mb-4 leading-tight"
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
                className="border border-foreground/10 bg-background p-7"
              >
                <h3
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-xl md:text-2xl font-medium text-foreground mb-5 leading-snug"
                  dangerouslySetInnerHTML={{
                    __html: benefit?.name || "",
                  }}>
                  {/* {benefit.name} */}
                </h3>

                <p className={`${inter.className} text-[15px] leading-[1.85] text-foreground/80`}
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
                className="text-lg font-light text-black"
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

