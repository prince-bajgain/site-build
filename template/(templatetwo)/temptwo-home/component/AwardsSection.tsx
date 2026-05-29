// import { Award } from "lucide-react";
// import { Inter } from "next/font/google";

// const inter = Inter({ subsets: ["latin"] })

// interface AwardsProps {
//     title: string;
//     description: string;
// }

// const awards: AwardsProps[] = [
//     {
//         title: "Best Luxury Hotel",
//         description: "World Travel Awards",
//     },
//     {
//         title: "Two Michelin Stars",
//         description: "Michelin Guide",
//     },
//     {
//         title: "Five Star Rating",
//         description: "Forbes Travel Guide",
//     },
//     {
//         title: "Hotel of the Year",
//         description: "Condè Nast Traveler",
//     },
// ];

// export default function AwardsSection() {
//     return (
//          <section className="w-full bg-himalyan-1 py-20 lg:py-24">
//             <div className="max-w-7xl mx-auto px-1 lg:px-2">

//                 {/* Header */}
//                  <div className="flex flex-col items-start text-start mb-14">
//                    <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-[#F5F3F2] mb-3 ">
//                        Awards
//                     </p>
//                     <h2
//                         style={{ fontFamily: "'Cormorant Garamond', serif" }}
//                         className="text-4xl md:text-5xl font-light text-[#F5F3F2] mb-4 leading-tight"
//                     >
//                         Awards & Recognition
//                     </h2>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-4 gap-3 ">
//                     {awards.map((award) => (
//                         <div
//                             key={award.title}
//                             className="flex flex-col items-center justify-center border border-white/10 bg-white/5 rounded-sm  mt-3 p-8 lg:p-12 gap-none"
//                         >
//                             <Award className="w-12 h-12 text-[#F5F3F2] mb-6" strokeWidth={1} />
//                             <h3 className="text-md md:text-lg font-bold text-[#F5F3F2] mb-2" style={{ fontFamily: 'var(--font-cormorant)' }}>
//                                 {award.title}
//                             </h3>
//                             <p className={`${inter.className} text-md md:text-[15px]  text-[#F5F3F2] `}>
//                                 {award.description}
//                             </p>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//         </section>
//     );
// }


"use client";

import React from "react";
import Image from "next/image";

const awards = [
  {
    id: 1,
    title: "Best Business Hotel 2025",
    description:
      "We are proud to be recognized for our commitment to exceptional hospitality, outstanding service, and memorable guest experiences. Each award reflects our passion for excellence.",
  },
  {
    id: 2,
    title: "Best Business Hotel 2025",
    description:
      "We are proud to be recognized for our commitment to exceptional hospitality, outstanding service, and memorable guest experiences. Each award reflects our passion for excellence.",
  },
  {
    id: 3,
    title: "Best Business Hotel 2025",
    description:
      "We are proud to be recognized for our commitment to exceptional hospitality, outstanding service, and memorable guest experiences. Each award reflects our passion for excellence.",
  },
  {
    id: 4,
    title: "Best Business Hotel 2025",
    description:
      "We are proud to be recognized for our commitment to exceptional hospitality, outstanding service, and memorable guest experiences. Each award reflects our passion for excellence.",
  },
  {
    id: 5,
    title: "Best Business Hotel 2025",
    description:
      "We are proud to be recognized for our commitment to exceptional hospitality, outstanding service, and memorable guest experiences. Each award reflects our passion for excellence.",
  },
  {
    id: 6,
    title: "Best Business Hotel 2025",
    description:
      "We are proud to be recognized for our commitment to exceptional hospitality, outstanding service, and memorable guest experiences. Each award reflects our passion for excellence.",
  },
];

// Medal Icon
const MedalIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-12 h-12 text-neutral-700"
  >
    <circle cx="12" cy="15" r="6" />
    <path d="M8.5 8.5 L12 2 L15.5 8.5" />
    <path d="M8.5 8.5 C 9.5 10 10.5 10.5 12 10.5 C 13.5 10.5 14.5 10 15.5 8.5" />
    <circle cx="12" cy="15" r="3" />
  </svg>
);

function AwardCard({ award }: { award: (typeof awards)[number] }) {
  return (
    <div className="flex flex-col items-center text-center px-8 py-12 bg-neutral-1 shadow-lg hover:shadow-xl transition-all duration-300">
      {/* Icon */}
      <div className="mb-6">
        <MedalIcon />
      </div>

      {/* Title */}
      <h3
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        className="text-xl font-light text-[#1A1A2E] mb-4 leading-snug"
      >
        {award.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-neutral-500 leading-[1.45] font-light"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}>
        {award.description}
      </p>
    </div>
  );
}

const AwardsSection = () => {
  return (
    <section className="bg-neutral-2 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto ">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p
            className="text-[12px] font-light tracking-[0.25em] text-light-4 uppercase mb-2 flex items-center justify-center"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Awards
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-5xl md:text-6xl font-light text-neutral-11 mb-0 leading-tight flex items-center justify-center"
          >
            Award & Recognition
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

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {awards.map((award) => (
            <AwardCard key={award.id} award={award} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default AwardsSection;