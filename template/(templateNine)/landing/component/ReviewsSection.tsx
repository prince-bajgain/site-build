
"use client";

import GuestSectionSkeleton from "@/components/template-nine/skeleton/GuestReview";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

function ReviewCard({ review }: { review: any }) {
  return (
    <div className="flex flex-col items-center text-center py-10 bg-white shadow-xl">
      {/* Avatar */}
      <div className="relative w-16 h-16 rounded-full overflow-hidden mb-5 shrink-0">
        <Image
          src={getImageUrl(review.avatar)}
          alt={review.name}
          fill
          unoptimized
          className="object-cover object-center grayscale"
          sizes="64px"
        />
      </div>

      {/* Name */}
      <h3
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        className="text-2xl font-light text-accent mb-0"
        dangerouslySetInnerHTML={{
          __html: review.name || "",
        }}>
        {/* {review.name} */}
      </h3>

      {/* Decorative line */}
      <div className="mb-3 overflow-hidden flex items-center justify-center">
        <Image
          src="/Line(2).png"
          alt="line"
          width={280}
          height={24}
        />
      </div>

      {/* Quote */}
      <p className="text-sm text-accent/70 leading-normal font-light"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        dangerouslySetInnerHTML={{
          __html: review.quote || "",
        }}>
        {/* {review.quote} */}
      </p>
    </div>
  );
}

const GuestSection = () => {
  const { testemonials, status } = useAppSelector((state) => state.websiteContent);

  if (status === 'loading') {
    return <GuestSectionSkeleton />;
  }


  const testimonials =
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
    <section className="bg-background py-16 lg:py-20">
      <div className="container mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p
            className="text-[12px] font-light tracking-[0.25em] text-secondary uppercase mb-2 flex items-center justify-center"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Guest Review
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-5xl md:text-6xl font-light text-accent mb-0 leading-tight flex items-center justify-center"
          >
            What our customer says
          </h2>

          {/* Decorative line */}
          <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
            <Image
              src="/Line(2).png"
              alt="line"
              unoptimized
              width={280}
              height={24}
            />
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.length > 0 ? (
            testimonials?.slice(0, 6).map((review: any) => (
              <ReviewCard key={review.id} review={review} />
            ))
          ) : (
            <div
              className='col-span-full text-lg text-center text-neutral-11 font-light tracking-wide'
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              No Testimonials Available
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default GuestSection;