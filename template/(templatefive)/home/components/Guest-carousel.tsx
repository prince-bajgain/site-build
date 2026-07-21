"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useTeams } from "@/hooks/public/about";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";

type Review = {
  name: string;
  saying: string;
  image: string;
};

type ReviewCarouselSectionProps = {
  eyebrow?: string;
  heading?: string;

};

function TeamCarouselSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 pb-10 animate-pulse">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className={`relative aspect-4/5 w-full overflow-hidden bg-gray-200 ${i % 2 !== 0 ? "lg:-mt-12" : "lg:mt-12"
            }`}
        />
      ))}
    </div>
  );
}

export default function GuestCarouselSection({
  eyebrow = "Our People",
  heading = "Leadership Team",
}: ReviewCarouselSectionProps) {

  const { data: teams = [], isLoading } = useTeams();


  return (
    <section className="w-full bg-white min-h-125 py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-gray-400">
            {eyebrow}
          </p>
          <h2
            className="text-3xl font-light tracking-tight text-gray-900 sm:text-4xl lg:text-5xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {heading}
          </h2>
        </div>

        {/* Carousel */}
        {isLoading ? (
          <TeamCarouselSkeleton />
        ) : teams && teams.length > 0 ? (
          <Carousel opts={{ align: "start" }} className="w-full pb-10">
            <CarouselContent className="-ml-4 items-center sm:-ml-6">
              {teams.map((teamMember, i) => (
                <CarouselItem
                  key={teamMember.name}
                  className={`pl-4 sm:pl-6 basis-full sm:basis-1/2 lg:basis-1/3 ${i % 2 !== 0 ? "lg:-mt-12" : "lg:mt-12"
                    }`}
                >
                  <div className="group relative aspect-4/5 w-full cursor-pointer overflow-hidden">
                    <Image
                      src={getImageUrl(teamMember.image)}
                      fill
                      alt={teamMember.name}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="mb-2 text-sm leading-relaxed text-white">
                        &ldquo;{teamMember.name}&rdquo;
                      </p>

                      <p
                        className="text-base font-light text-white"
                        style={{ fontFamily: "var(--font-cormorant)" }}
                      >
                        {teamMember.position}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Navigation */}
            <div className="mt-10 flex justify-center gap-3">
              <CarouselPrevious className="static h-11 w-11 translate-y-0 rounded-none border border-gray-300 transition-colors duration-200 hover:border-black hover:bg-black hover:text-white" />
              <CarouselNext className="static h-11 w-11 translate-y-0 rounded-none border border-gray-300 transition-colors duration-200 hover:border-black hover:bg-black hover:text-white" />
            </div>
          </Carousel>
        ) : (
          <div className="flex items-center justify-center py-20">
            <p className="text-lg text-gray-400 sm:text-lg" style={{ fontFamily: "var(--font-cormorant)" }}>
              No team members available
            </p>
          </div>
        )}
      </div>
    </section>
  );
}