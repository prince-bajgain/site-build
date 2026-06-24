
"use client";

import { useAppSelector } from "@/store/hooks";
import Image from "next/image";



const BenifitsSection = () => {
  const { benefits: reduxBenefits } = useAppSelector((state) => state.websiteContent);

  const benefits =
    reduxBenefits?.length > 0
      ? (reduxBenefits as Array<{ title: string; description: string }>)
      : [];
  return (
    <section className="bg-neutral-2 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p
            className="text-[12px] font-light tracking-[0.25em] text-light-4 uppercase mb-2 flex items-center justify-center"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Benifits
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-5xl md:text-6xl font-light text-neutral-11 mb-0 leading-tight flex items-center justify-center"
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 min-h-87.5 ">
          {benefits?.length > 0 ? (
            benefits.slice(0, 6).map((value: any) => (
              <div
                key={value.id}
                className="relative bg-neutral-1 px-10 py-12 flex flex-col shadow-xl hover:shadow-2xl"
              >
                {/* Large faded number */}
                <span className="absolute top-2 left-8 text-[90px] font-light text-neutral-5 leading-none select-none"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {value.id}
                </span>

                <div className="relative z-10 mt-16">
                  <h3 className="text-xl font-bold text-neutral-11 mb-4"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    dangerouslySetInnerHTML={{
                      __html: value.name || "",
                    }}>
                    {/* {value.name} */}
                  </h3>
                  <p className="text-sm text-neutral-9 leading-[1.85]"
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
              className='col-span-full text-lg text-center text-neutral-11 font-light tracking-wide py-10'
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