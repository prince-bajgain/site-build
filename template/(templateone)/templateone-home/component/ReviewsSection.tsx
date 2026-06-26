"use client";

import Image from "next/image";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";

export default function GuestReviewsSection() {
  const { testemonials } = useAppSelector((state) => state.websiteContent);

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
    <section className="bg-foreground py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-1 lg:px-2">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-[14px] font-bold tracking-[0.22em] uppercase mb-5 text-primary">
            Guest Review
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-background mb-4 leading-tight"
          >
            What our Guests Say
          </h2>
          <span className="block w-16 h-0.5 bg-primary" />
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.length > 0 ? (
          reviews.map((t: any) => (
            <div
              key={t.id}
              className="border border-foreground/90 bg-background/20 p-8 flex flex-col justify-between gap-10 hover:bg-background/15 transition-colors duration-300 cursor-pointer"
            >
              {/* Quote */}
              <p className="text-background text-[15px] leading-[1.85] font-light" dangerouslySetInnerHTML={{
                __html: t.quote || "",
              }}>
                {/* {t.quote } */}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="relative w-14 h-14 shrink-0 overflow-hidden">
                  <Image
                    src={getImageUrl(t.avatar)}
                    alt={t.name}
                    fill
                    className="object-cover object-center"
                    sizes="40px"
                  />
                </div>
                <span className="text-background text-[13px] font-semibold tracking-wide" dangerouslySetInnerHTML={{
                  __html: t.name || "",
                }}>
                  {/* {t.name} */}
                </span>
              </div>
            </div>
          ))
          ) : (
            <div className="col-span-full">
              <div className="col-span-full text-lg text-center text-primary/80 font-light tracking-wide py-10">
                No Guest Reviews Available
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}