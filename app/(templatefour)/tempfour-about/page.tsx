"use client";

import Image from "next/image";

import CoreValues from "./component/Core_value";
import LeaderShipTeam from "./component/LeaderShip_Team";

const stats = [
  {
    value: "20+",
    label: "Team Members",
  },
  {
    value: "2026",
    label: "Years of Establishment",
  },
  {
    value: "400+",
    label: "Happy Guests",
  },
  {
    value: "50+",
    label: "Awards & Recognition",
  },
];


const AboutContent = () => {
  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-[340px] md:h-[400px] lg:h-[440px] overflow-hidden">
        {/* Background Image */}
        <Image
          src="/public/about-banner.png"
          alt="About Us — Easy Stay Hotel"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/35 z-10" />

        {/* Heading */}
        <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 lg:px-16">
          <h1 className="font-gill-sans text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            About Us
          </h1>
        </div>
      </section>

      {/* ─── About Story Section ─── */}
      <section className="bg-[#F6EEE7] py-16 md:py-20 lg:py-24 px-6 lg:px-16">
        <div className="mx-auto max-w-[1200px]">
          {/* Top Content */}
          <div className="mb-12 grid grid-cols-1 gap-10 lg:mb-14 lg:grid-cols-2 lg:gap-20">
            {/* Left */}
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[#D4680A]">
                About Us
              </p>

              <h2 className="text-[38px] font-semibold leading-tight text-[#1F1F1F] md:text-[46px]">
                Our Story
              </h2>
            </div>

            {/* Right */}
            <div className="space-y-6 text-sm leading-7 text-neutral-600 md:text-[15px]">
              <p>
                Nestled in the heart of London’s Mayfair, The Royal Hotel has
                been a beacon of sophistication since 1892. Our grand
                architecture, impeccable service, and attention to every detail
                create an unforgettable experience.
              </p>

              <p>
                From our Michelin-starred restaurant to our world-class spa,
                every moment at The Royal is designed to exceed your
                expectations. We’ve hosted royalty, dignitaries, and discerning
                travelers from around the globe.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative rounded-lg h-[260px] w-full overflow-hidden  md:h-[320px] lg:h-[420px]">
            <Image
              src="/public/about-banner.png"
              alt="Our Story"
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-14 lg:grid-cols-4 lg:pt-16">
            {stats.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center text-center"
              >
                <h3 className="mb-3 text-[36px] font-semibold font-gill-sans text-[#D4680A] md:text-[42px]">
                  {item.value}
                </h3>

                <p className="max-w-[170px] text-[11px] uppercase tracking-[0.15em] text-neutral-600 md:text-xs font-gill-sans">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Sections */}
      <CoreValues />
      <LeaderShipTeam />
    </div>
  );
};

export default AboutContent;