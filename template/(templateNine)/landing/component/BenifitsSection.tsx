
"use client";

import BenifitsSectionSkeleton from "@/components/template-nine/skeleton/Benifits";
import { useAppSelector } from "@/store/hooks";
import Image from "next/image";


const BenifitsSection = () => {
  const { benefits: reduxBenefits, status } = useAppSelector((state) => state.websiteContent);

  if (status === 'loading') {
    return <BenifitsSectionSkeleton />;
  }

  const benefits =
    reduxBenefits?.length > 0
      ? ([...reduxBenefits] as Array<{ id: number; title: string; description: string }>)
        .sort((a, b) => a.id - b.id)
      : [];
  return (
    <section className="bg-background py-16 lg:py-20">
      <div className="container mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p
            className="text-[12px] font-light tracking-[0.25em] text-secondary uppercase mb-2 flex items-center justify-center"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Benifits
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-5xl md:text-6xl font-light text-accent mb-0 leading-tight flex items-center justify-center"
          >
            What Makes&apos;s Us Different
          </h2>

          {/* Decorative line */}
          <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
            <Image
              src="/Line(2).png"
              alt="line"
              unoptimized
              width={280}
              height={24}
            />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5  ">
          {benefits?.length > 0 ? (
            benefits.slice(0, 6).map((value: any, index: number) => (
              <div
                key={value.id ?? index}
                className="relative bg-white px-8 py-16 flex flex-col shadow-xl hover:shadow-2xl"
              >
                {/* Large faded number */}
                <span
                  className="absolute text-[54px] font-light text-accent/30 leading-none select-none"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative z-10 mt-16">
                  <h3 className="text-xl font-bold text-accent mb-4"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    dangerouslySetInnerHTML={{
                      __html: value.name || "",
                    }}>
                    {/* {value.name} */}
                  </h3>
                  <p className="text-sm text-accent/70 leading-[1.85]"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    dangerouslySetInnerHTML={{
                      __html: value.description || "",
                    }}>
                    {/* {value.description} */}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div
              className='col-span-full text-lg text-center text-accent font-light tracking-wide py-10'
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              No Benefits Available
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default BenifitsSection;