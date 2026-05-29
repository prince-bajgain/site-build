
// import { Inter } from "next/font/google";
// const inter = Inter({ subsets: ["latin"] })

// const benefits = [
//   {
//     title: "Best Rate Guarantee",
//     description:
//       "Book directly with us and enjoy the lowest rates available, guaranteed. If you find a lower price, we'll match it.",
//   },
//   {
//     title: "24/7 Concierge Service",
//     description:
//       "Our dedicated concierge team is available around the clock to arrange theatre tickets, restaurant reservations, and bespoke experiences.",
//   },
//   {
//     title: "Prime Location",
//     description:
//       "Situated in the heart of Mayfair, steps away from Hyde Park, Bond Street, and London's finest cultural landmarks.",
//   },
//   {
//     title: "Personalised Experience",
//     description:
//       "From pillow preferences to dietary requirements, we remember every detail to tailor your stay perfectly.",
//   },
//   {
//     title: "Complimentary Upgrades",
//     description:
//       "Loyalty members enjoy complimentary room upgrades, late checkout, and exclusive access to our private lounge.",
//   },
//   {
//     title: "Wellness & Wellbeing",
//     description:
//       "Enjoy complimentary access to our spa facilities, morning yoga sessions, and a curated wellness minibar in every room.",
//   },
// ];

// export default function BenefitsSection() {
//   return (
//     <section className="bg-[#F5F3F2] py-20 lg:py-24">
//       <div className="max-w-7xl mx-auto ">

//       {/* Header */}
//                  <div className="flex flex-col items-start text-start mb-14">
//                    <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-[#594F46] mb-3 ">
//                      Benifits
//                     </p>
//                     <h2
//                         style={{ fontFamily: "'Cormorant Garamond', serif" }}
//                         className="text-4xl md:text-5xl font-light text-[#463F37] mb-4 leading-tight"
//                     >
//                         What make us diffrent
//                     </h2>
//                 </div>

//         {/* Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {benefits.map((benefit) => (
//             <div
//               key={benefit.title}
//               className="border border-[#D4CDC6] bg-[#F5F3F2] p-7"
//             >
//               <h3
//                 style={{ fontFamily: "'Cormorant Garamond', serif" }}
//                 className="text-xl md:text-2xl font-medium text-[#463F37] mb-5 leading-snug"
//               >
//                 {benefit.title}
//               </h3>
//               <p className={` ${inter.className} text-[15px] leading-[1.85] text-[#6F6357]`}>
//                 {benefit.description}
//               </p>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }


"use client";

import Image from "next/image";

const values = [
  {
    number: "1",
    title: "Passion",
    description:
      "Book directly with us and enjoy the lowest rates available, guaranteed. If you find a lower price, we'll match it.",
  },
  {
    number: "2",
    title: "Integrity",
    description:
      "Book directly with us and enjoy the lowest rates available, guaranteed. If you find a lower price, we'll match it.",
  },
  {
    number: "3",
    title: "Excellence",
    description:
      "Book directly with us and enjoy the lowest rates available, guaranteed. If you find a lower price, we'll match it.",
  },
  {
    number: "4",
    title: "Passion",
    description:
      "Book directly with us and enjoy the lowest rates available, guaranteed. If you find a lower price, we'll match it.",
  },
  {
    number: "5",
    title: "Integrity",
    description:
      "Book directly with us and enjoy the lowest rates available, guaranteed. If you find a lower price, we'll match it.",
  },
  {
    number: "6",
    title: "Excellence",
    description:
      "Book directly with us and enjoy the lowest rates available, guaranteed. If you find a lower price, we'll match it.",
  },
];

const BenifitsSection = () => {
  return (
    <section className="bg-neutral-2 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p
            className="text-[12px] font-light tracking-[0.25em] text-light-4 uppercase mb-2 flex items-center justify-center"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Benifits
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-5xl md:text-6xl font-light text-neutral-11 mb-0 leading-tight flex items-center justify-center"
          >
            What Makes&apos;s Us Different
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

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 min-h-87.5 ">
          {values.map((value) => (
            <div
              key={value.number}
              className="relative bg-neutral-1 px-10 py-12 flex flex-col shadow-xl hover:shadow-2xl"
            >
              {/* Large faded number */}
              <span className="absolute top-2 left-8 text-[90px] font-light text-neutral-5 leading-none select-none"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {value.number}
              </span>

              <div className="relative z-10 mt-16">
                <h3 className="text-xl font-bold text-neutral-11 mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {value.title}
                </h3>
                <p className="text-sm text-neutral-9 leading-[1.85]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BenifitsSection;