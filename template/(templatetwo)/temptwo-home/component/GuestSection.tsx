"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Inter } from "next/font/google";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
const inter = Inter({ subsets: ["latin"] })

const cleanQuote = (html = "") => {
  return html
    .replace(/<p[^>]*>/g, "")
    .replace(/<\/p>/g, "")
    .replace(/<br\s*\/?>/g, " ")
    .trim();
};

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
      <section className="bg-foreground py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">

          {/* Header */}
          <div className="flex flex-col items-start text-start mb-14">
            <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-primary mb-3">
              Guest Review
            </p>

            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-4xl md:text-5xl font-light text-primary leading-tight"
            >
              What our guests say
            </h2>
          </div>

          {/* Review Card */}
          <div className="col-span-full flex items-center justify-center min-h-32">
            <p
              className="text-lg font-light text-primary"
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
    <section className="bg-foreground py-14 lg:py-16">
      <div className="max-w-7xl px-4 lg:px-8 mx-auto">

        {/* Header */}
        <div className="flex flex-col items-start text-start mb-14">
          <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-primary mb-3">
            Guest Review
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-primary leading-tight"
          >
            What our guests say
          </h2>
        </div>

        {/* Review Card */}
        {review && (
          <div className="border border-primary/20 bg-accent/20 grid grid-cols-1 lg:grid-cols-[1fr_auto_500px] overflow-hidden">

            {/* Image */}
            <div className="relative order-1 lg:order-3 h-64 sm:h-80 lg:h-auto lg:min-h-104.5">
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

            {/* Divider */}
            <div className="hidden lg:block order-2 w-px bg-primary/20" />

            {/* Quote Section */}
            <div className="order-3 lg:order-1 flex flex-col justify-center p-5 sm:p-6 bg-primary/5">
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-lg sm:text-xl md:text-2xl font-light text-primary leading-[1.7] sm:leading-[1.8] mb-4"
              >
                "{cleanQuote(review?.quote)}"
              </p>

              <p className={`${inter.className} text-sm md:text-[15px]  text-primary `}
                dangerouslySetInnerHTML={{
                  __html: review?.name || "",
                }}>
                {/* {review.name} */}
              </p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            onClick={prev}
            aria-label="Previous review"
            className="w-12 h-12 flex items-center justify-center bg-secondary border border-primary/50 text-primary hover:bg-secondary/90 transition-all duration-300 cursor-pointer"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>

          <button
            onClick={next}
            aria-label="Next review"
            className="w-12 h-12 flex items-center justify-center bg-secondary border border-primary/50 text-primary hover:bg-secondary/90 transition-all duration-300 cursor-pointer"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>
        </div>


      </div>
    </section>
  );
};

export default GuestSection;