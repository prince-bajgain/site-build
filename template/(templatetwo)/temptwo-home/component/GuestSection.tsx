"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Inter } from "next/font/google";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
const inter = Inter({ subsets: ["latin"] })


const GuestSection = () => {

  const { testemonials } = useAppSelector((state) => state.websiteContent);
  const [current, setCurrent] = useState(0);

  const reviews =
    testemonials.length > 0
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

  if (reviews.length === 0) {
    return (
      <section className="bg-background py-14 lg:py-16">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="flex flex-col items-start text-start mb-14">
            <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-foreground mb-3">
              Guest Review
            </p>

            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-4xl md:text-5xl font-light text-foreground leading-tight"
            >
              What our guests say
            </h2>
          </div>

          {/* Review Card */}
          <div className="col-span-full flex items-center justify-center min-h-32">
            <p
              className="text-lg font-light text-black"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              No reviews available
            </p>
          </div>
        </div>
      </section>
    )
  }

  const prev = () =>
    setCurrent((i) => (i === 0 ? reviews.length - 1 : i - 1));

  const next = () =>
    setCurrent((i) => (i === reviews.length - 1 ? 0 : i + 1));

  const review = reviews[current];

  return (
    <section className="bg-background py-14 lg:py-16">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-start text-start mb-14">
          <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-foreground mb-3">
            Guest Review
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-foreground leading-tight"
          >
            What our guests say
          </h2>
        </div>

        {/* Review Card */}
        {review && (
          <div className="border border-foreground/30 bg-background grid grid-cols-1 lg:grid-cols-[1fr_auto_500px] overflow-hidden">

            {/* Quote Section */}
            <div className="flex flex-col justify-center p-6 bg-foreground/5">
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-xl md:text-2xl font-light text-foreground leading-[1.8] mb-4"
                dangerouslySetInnerHTML={{
                  __html: review?.quote || "",
                }}>
                {/* "{review.quote}" */}
              </p>

              <p className={`${inter.className} text-md md:text-[15px]  text-foreground `}
                dangerouslySetInnerHTML={{
                  __html: review?.name || "",
                }}>
                {/* {review.name} */}
              </p>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px bg-foreground/20" />

            {/* Image */}
            <div className="relative min-h-87.5 lg:min-h-104.5">
              <Image
                src={getImageUrl(review.avatar)}
                alt={review.name}
                unoptimized
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                key={review.id}
                className="object-cover object-center transition-all duration-500"
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            onClick={prev}
            aria-label="Previous review"
            className="w-12 h-12 border border-foreground/20 flex items-center justify-center text-foreground/60 hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300 cursor-pointer"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>

          <button
            onClick={next}
            aria-label="Next review"
            className="w-12 h-12 border border-foreground/20 flex items-center justify-center text-foreground/60 hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300 cursor-pointer"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-5">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 cursor-pointer ${i === current
                ? "w-5 h-2 bg-foreground"
                : "w-2 h-2 bg-background"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuestSection;
