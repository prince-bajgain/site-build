
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] })

const benefits = [
  {
    title: "Best Rate Guarantee",
    description:
      "Book directly with us and enjoy the lowest rates available, guaranteed. If you find a lower price, we'll match it.",
  },
  {
    title: "24/7 Concierge Service",
    description:
      "Our dedicated concierge team is available around the clock to arrange theatre tickets, restaurant reservations, and bespoke experiences.",
  },
  {
    title: "Prime Location",
    description:
      "Situated in the heart of Mayfair, steps away from Hyde Park, Bond Street, and London's finest cultural landmarks.",
  },
  {
    title: "Personalised Experience",
    description:
      "From pillow preferences to dietary requirements, we remember every detail to tailor your stay perfectly.",
  },
  {
    title: "Complimentary Upgrades",
    description:
      "Loyalty members enjoy complimentary room upgrades, late checkout, and exclusive access to our private lounge.",
  },
  {
    title: "Wellness & Wellbeing",
    description:
      "Enjoy complimentary access to our spa facilities, morning yoga sessions, and a curated wellness minibar in every room.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="bg-[#F5F3F2] py-20 lg:py-24">
      <div className="max-w-7xl mx-auto ">

      {/* Header */}
                 <div className="flex flex-col items-start text-start mb-14">
                   <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-[#594F46] mb-3 ">
                     Benifits
                    </p>
                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-[#463F37] mb-4 leading-tight"
                    >
                        What make us diffrent
                    </h2>
                </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="border border-[#D4CDC6] bg-[#F5F3F2] p-7"
            >
              <h3
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-xl md:text-2xl font-medium text-[#463F37] mb-5 leading-snug"
              >
                {benefit.title}
              </h3>
              <p className={` ${inter.className} text-[15px] leading-[1.85] text-[#6F6357]`}>
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

