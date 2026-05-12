import Image from 'next/image'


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
];

export default function CoreValuesSection() {
  return (
    <section className="bg-neutral-2 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto  ">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <p className="text-[12px] font-light tracking-[0.25em] text-light-4 uppercase mb-2"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            What We Believe
          </p>
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-[42px] lg:text-[62px] font-light text-neutral-11 leading-tight"
          >
            Our Core Values
          </h3>
          {/* Decorative red SVG underline */}
          <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
            <Image src="/line(2).png" alt="line" width={324} height={24} />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 h-[350px] shadow-2xl shadow-black/10">
          {values.map((value) => (
            <div
              key={value.number}
              className="relative bg-neutral-1 px-10 py-12 flex flex-col border-r border-neutral-500/10 shadow-lg last:border-r-0"
            >
              {/* Large faded number */}
              <span className="absolute top-2 left-8 text-[100px] font-light text-neutral-5 leading-none select-none"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {value.number}
              </span>

              {/* Content — sits above the number */}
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
}