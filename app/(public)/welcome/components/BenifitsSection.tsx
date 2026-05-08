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
    <section className="bg-[#FAF5E7] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-1 lg:px-2">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-[14px] font-bold tracking-[0.22em] uppercase mb-5 text-[#C9960C]">
            Benefits
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-primary-12 mb-4 leading-tight"
          >
            What makes us different
          </h2>
          <span className="block w-16 h-[2px] bg-[#C9960C]" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="border border-[#8F6B09]/10 bg-[#FFF8EC] p-8"
            >
              <h3
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-xl md:text-2xl font-bold text-[#8F6B09] mb-5 leading-snug"
              >
                {benefit.title}
              </h3>
              <p className="text-[14px] leading-[1.85] text-[#AB800A]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}