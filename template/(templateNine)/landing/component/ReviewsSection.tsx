
"use client";

import Image from "next/image";

const reviews = [
  {
    id: 1,
    name: "James Thorton",
    quote:
      '"The Royal exceeds every expectation. The attention to detail is extraordinary — from the fresh orchids in the lobby to the perfectly turned-down beds each evening."',
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    id: 2,
    name: "James Thorton",
    quote:
      '"The Royal exceeds every expectation. The attention to detail is extraordinary — from the fresh orchids in the lobby to the perfectly turned-down beds each evening."',
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
  },
  {
    id: 3,
    name: "James Thorton",
    quote:
      '"The Royal exceeds every expectation. The attention to detail is extraordinary — from the fresh orchids in the lobby to the perfectly turned-down beds each evening."',
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
  {
    id: 4,
    name: "James Thorton",
    quote:
      '"The Royal exceeds every expectation. The attention to detail is extraordinary — from the fresh orchids in the lobby to the perfectly turned-down beds each evening."',
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    id: 5,
    name: "James Thorton",
    quote:
      '"The Royal exceeds every expectation. The attention to detail is extraordinary — from the fresh orchids in the lobby to the perfectly turned-down beds each evening."',
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
  },
  {
    id: 6,
    name: "James Thorton",
    quote:
      '"The Royal exceeds every expectation. The attention to detail is extraordinary — from the fresh orchids in the lobby to the perfectly turned-down beds each evening."',
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
];

function ReviewCard({ review }: { review: (typeof reviews)[number] }) {
  return (
    <div className="flex flex-col items-center text-center  py-10 bg-neutral-1 shadow-xl">
      {/* Avatar */}
      <div className="relative w-16 h-16 rounded-full overflow-hidden mb-5 shrink-0">
        <Image
          src={review.avatar}
          alt={review.name}
          fill
          className="object-cover object-center grayscale"
          sizes="64px"
        />
      </div>

      {/* Name */}
      <h3
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        className="text-2xl font-light text-neutral-11 mb-0"
      >
        {review.name}
      </h3>

      {/* Decorative line */}
      <div className="mb-3 overflow-hidden flex items-center justify-center">
        <Image
          src="/line(2).png"
          alt="line"
          width={280}
          height={24}
        />
      </div>

      {/* Quote */}
      <p className="text-sm text-neutral-9 leading-normal font-light"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        {review.quote}
      </p>
    </div>
  );
}

const GuestSection = () => {
  return (
    <section className="bg-neutral-2 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p
            className="text-[12px] font-light tracking-[0.25em] text-light-4 uppercase mb-2 flex items-center justify-center"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Guest Review
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-5xl md:text-6xl font-light text-neutral-11 mb-0 leading-tight flex items-center justify-center"
          >
            What our customer says
          </h2>

          {/* Decorative line */}
          <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
            <Image
              src="/line(2).png"
              alt="line"
              width={280}
              height={24}
            />
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default GuestSection;