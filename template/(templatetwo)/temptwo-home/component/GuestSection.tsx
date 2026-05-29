// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { Inter } from "next/font/google";
// const inter = Inter({ subsets: ["latin"] })

// const reviews = [
//   {
//     id: 1,
//     quote:
//       '"The Royal exceeds every expectation. The attention to detail is extraordinary — from the fresh orchids in the lobby to the perfectly turned-down beds each evening."',
//     name: "James Thornton",
//     image:
//       "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
//   },
//   {
//     id: 2,
//     quote:
//       '"In 20 years of reviewing luxury hotels worldwide, The Himalaya remains my gold standard. The service is intuitive, warm, and genuinely exceptional."',
//     name: "Lady Catherine Pembroke",
//     image:
//       "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80",
//   },
//   {
//     id: 3,
//     quote:
//       `"A masterclass in hospitality. The culinary program alone is worth the visit, but paired with the spa and impeccable rooms, it's an unrivalled experience."`,
//     name: "Dr. Sophia Chen",
//     image:
//       "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80",
//   },
//   {
//     id: 4,
//     quote:
//       '"Every visit feels like coming home. The staff remember your preferences, the rooms are impeccably maintained, and the mountain views are simply breathtaking."',
//     name: "Robert Kingsley",
//     image:
//       "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
//   },
// ];

// const GuestSection = () => {
//   const [current, setCurrent] = useState(0);

//   const prev = () =>
//     setCurrent((i) => (i === 0 ? reviews.length - 1 : i - 1));

//   const next = () =>
//     setCurrent((i) => (i === reviews.length - 1 ? 0 : i + 1));

//   const review = reviews[current];

//   return (
//     <section className="bg-[#E7E3DF] py-16 lg:py-20">
//       <div className="max-w-7xl mx-auto">

//         {/* Header */}
//         <div className="flex flex-col items-start text-start mb-14">
//           <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-[#594F46] mb-3">
//             Guest Review
//           </p>

//           <h2
//             style={{ fontFamily: "'Cormorant Garamond', serif" }}
//             className="text-4xl md:text-5xl font-light text-[#463F37] leading-tight"
//           >
//             What our guests say
//           </h2>
//         </div>

//         {/* Review Card */}
//         <div className="border border-[#AEA092] bg-[#F5F3F2] grid grid-cols-1 lg:grid-cols-[1fr_auto_500px] overflow-hidden">

//           {/* Quote Section */}
//           <div className="flex flex-col justify-center p-6 bg-[#F5F3F2]">
//             <p
//               style={{ fontFamily: "'Cormorant Garamond', serif" }}
//               className="text-xl md:text-2xl font-light text-[#463F37] leading-[1.8] mb-4"
//             >
//               {review.quote}
//             </p>

//             <p className={`${inter.className} text-md md:text-[15px]  text-[#463F37] `}>
//               {review.name}
//             </p>
//           </div>

//           {/* Divider */}
//           <div className="hidden lg:block w-px bg-[#AEA092]" />

//           {/* Image */}
//           <div className="relative min-h-87.5 lg:min-h-104.5">
//             <Image
//               src={review.image}
//               alt={review.name}
//               unoptimized
//               fill
//               sizes="320px"
//               key={review.id}
//               className="object-cover object-center transition-all duration-500"
//             />
//           </div>
//         </div>

//         {/* Navigation */}
//         <div className="flex items-center justify-center gap-3 mt-8">
//           <button
//             onClick={prev}
//             aria-label="Previous review"
//             className="w-12 h-12 border border-[#AEA092] flex items-center justify-center text-neutral-600 hover:bg-[#3D3028] hover:text-white hover:border-[#3D3028] transition-all duration-300 cursor-pointer"
//           >
//             <ChevronLeft size={18} strokeWidth={1.5} />
//           </button>

//           <button
//             onClick={next}
//             aria-label="Next review"
//             className="w-12 h-12 border border-[#AEA092] flex items-center justify-center text-neutral-600 hover:bg-[#3D3028] hover:text-white hover:border-[#3D3028] transition-all duration-300 cursor-pointer"
//           >
//             <ChevronRight size={18} strokeWidth={1.5} />
//           </button>
//         </div>

//         {/* Dots */}
//         <div className="flex justify-center gap-2 mt-5">
//           {reviews.map((_, i) => (
//             <button
//               key={i}
//               onClick={() => setCurrent(i)}
//               className={`rounded-full transition-all duration-300 cursor-pointer ${
//                 i === current
//                   ? "w-5 h-2 bg-[#3D3028]"
//                   : "w-2 h-2 bg-neutral-300"
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default GuestSection;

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