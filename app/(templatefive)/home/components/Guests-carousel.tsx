"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const reviews = [
  {
    name: "Eleanor Whitfield",
    saying:
      "An absolutely transcendent experience. Every detail was perfection — from the silk linens to the impeccable service.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "James Harrington",
    saying:
      "Maison Sereno redefined luxury for me. The staff anticipated our every need before we even knew we had one.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Sofia Delacroix",
    saying:
      "I have stayed in the finest hotels across Europe, but nothing compares to the warmth and elegance found here.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Marcus Okonkwo",
    saying:
      "A sanctuary unlike any other. The cuisine, the ambiance, the rooms — each a masterpiece in its own right.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Isabelle Fontaine",
    saying:
      "From arrival to departure, every moment felt curated just for us. Truly the pinnacle of hospitality.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80",
  },
];

export default function GuestsCarouselSection() {
  return (
    <section className="w-full py-10 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <p className="text-sm tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
            Guests Review
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-gray-900 tracking-tight"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            What Our Guests Say
          </h2>
        </div>

        {/* Carousel */}
        <Carousel opts={{ align: "start" }} className="w-full pb-10">
          <CarouselContent className="-ml-4 sm:-ml-6 items-center">
            {reviews.map((review, i) => (
              <CarouselItem
                key={review.name}
                className={`pl-4 sm:pl-6 basis-full sm:basis-1/2 lg:basis-1/3 ${
                  i % 2 === 0 ? "lg:-mt-12" : "lg:mt-12"
                }`}
              >
                <div className="group relative w-full aspect-4/5 overflow-hidden cursor-pointer">
                  <Image
                    src={review.image}
                    fill
                    alt={review.name}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-liner-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-sm text-white leading-relaxed mb-2">
                      &ldquo;{review.saying}&rdquo;
                    </p>
                    <p
                      className="text-base font-light text-white"
                      style={{
                        fontFamily: "Georgia, 'Times New Roman', serif",
                      }}
                    >
                      {review.name}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Navigation */}
          <div className="flex justify-center gap-3 mt-10">
            <CarouselPrevious className="static translate-y-0 w-11 h-11 rounded-none border border-gray-300 hover:bg-black hover:text-white hover:border-black transition-colors duration-200" />
            <CarouselNext className="static translate-y-0 w-11 h-11 rounded-none border border-gray-300 hover:bg-black hover:text-white hover:border-black transition-colors duration-200" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
