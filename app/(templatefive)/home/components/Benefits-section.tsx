"use client";

const benefits = [
  {
    number: "01",
    title: "Best Rate Guarantee",
    description:
      "Book directly with us and enjoy the lowest rates available, guaranteed. If you find a lower price, we'll match it.",
  },
  {
    number: "02",
    title: "24/7 Concierge Service",
    description:
      "Our dedicated concierge team is available around the clock to arrange theatre tickets, restaurant reservations, and bespoke experiences.",
  },
  {
    number: "03",
    title: "Personalised Experience",
    description:
      "From pillow preferences to dietary requirements, we remember every detail to tailor your stay perfectly.",
  },
  {
    number: "04",
    title: "Wellness & Wellbeing",
    description:
      "Enjoy complimentary access to our spa facilities, morning yoga sessions, and a curated wellness minibar in every room.",
  },
  {
    number: "05",
    title: "Complimentary Upgrades",
    description:
      "Loyalty members enjoy complimentary room upgrades, late checkout, and exclusive access to our private lounge.",
  },
  {
    number: "06",
    title: "Prime Location",
    description:
      "Situated in the heart of Mayfair, steps away from Hyde Park, Bond Street, and London's finest cultural landmarks.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="w-full bg-black py-8 sm:py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <p className="text-sm tracking-[0.3em] uppercase text-gray-500 font-medium mb-5">
            Benefits
          </p>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-light text-white tracking-tight"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            What makes us different
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2">
          {benefits.map((benefit) => (
            <div
              key={benefit.number}
              className="flex flex-col gap-4 py-3 sm:py-6 lg:pr-24 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <span
                  className="text-xl text-gray-500 italic"
                  style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  {benefit.number}
                </span>
                <h3
                  className="text-xl sm:text-2xl font-light text-white"
                  style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  {benefit.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                {benefit.description}
              </p>

              <div className="h-px bg-gray-800 mt-2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
