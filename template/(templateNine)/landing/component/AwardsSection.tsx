
"use client";


import React from "react";
import Image from "next/image";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import AwardsSectionSkeleton from "@/components/template-nine/skeleton/Award";


function AwardCard({ award }: { award: any }) {
  return (
    <div className="flex flex-col items-center text-center py-6 bg-white px-4 shadow-lg hover:shadow-xl transition-all duration-300">
      <Image
        src={getImageUrl(award.image)}
        alt={award.title}
        width={70}
        unoptimized
        height={70}
        className="object-cover mb-4"
      />

      {/* Title */}
      <h3
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        className="text-xl font-light text-accent mb-1 leading-snug"
        dangerouslySetInnerHTML={{
          __html: award.title || "",
        }}>
        {/* {award.title} */}
      </h3>

      {/* Description */}
      <p className="text-sm text-accent/70 leading-[1.45] font-light text-justify"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        dangerouslySetInnerHTML={{
          __html: award.description || "",
        }}>
        {/* {award.description} */}
      </p>
    </div>
  );
}

const AwardsSection = () => {

  const { awards_and_recognition, status } = useAppSelector((state) => state.websiteContent);

  if (status === 'loading') {
    return <AwardsSectionSkeleton />;
  }

  return (
    <section className="bg-background py-16 lg:py-20">
      <div className="container mx-auto   ">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p
            className="text-[12px] font-light tracking-[0.25em] text-secondary uppercase mb-2 flex items-center justify-center"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Awards
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-5xl md:text-6xl font-light text-accent mb-0 leading-tight flex items-center justify-center"
          >
            Award & Recognition
          </h2>

          {/* Decorative line */}
          <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
            <Image
              src="/Line(2).png"
              alt="line"
              width={280}
              unoptimized
              height={24}
            />
          </div>
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {
            awards_and_recognition?.length > 0 ?
              awards_and_recognition?.slice(0, 6).map((award: any) => (
                <AwardCard key={award.id} award={award} />
              )) : (
                <div
                  className='col-span-full text-lg text-center text-accent font-light tracking-wide'
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  No Awards Available
                </div>
              )
          }
        </div>

      </div>
    </section>
  );
};

export default AwardsSection;