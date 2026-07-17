"use client";

import React from "react";
import Image from "next/image";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";

export default function TestimonialSection() {
  const { testemonials } = useAppSelector((state) => state.websiteContent);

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

  const fontStyle = {
    fontFamily: "Arial, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
  };

  const leftCol = reviews.filter((_, idx) => idx % 2 === 0);
  const rightCol = reviews.filter((_, idx) => idx % 2 !== 0);

  return (
    <section className="w-full py-16" style={fontStyle}>
      <div className="container mx-auto">
        <div className="flex flex-col text-center mb-14">
          <div className="flex flex-col">
            <span
              className="text-xs sm:text-sm font-bold tracking-widest text-secondary uppercase mb-3"
              style={fontStyle}
            >
              Guest Review
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-tight text-accent"
              style={fontStyle}
            >
              What Our Guest&apos;s Says
            </h2>
          </div>
        </div>
        {reviews.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-sm uppercase tracking-widest" style={fontStyle}>
            No guest reviews available yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start mx-auto">
            <div className="flex flex-col gap-6 w-full">
              {leftCol.map((review, idx) => (
                <div
                  key={review.id ? `testimonial-left-${review.id}` : `left-${idx}`}
                  className="bg-white rounded-xl p-8 border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between"
                  style={fontStyle}
                >
                  <blockquote className="text-base sm:text-lg text-slate-600 leading-relaxed font-light mb-6" style={fontStyle}>
                    &quot;{cleanQuote(review.quote)}&quot;
                  </blockquote>

                  <div className="flex items-center gap-3 mt-auto" style={fontStyle}>
                    <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-slate-100 bg-slate-50">
                      {review.avatar ? (
                        <Image
                          src={getImageUrl(review.avatar)}
                          alt={review.name}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-secondary/10 flex items-center capitalize justify-center text-secondary font-bold text-sm">
                          {review.name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <span className="text-sm sm:text-base font-semibold capitalize text-slate-800" style={fontStyle}>
                      {review.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-6 w-full">
              {rightCol.map((review, idx) => (
                <div
                  key={review.id ? `testimonial-right-${review.id}` : `right-${idx}`}
                  className="bg-white rounded-xl p-8 border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between"
                  style={fontStyle}
                >
                  <blockquote className="text-base sm:text-lg text-slate-600 leading-relaxed font-light mb-6" style={fontStyle}>
                    &quot;{cleanQuote(review.quote)}&quot;
                  </blockquote>

                  <div className="flex items-center gap-3 mt-auto" style={fontStyle}>
                    <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-slate-100 bg-slate-50">
                      {review.avatar ? (
                        <Image
                          src={getImageUrl(review.avatar)}
                          alt={review.name}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-secondary/10 flex items-center capitalize justify-center text-secondary font-bold text-sm">
                          {review.name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <span className="text-sm sm:text-base font-semibold text-slate-800 capitalize" style={fontStyle}>
                      {review.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
