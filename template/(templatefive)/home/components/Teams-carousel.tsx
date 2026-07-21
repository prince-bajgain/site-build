"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import TeamCarouselSectionSkeleton from "../../../../components/template-five/skeleton/Teams";


type ReviewCarouselSectionProps = {
  eyebrow?: string;
  heading?: string;

};

export default function TeamCarouselSection({
  eyebrow = "Guests Review",
  heading = "What Our Guests Say",
}: ReviewCarouselSectionProps) {

  const { testemonials,status } = useAppSelector((state) => state.websiteContent);

if (status === 'loading') {
  return <TeamCarouselSectionSkeleton />;
}

  const reviews =
    testemonials?.length > 0
      ? testemonials.map((t: any) => ({
        id: t.id,
        quote:
          t.description ??
          t.review ??
          t.comment ??
          t.text ??
          "",
        name: t.name ?? t.guest_name ?? t.author ?? "",
        avatar:
          t.avatar ??
          t.image ??
          t.profile_image ??
          "",
      }))
      : [];


  return (
    <section className="w-full bg-white min-h-125 py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-accent/50">
            {eyebrow}
          </p>
          <h2
            className="text-3xl font-light tracking-tight text-accent sm:text-4xl lg:text-5xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {heading}
          </h2>
        </div>

        {/* Carousel */}
        {reviews && reviews.length > 0 ? (
          <Carousel opts={{ align: "start" }} className="w-full pb-10">
            <CarouselContent className="-ml-4 items-center sm:-ml-6">
              {reviews.map((review, i) => (
                <CarouselItem
                  key={review.name}
                  className={`pl-4 sm:pl-6 basis-full sm:basis-1/2 lg:basis-1/3 ${i % 2 !== 0 ? "lg:-mt-12" : "lg:mt-12"
                    }`}
                >
                  <div className="group relative aspect-4/5 w-full cursor-pointer overflow-hidden">
                    <Image
                      src={getImageUrl(review.avatar)}
                      fill
                      alt={review.name}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-primary/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="mb-2 text-sm leading-relaxed text-white"
                        dangerouslySetInnerHTML={{
                          __html: review?.quote || "",
                        }}>
                        {/* &ldquo;{review.quote}&rdquo; */}
                      </p>


                      <p
                        className="text-base font-light text-white"
                        style={{ fontFamily: "var(--font-cormorant)" }}
                        dangerouslySetInnerHTML={{
                          __html: review?.name || "",
                        }}
                      >
                        {/* {review.name} */}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Navigation */}
            <div className="mt-10 flex justify-center gap-3">
              <CarouselPrevious className="static h-11 w-11 translate-y-0 rounded-none border border-gray-300 transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white" />
              <CarouselNext className="static h-11 w-11 translate-y-0 rounded-none border border-gray-300 transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white" />
            </div>
          </Carousel>
        ) : (
          <div className="flex items-center justify-center py-20">
            <p className="text-lg text-accent/50 sm:text-lg" style={{ fontFamily: "var(--font-cormorant)" }}>
              No team members available
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
