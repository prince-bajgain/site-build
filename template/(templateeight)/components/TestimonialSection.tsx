"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import TestimonialSectionSkeleton from "@/components/template-8/skeleton/Testimonial";

export default function TestimonialSection() {
  const { testemonials, status } = useAppSelector((state) => state.websiteContent);

  const [current, setCurrent] = useState(0);

  if (status === 'loading') {
    return <TestimonialSectionSkeleton />
  }

  const cleanQuote = (html = "") => {
    if (!html) return "";

    return String(html)
      .replace(/<!--([\s\S]*?)-->/g, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  };

  const reviews =
    testemonials?.length > 0
      ? testemonials.map((t: any) => ({
        id: t.id,
        quote:
          t.discription ??
          t.description ??
          t.review ??
          t.comment ??
          t.text ??
          "",
        name: t.name ?? t.guest_name ?? t.author ?? "",
        avatar: t.image ?? t.avatar ?? t.profile_image ?? "",
      }))
      : [];

  const prev = () =>
    setCurrent((i) => (i === 0 ? reviews.length - 1 : i - 1));

  const next = () =>
    setCurrent((i) => (i === reviews.length - 1 ? 0 : i + 1));

  const review = reviews[current];

  return (
    <section className="w-full bg-secondary py-16 overflow-hidden">
      <div className="container">
        <p
          className="text-xs font-bold tracking-[0.25em] uppercase text-white mb-8"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          A Guest&apos;s Note
        </p>

        {reviews.length === 0 ? (
          <p
            className="text-2xl sm:text-3xl font-bold text-white/40 leading-snug"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            No guest reviews available yet.
          </p>
        ) : (
          <>
            <blockquote
              className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-white leading-snug mb-10"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              "{cleanQuote(review.quote)}"
            </blockquote>

            <div className="flex items-center gap-3 mb-10">
              <div className="relative w-16 h-16 overflow-hidden shrink-0">
                <Image
                  src={getImageUrl(review.avatar)}
                  alt={review.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <span
                className="text-sm font-bold tracking-[0.2em] uppercase text-white"
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {review.name}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-11 h-11 border border-white/40 bg-white text-accent flex items-center justify-center hover:bg-white/10 hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="w-11 h-11 border border-white/40 bg-white text-accent flex items-center justify-center hover:bg-white/10 hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}

      </div>
    </section >
  );
}
