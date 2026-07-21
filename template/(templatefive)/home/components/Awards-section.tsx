"use client";

import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import { LiaAwardSolid } from "react-icons/lia";
import Image from "next/image";
import AwardsSectionSkeleton from "@/components/template-five/skeleton/Awards";


export default function AwardsSection() {
  const { awards_and_recognition, status } = useAppSelector(
    (state) => state.websiteContent
  );

  if (status === 'loading') {
    return <AwardsSectionSkeleton />;
  }
  return (
    <section className="w-full bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto ">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <p className="text-[10px] tracking-[0.25em] uppercase text-accent/50 font-medium mb-3">
            AWARDS
          </p>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-light text-accent tracking-tight"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Awards and Recognition
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8">
          {awards_and_recognition && awards_and_recognition.length > 0 ?
            awards_and_recognition?.slice(0, 8).map((award: any, i) => {
              const isLastCol = (i + 1) % 4 === 0;
              const isLastColMobile = (i + 1) % 2 === 0;

              return (
                <div
                  key={award.id}
                  className={`
                  flex flex-col items-center justify-center gap-5 py-12 px-6
                  border-gray-200
                  ${!isLastColMobile ? "border-r-2" : ""}
                  ${!isLastCol ? "lg:border-r-2" : "lg:border-r-0"}
                  ${isLastColMobile ? "border-r-0" : ""}
                `}
                >
                  <Image
                    src={getImageUrl(award.image)}
                    alt={award.title}
                    width={308}
                    height={28}
                    className="object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <span className="text-base text-accent/70 font-light tracking-wide text-center"
                    dangerouslySetInnerHTML={{
                      __html: award.title || "",
                    }}>
                    {/* {award.title} */}
                  </span>
                </div>
              );
            })
            : (
              <div className="col-span-full text-lg text-accent/70 text-center  font-light tracking-wide py-10">
                No Awards and Recognition Available
              </div>
            )
          }
        </div>
      </div>
    </section>
  );
}
