"use client";

import Image from "next/image";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import AwardsSectionSkeleton from "@/components/template-one/skeleton/Awards";

export default function AwardsSection() {
  const {awards_and_recognition,status} = useAppSelector(
    (state) => state.websiteContent
  );

  if (status === 'loading') {
   return <AwardsSectionSkeleton />
  }

  return (
    <section className="w-full bg-background py-20 lg:py-24">
      <div className="max-w-7xl mx-auto ">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-sm font-bold tracking-[0.22em] uppercase text-secondary">
            Awards
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-accent"
          >
            Awards & Recognition
          </h2>

          <span className="w-16 h-0.5 bg-secondary" />
        </div>

        {/* Cards */}
        {awards_and_recognition?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {awards_and_recognition.slice(0, 4).map((award: any) => (
              <div
                key={award.id}
                className="rounded-md shadow-sm border border-gray-200 overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative flex items-center mt-6 justify-center w-full h-50 overflow-hidden">
                  <Image src={getImageUrl(award.image)} alt={award.title} width={308} height={28} className="object-contain p-4" unoptimized
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6 text-center">
                  <h3
                    className="text-2xl font-semibold text-secondary mb-4 wrap-break-word"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    dangerouslySetInnerHTML={{
                      __html: award.title || "",
                    }}
                  />

                  <div
                    className="text-[15px] leading-7 text-secondary break-all whitespace-normal overflow-hidden"
                    dangerouslySetInnerHTML={{
                      __html: award.description || "",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center py-20">
            <p className="text-lg text-primary/70">
              No Awards & Recognition Available
            </p>
          </div>
        )}
      </div>
    </section>
  );
}