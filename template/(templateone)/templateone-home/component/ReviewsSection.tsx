import Image from "next/image";

const reviews = [
  {
    id: 1,
    quote:
      '"The Royal exceeds every expectation. The attention to detail is extraordinary — from the fresh orchids in the lobby to the perfectly turned-down beds each evening."',
    name: "James Thornton",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
  },
  {
    id: 2,
    quote:
      '"In 20 years of reviewing luxury hotels worldwide, The Royal remains my gold standard. The service is intuitive, warm, and genuinely exceptional."',
    name: "Lady Catherine Pembroke",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
  },
  {
    id: 3,
    quote:
      '"A masterclass in hospitality. The culinary program alone is worth the visit, but paired with the spa and impeccable rooms, it\'s an unrivalled experience."',
    name: "Dr. Sophia Chen",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80",
  },
];

export default function GuestReviewsSection() {
  return (
    <section className="bg-[#0D2137] py-20 md:py-28">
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
          <span className="block w-16 h-[2px] bg-primary" />
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="border border-foreground/90 bg-foreground/85 p-8 flex flex-col justify-between gap-10 hover:bg-foreground/90 transition-colors duration-300 cursor-pointer"
            >
              {/* Quote */}
              <p className="text-background text-[15px] leading-[1.85] font-light">
                {review.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 shrink-0 overflow-hidden">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    className="object-cover object-center"
                    sizes="40px"
                  />
                </div>
                <span className="text-background text-[11px] font-semibold tracking-wide">
                  {review.name}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}