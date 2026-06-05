import Image from "next/image";
import { Inter } from "next/font/google";
import CoreValuesHimalaya from "./core_value/page";
import LeaderShipTeamHimalya from "./LeaderShip_Team/page";

const inter = Inter({ subsets: ["latin"] })

const stats = [
  { value: "20+", label: "Team Members" },
  { value: "2026", label: "Years of Establishment" },
  { value: "400+", label: "Happy Guests" },
  { value: "50+", label: "Awards & Recognition" },
];


export default function AboutUsPage({ domain }: { domain?: string }) {
  return (
    <main className="bg-background min-h-screen">

      {/* ─── Hero Banner ─── */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80"
          alt="About Us — Hotel"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-foreground/45" />

        <div className="absolute inset-0 flex items-center px-8 lg:px-16 pt-40">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-background/80 text-4xl md:text-7xl font-semibold tracking-wide"
          >
            About Us
          </h1>
        </div>
      </section>

      {/* ─── Main Content ─── */}
      <section className="max-w-7xl mx-auto  py-16">
        <div className="grid grid-cols-1 gap-10">

          <div>
            {/* Label */}
            <p className="text-[13px] font-bold tracking-[0.22em] uppercase text-foreground mb-3 ">
              About Us
            </p>

            {/* Heading */}
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-3xl md:text-7xl font-light text-foreground mb-6 leading-tight "
            >
              Our Story
            </h2>

            {/* Body */}
            <div className="space-y-4 text-[16px] text-foreground leading-[1.9] mb-10 max-w-7xl ">
              <p className={` ${inter.className} text-[15px] text-foreground/80 leading-relaxed max-w-7xl `}>
                Nestled in the heart of London&apos;s Mayfair, The Royal Hotel has been a beacon of
                sophistication since 1892. Our grand architecture, impeccable service, and attention
                to every detail create an unforgettable experience.
              </p>
              <p className={` ${inter.className} text-[15px] text-foreground/80 leading-relaxed max-w-7xl `}>
                From our Michelin-starred restaurant to our world-class spa, every moment at The
                Royal is designed to exceed your expectations. We&apos;ve hosted royalty, dignitaries,
                and discerning travelers from around the globe.
              </p>
            </div>

            {/* Interior Image */}
            <div className="relative w-full overflow-hidden  " style={{ height: "420px" }}>
              <Image
                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000&q=80"
                alt="Hotel Interior"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 70vw"
              />
            </div>
          </div>


        </div>

        <div className="border mt-10 border-background grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-background">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center py-10 px-6 text-center"
            >
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-4xl md:text-5xl font-light text-foreground mb-3 leading-none"
              >
                {stat.value}
              </p>
              <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
      <CoreValuesHimalaya />
      <LeaderShipTeamHimalya />


    </main>
  );
}