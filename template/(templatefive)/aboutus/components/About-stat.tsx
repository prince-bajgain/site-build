const stats = [
  { value: "20+", label: "Team Members" },
  { value: "2026", label: "Years of Establishment" },
  { value: "400+", label: "Happy Guests" },
  { value: "50+", label: "Awards & Recognition" },
];

export default function StatsSection() {
  return (
    <section className="w-full bg-[#f5f5f3] px-8 py-2 md:py-8 md:px-12">
      <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
        {stats.map(({ value, label }) => (
          <div
            key={label}
            className={`flex flex-col gap-3 px-8 py-10
            `}
          >
            <span className="leading-none text-xl tracking-tight text-[#1a1a1a]">
              {value}
            </span>

            <span className="font-inter text-xs font-normal uppercase tracking-[0.14em]">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
