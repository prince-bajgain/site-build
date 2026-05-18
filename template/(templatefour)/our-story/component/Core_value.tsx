"use client";

const coreValues = [
  {
    title: "Passion",
    description:
      "Every detail is perfected with passion, from the thread count of our linens to the arrangement of fresh flowers in every room.",
  },
  {
    title: "Integrity",
    description:
      "We honor the art of classic hospitality with unwavering integrity, earning the trust of generations of guests.",
  },
  {
    title: "Excellence",
    description:
      "Our pursuit of excellence is relentless — we don't settle until every guest's experience surpasses their expectations.",
  },
];

export default function CoreValuesSection() {
  return (
    <section className="bg-white px-6 lg:px-16 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D4680A] mb-5">
            What We Believe
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-[42px] lg:text-[54px] font-light text-[#1A1A1A] leading-tight"
          >
            Our Core Values
          </h2>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-10">
          {coreValues.map((value) => (
            <div
              key={value.title}
              className="flex gap-0 border-l-2 border-[#D4680A] pl-7 py-2"
            >
              <div>
                <h3
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-[22px] font-light text-[#1A1A1A] mb-3 leading-snug"
                >
                  {value.title}
                </h3>
                <p className="text-[14px] leading-[1.85] text-neutral-500 max-w-[480px]">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}